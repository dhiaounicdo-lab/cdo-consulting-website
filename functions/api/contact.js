// ---------------------------------------------------------------------------
// POST /api/contact — the contact form (/contact/, /en/contact/).
// Runs inside the Cloudflare Worker (worker/index.js routes /api/* here; the file keeps the
// Pages Functions signature so it can also be tested directly in Node).
// Protections: origin check, per-IP rate limit, JSON only, size limit, honeypot, minimum fill
// time, optional Cloudflare Turnstile, server-side validation (shared/contact-schema.js).
// Delivery (shared/deliver.js): D1 leads database and/or email (Cloudflare Email or Resend).
// The endpoint NEVER reports success unless an email provider accepted the message or D1 stored it.
// ---------------------------------------------------------------------------
import { validateContact, contactText, contactRows, servicesLabel, CONTACT_FIELDS } from "../../shared/contact-schema.js";
import { ITEMS } from "../../shared/catalog.js";
import { originAllowed, rateLimited } from "../../shared/request-guard.js";
import { deliver, json } from "../../shared/deliver.js";

const MAX_BODY = 24_000;
const MIN_FILL_MS = 3_000;

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = s => String(s).replace(/[\r\n]+/g, " ").slice(0, 120);

// Keep only known fields, with the right types, so nothing unexpected reaches the email or the database.
function sanitize(raw) {
  const d = {};
  for (const [k, f] of Object.entries(CONTACT_FIELDS)) {
    if (f.type === "consent" || f.type === "checkbox") continue;
    d[k] = typeof raw[k] === "string" ? raw[k].trim() : "";
  }
  d.services = Array.isArray(raw.services) ? raw.services.filter(v => typeof v === "string").slice(0, 12) : [];
  d.items = Array.isArray(raw.items) ? raw.items.filter(v => typeof v === "string").slice(0, ITEMS.length) : [];
  d.consentPrivacy = raw.consentPrivacy === true;
  return d;
}

async function verifyTurnstile(secret, token, ip) {
  if (!token) return false;
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
  const out = await r.json().catch(() => ({}));
  return out.success === true;
}

export function renderContactEmail(d, meta) {
  const service = servicesLabel(d.services, "fr");
  const row = (k, v) => `<tr><td style="padding:8px 14px 8px 0;color:#5B687B;font:13px Arial,sans-serif;vertical-align:top;width:34%;border-bottom:1px solid #E6E8EB">${esc(k)}</td><td style="padding:8px 0;color:#242A30;font:14px Arial,sans-serif;white-space:pre-wrap;border-bottom:1px solid #E6E8EB">${esc(v)}</td></tr>`;
  const html = `<!doctype html><html><body style="margin:0;background:#F3F4F5;padding:24px">
  <table role="presentation" style="max-width:660px;margin:auto;background:#fff;border-collapse:collapse;width:100%">
  <tr><td style="background:#14283F;padding:22px 28px;border-bottom:3px solid #C5A46D;color:#fff;font:600 18px Georgia,serif">Nouvelle demande — ${esc(clean(d.company))}</td></tr>
  <tr><td style="padding:18px 28px 28px"><table role="presentation" style="width:100%;border-collapse:collapse">
  ${contactRows(d, "fr").map(([k, v]) => row(k, v)).join("")}
  </table>
  <p style="margin-top:22px;font:12px Arial,sans-serif;color:#5B687B">${meta.ref ? `Référence ${esc(meta.ref)} · ` : ""}Envoyé depuis ${esc(meta.page || "la page contact")} · langue du site : ${esc(meta.siteLang)} · ${esc(meta.date)}.<br>
  Répondre directement à cet email répond au demandeur.</p></td></tr></table></body></html>`;
  const text = `Nouvelle demande — site CDO Consulting\n\n${contactText(d, "fr")}\n\nEnvoyé le ${meta.date} — langue du site : ${meta.siteLang}`;
  return { html, text, subject: `${meta.ref ? `[${meta.ref}] ` : ""}Demande — ${clean(d.company)} · ${clean(d.fullName)} (${clean(service)})` };
}

export async function onRequestPost({ request, env }) {
  if (!originAllowed(request, env)) return json(403, { ok: false, code: "forbidden_origin" });
  if (await rateLimited(request, env)) return json(429, { ok: false, code: "rate_limited" });

  if (!(request.headers.get("content-type") || "").includes("application/json")) return json(415, { ok: false, code: "bad_content_type" });
  if (Number(request.headers.get("content-length") || 0) > MAX_BODY) return json(413, { ok: false, code: "too_large" });

  let body;
  try {
    const txt = await request.text();
    if (txt.length > MAX_BODY) return json(413, { ok: false, code: "too_large" });
    body = JSON.parse(txt);
  } catch { return json(400, { ok: false, code: "bad_json" }); }
  if (!body || typeof body !== "object" || !body.data || typeof body.data !== "object") return json(400, { ok: false, code: "bad_payload" });

  if (body.hp) return json(400, { ok: false, code: "spam" });
  if (!(Number(body.elapsedMs) >= MIN_FILL_MS)) return json(400, { ok: false, code: "too_fast" });

  if (env.TURNSTILE_SECRET) {
    const ok = await verifyTurnstile(env.TURNSTILE_SECRET, body.turnstileToken, request.headers.get("cf-connecting-ip"));
    if (!ok) return json(400, { ok: false, code: "captcha" });
  }

  const d = sanitize(body.data);
  const errors = validateContact(d);
  if (Object.keys(errors).length) return json(422, { ok: false, code: "invalid", errors });

  const meta = {
    page: typeof body.page === "string" ? body.page.slice(0, 200) : "",
    siteLang: body.siteLang === "en" ? "en" : "fr",
    date: new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" }) + " (heure de Paris)",
  };
  return deliver(env, {
    mail: ref => renderContactEmail(d, { ...meta, ref }),
    replyTo: d.email,
    lead: {
      form: "contact", name: d.fullName, company: d.company, email: d.email, phone: d.phone, services: servicesLabel(d.services, "fr"),
      contactMethod: "email", siteLang: meta.siteLang, page: meta.page, summary: contactText(d, "fr"), data: d,
    },
  });
}

export function onRequest({ request }) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { allow: "POST" } });
  return json(405, { ok: false, code: "method_not_allowed" });
}
