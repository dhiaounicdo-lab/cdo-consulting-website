// CDO Consulting — contact form (ES module, no dependencies).
// POST /api/contact. Success is shown ONLY when the server confirms the request was emailed or stored.
import { validateContact, contactText } from "./contact-schema.js";

const form = document.getElementById("contact-form");
if (form) init();

function init() {
  const FR = document.documentElement.lang !== "en";
  const LANG = FR ? "fr" : "en";
  const CFG = window.CDO_CONFIG || { contact: {} };
  const MAIL = (CFG.contact || {}).email || "";
  const startedAt = Date.now();
  let turnstileToken = "";
  const track = (n, d) => window.CDO?.track?.(n, d);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const FIELDS = ["fullName", "company", "email", "phone", "role", "companyType", "companySize", "services", "items", "description", "urgency", "budget", "consentPrivacy"];

  const ERR = {
    required: FR ? "Ce champ est obligatoire." : "This field is required.",
    email: FR ? "Indiquez une adresse email valide (ex. prenom.nom@entreprise.fr)." : "Enter a valid email address (e.g. firstname.lastname@company.com).",
    phone: FR ? "Indiquez un numéro de téléphone valide (chiffres, espaces, +)." : "Enter a valid phone number (digits, spaces, +).",
    option: FR ? "Choisissez une option dans la liste." : "Choose an option from the list.",
    services: FR ? "Cochez au moins un domaine." : "Tick at least one area.",
    minlength: FR ? "Merci de donner un peu plus de détails (20 caractères minimum)." : "Please give a little more detail (at least 20 characters).",
    maxlength: FR ? "Le texte est trop long." : "The text is too long.",
    consentPrivacy: FR ? "Votre accord est nécessaire pour que nous puissions traiter votre demande." : "Your consent is required for us to process your request.",
  };

  const statusEl = form.querySelector(".cf-status");
  const btn = form.querySelector("[data-submit]");
  form.hidden = false;

  // Areas and their detailed services stay consistent: ticking a detail ticks its area,
  // unticking an area clears its details.
  const area = v => form.querySelector(`input[name="services"][value="${CSS.escape(v)}"]`);
  const details = v => form.querySelector(`details[data-area="${CSS.escape(v)}"]`);
  const refresh = () => form.querySelectorAll("details[data-area]").forEach(d => {
    const chosen = [...d.querySelectorAll("input:checked")].map(x => x.closest("label").textContent.trim());
    d.querySelector("[data-count]").textContent = chosen.length ? ` (${chosen.length})` : "";
    const list = d.parentElement.querySelector("[data-picked]");
    list.textContent = chosen.join(" · ");
    list.hidden = !chosen.length;
  });
  form.addEventListener("change", e => {
    const el = e.target;
    if (el.name === "items" && el.checked) area(el.closest("details").dataset.area).checked = true;
    if (el.name === "services") {
      const d = details(el.value);
      if (d) { d.open = el.checked; if (!el.checked) d.querySelectorAll("input:checked").forEach(x => { x.checked = false; }); }
    }
    refresh();
  });

  // Preselection from the service pages: ?service=<area>&p=<service>&p=<service>
  const params = new URLSearchParams(location.search);
  for (const v of params.getAll("service")) { const box = area(v); if (box) { box.checked = true; const d = details(v); if (d && !params.has("p")) d.open = true; } }
  for (const v of params.getAll("p")) {
    const box = form.querySelector(`input[name="items"][value="${CSS.escape(v)}"]`);
    if (box) { box.checked = true; area(box.closest("details").dataset.area).checked = true; }
  }
  refresh();

  if (CFG.turnstileSiteKey) {
    const box = document.createElement("div");
    box.className = "turnstile-wrap";
    form.querySelector(".cf-actions").before(box);
    const go = () => window.turnstile.render(box, { sitekey: CFG.turnstileSiteKey, language: LANG, callback: t => { turnstileToken = t; }, "expired-callback": () => { turnstileToken = ""; } });
    if (window.turnstile) go();
    else {
      window.__cdoTurnstileReady = go;
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__cdoTurnstileReady";
      s.async = true;
      document.head.appendChild(s);
    }
  }

  form.addEventListener("change", () => { if (form.dataset.tried) validate(false); });
  form.addEventListener("input", () => { if (form.dataset.tried) validate(false); });

  function data() {
    const f = new FormData(form);
    const s = k => String(f.get(k) || "").trim();
    return {
      fullName: s("fullName"), company: s("company"), email: s("email"), phone: s("phone"), role: s("role"),
      companySize: s("companySize"), companyType: s("companyType"), services: f.getAll("services").map(String), items: f.getAll("items").map(String), description: s("description"), urgency: s("urgency"), budget: s("budget"),
      consentPrivacy: form.querySelector('[name="consentPrivacy"]').checked,
    };
  }

  function showError(name, key) {
    const wrap = form.querySelector(`[data-field="${name}"]`);
    if (!wrap) return;
    wrap.classList.toggle("has-error", !!key);
    const p = wrap.querySelector(`[data-error-for="${name}"]`);
    if (p) p.textContent = key ? ERR[key] || ERR.required : "";
    wrap.querySelectorAll("input:not([type=checkbox]), select, textarea").forEach(i => i.setAttribute("aria-invalid", key ? "true" : "false"));
  }

  function validate(focus) {
    const d = data();
    const errors = validateContact(d);
    for (const n of FIELDS) showError(n, errors[n] || null);
    const first = FIELDS.find(n => errors[n]);
    if (first && focus) form.querySelector(`[data-field="${first}"] input, [data-field="${first}"] select, [data-field="${first}"] textarea`)?.focus();
    return { d, ok: !first, count: Object.keys(errors).length };
  }

  function status(kind, html, moveFocus = true) {
    statusEl.innerHTML = html ? `<div class="notice notice--${kind}" role="${kind === "error" ? "alert" : "status"}"><div>${html}</div></div>` : "";
    if (html && moveFocus) statusEl.focus({ preventScroll: false });
  }

  const mailto = d => `mailto:${MAIL}?subject=${encodeURIComponent(`${FR ? "Demande" : "Request"} — ${d.company}`)}&body=${encodeURIComponent(contactText(d, LANG))}`;

  async function send(d) {
    if (CFG.turnstileSiteKey && !turnstileToken) {
      status("error", `<p>${FR ? "Merci de compléter la vérification anti-robot ci-dessus." : "Please complete the anti-bot check above."}</p>`);
      return;
    }
    const label = btn.innerHTML;
    btn.disabled = true;
    btn.setAttribute("aria-busy", "true");
    btn.textContent = FR ? "Envoi en cours…" : "Sending…";
    status("", "");
    let res, out = {};
    try {
      res = await fetch(form.dataset.endpoint || "/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ data: d, hp: form.querySelector("#cf-website").value, elapsedMs: Date.now() - startedAt, turnstileToken, page: location.pathname, siteLang: LANG }),
      });
      out = await res.json().catch(() => ({}));
    } catch { res = null; }
    btn.disabled = false;
    btn.removeAttribute("aria-busy");
    btn.innerHTML = label;

    if (res && res.ok && out.ok && out.id) {
      const ref = typeof out.ref === "string" ? out.ref : "";
      track("lead_submit", { source: "contact_form" });
      form.reset();
      form.querySelectorAll("details[data-area]").forEach(x => { x.open = false; });
      refresh();
      delete form.dataset.tried;
      form.classList.add("is-sent");
      status("ok", FR
        ? `<p class="cf-done__title">Merci, votre demande nous est bien parvenue.</p><p>Dhia Ouni l’étudie personnellement et vous répond à l’adresse ${esc(d.email)}.</p>${ref ? `<p>Votre référence : <strong>${esc(ref)}</strong>. Rappelez-la si vous nous recontactez.</p>` : ""}`
        : `<p class="cf-done__title">Thank you, we have received your request.</p><p>Dhia Ouni reviews it personally and will reply to ${esc(d.email)}.</p>${ref ? `<p>Your reference: <strong>${esc(ref)}</strong>. Please quote it if you contact us again.</p>` : ""}`);
      return;
    }
    if (window.turnstile && CFG.turnstileSiteKey) { try { window.turnstile.reset(); turnstileToken = ""; } catch { /* ignore */ } }
    const code = out.code || (res ? `http_${res.status}` : "network");
    if (code === "invalid" && out.errors) {
      for (const [n, k] of Object.entries(out.errors)) showError(n, k);
      status("error", `<p>${FR ? "Certaines informations ne sont pas valides : elles sont signalées ci-dessus." : "Some information is not valid: it is highlighted above."}</p>`);
      return;
    }
    const why = {
      not_configured: FR ? "L’envoi en ligne n’est pas encore activé : votre demande n’a pas été transmise." : "Online sending is not enabled yet: your request has not been sent.",
      rate_limited: FR ? "Trop d’envois en peu de temps depuis votre connexion : votre demande n’a pas été envoyée. Réessayez dans une minute." : "Too many submissions in a short time from your connection: your request was not sent. Try again in a minute.",
      too_fast: FR ? "Votre demande n’a pas été envoyée (envoi trop rapide, protection anti-spam). Patientez quelques secondes puis réessayez." : "Your request was not sent (sent too quickly, anti-spam protection). Wait a few seconds and try again.",
      captcha: FR ? "La vérification anti-robot a échoué. Merci de la refaire." : "The anti-bot check failed. Please try again.",
      network: FR ? "Connexion impossible : votre demande n’a pas été envoyée." : "Connection failed: your request has not been sent.",
    }[code] || (FR ? "Une erreur est survenue : votre demande n’a pas été envoyée." : "Something went wrong: your request has not been sent.");
    const alt = MAIL ? (FR
      ? ` Vous pouvez réessayer, ou <a href="${esc(mailto(d))}" data-track="email_click">ouvrir votre messagerie avec ce message</a> pour l’envoyer vous-même à ${esc(MAIL)}.`
      : ` You can try again, or <a href="${esc(mailto(d))}" data-track="email_click">open your email app with this message</a> to send it yourself to ${esc(MAIL)}.`) : "";
    status("error", `<p><strong>${why}</strong></p><p>${FR ? "Vos informations sont conservées dans le formulaire." : "Your details are kept in the form."}${alt}</p>`);
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    form.dataset.tried = "1";
    const { d, ok, count } = validate(true);
    if (!ok) {
      status("error", `<p>${FR ? `Merci de corriger ${count > 1 ? `les ${count} champs signalés` : "le champ signalé"}.` : `Please correct the ${count > 1 ? `${count} highlighted fields` : "highlighted field"}.`}</p>`, false);
      return;
    }
    send(d);
  });
}
