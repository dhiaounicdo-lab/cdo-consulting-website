// ---------------------------------------------------------------------------
// Contact form schema — single source of truth used by:
//   • the browser form  (/assets/js/contact-schema.js, copied at build time)
//   • the server        (functions/api/contact.js, run by worker/index.js)
// Data minimisation: only what is needed to answer a business request.
// ---------------------------------------------------------------------------

const o = (v, fr, en) => ({ v, fr, en });

// Ids match the offer pages (src/content/offer.mjs), so ?service=<id> preselects a box.
export const SERVICES = [
  o("performance", "Direction financière & performance", "Finance leadership & performance"),
  o("diagnostic", "Audit & diagnostic", "Audit & diagnostics"),
  o("corporate", "Corporate finance", "Corporate finance"),
  o("data", "Data analytics & digitalisation", "Data analytics & digital finance"),
  o("admin-fin", "Finance, comptabilité & gestion administrative", "Finance, accounting & admin support"),
  o("rh", "RH & paie", "HR & payroll support"),
  o("relation-client", "Relation client & ADV", "Customer service & sales admin"),
  o("achats", "Achats & approvisionnement", "Procurement & supply"),
  o("autre", "Autre demande", "Other request"),
];

export const SIZES = [
  o("1-9", "1 à 9 salariés", "1–9 employees"),
  o("10-49", "10 à 49 salariés", "10–49 employees"),
  o("50-249", "50 à 249 salariés", "50–249 employees"),
  o("250+", "250 salariés et plus", "250+ employees"),
  o("projet", "Entreprise en création", "Business being set up"),
];

export const BUDGETS = [
  o("lt5k", "Moins de 5 000 €", "Under €5,000"),
  o("5-15k", "De 5 000 à 15 000 €", "€5,000 to €15,000"),
  o("15-50k", "De 15 000 à 50 000 €", "€15,000 to €50,000"),
  o("gt50k", "Plus de 50 000 €", "Over €50,000"),
  o("tbd", "À définir ensemble", "To be defined together"),
];

export const CONTACT_FIELDS = {
  fullName: { type: "text", required: true, max: 120 },
  company: { type: "text", required: true, max: 160 },
  email: { type: "email", required: true, max: 160 },
  phone: { type: "tel", required: false, max: 40 },
  role: { type: "text", required: false, max: 120 },
  companySize: { type: "select", required: true, options: SIZES },
  services: { type: "checkbox", required: true, options: SERVICES }, // one or more
  description: { type: "textarea", required: true, min: 20, max: 3000 },
  budget: { type: "select", required: false, options: BUDGETS },
  consentPrivacy: { type: "consent", required: true },
};

const EMAIL_RE = /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[a-z]{2,}$/i;
const PHONE_RE = /^\+?[0-9 ().-]{6,40}$/;

// Returns an error key or null.
export function validateContactField(name, value) {
  const f = CONTACT_FIELDS[name];
  if (!f) return null;
  const empty = value == null || value === "" || value === false || (typeof value === "string" && !value.trim()) || (Array.isArray(value) && !value.length);
  if (empty) return f.required ? ({ consent: "consentPrivacy", checkbox: "services" }[f.type] || "required") : null;
  if (f.type === "consent") return value === true ? null : "consentPrivacy";
  if (f.type === "checkbox") {
    if (!Array.isArray(value) || !value.length) return "services";
    return value.every(v => f.options.some(op => op.v === v)) && new Set(value).size === value.length ? null : "option";
  }
  if (typeof value !== "string") return "required";
  const v = value.trim();
  if (f.options && !f.options.some(op => op.v === v)) return "option";
  if (f.type === "email" && !EMAIL_RE.test(v)) return "email";
  if (f.type === "tel" && !PHONE_RE.test(v)) return "phone";
  if (f.min && v.length < f.min) return "minlength";
  if (f.max && v.length > f.max) return "maxlength";
  return null;
}

export function validateContact(data) {
  const errors = {};
  for (const name of Object.keys(CONTACT_FIELDS)) {
    const e = validateContactField(name, data[name]);
    if (e) errors[name] = e;
  }
  return errors;
}

export const labelOf = (list, v, lang = "fr") => (list.find(x => x.v === v) || {})[lang] || v;
export const servicesLabel = (vals, lang = "fr") => (Array.isArray(vals) ? vals : [vals]).map(v => labelOf(SERVICES, v, lang)).join(", ");

// Labelled rows (email body, admin summary, mailto fallback).
export function contactRows(d, lang = "fr") {
  const fr = lang === "fr";
  return [
    [fr ? "Nom et prénom" : "Full name", d.fullName],
    [fr ? "Entreprise" : "Company", d.company],
    [fr ? "Fonction" : "Role", d.role],
    ["Email", d.email],
    [fr ? "Téléphone" : "Phone", d.phone],
    [fr ? "Taille de l’entreprise" : "Company size", labelOf(SIZES, d.companySize, lang)],
    [fr ? "Services recherchés" : "Services needed", servicesLabel(d.services, lang)],
    [fr ? "Budget indicatif" : "Indicative budget", d.budget ? labelOf(BUDGETS, d.budget, lang) : ""],
    [fr ? "Description du besoin" : "Description of the need", d.description],
  ].filter(([, v]) => v);
}

export function contactText(d, lang = "fr") {
  return contactRows(d, lang).map(([k, v]) => `${k} : ${v}`).join("\n");
}
