// ---------------------------------------------------------------------------
// Contact form schema — single source of truth used by:
//   • the browser form  (/assets/js/contact-schema.js, copied at build time)
//   • the server        (functions/api/contact.js, run by worker/index.js)
// Data minimisation: only what is needed to answer a business request.
// ---------------------------------------------------------------------------

import { ITEMS } from "./catalog.js";

const o = (v, fr, en) => ({ v, fr, en });

// Ids match the offer pages (src/content/offer.mjs), so ?service=<id> preselects a box.
export const SERVICES = [
  o("admin-fin", "Assistance financière & fonctions comptables", "Finance & accounting support"),
  o("corporate", "Corporate finance & stratégie", "Corporate finance & strategy"),
  o("performance", "Performance & pilotage de gestion", "Performance & business management"),
  o("diagnostic", "Risques, gouvernance & transformation", "Risk, governance & transformation"),
  o("data", "Digital, opérations & durabilité", "Digital, operations & sustainability"),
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

export const COMPANY_TYPES = [
  o("tpe-pme", "TPE ou PME", "Small or medium-sized business"),
  o("eti", "ETI", "Mid-sized company"),
  o("groupe", "Groupe ou filiale", "Group or subsidiary"),
  o("investisseur", "Investisseur ou fonds", "Investor or fund"),
  o("createur", "Créateur ou repreneur", "Founder or business buyer"),
  o("autre", "Autre organisation", "Other organisation"),
];

export const URGENCIES = [
  o("immediat", "Urgent : sous deux semaines", "Urgent: within two weeks"),
  o("1-3mois", "Dans un à trois mois", "Within one to three months"),
  o("3mois+", "Dans plus de trois mois", "In more than three months"),
  o("info", "Simple prise de renseignements", "Just gathering information"),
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
  companyType: { type: "select", required: false, options: COMPANY_TYPES },
  companySize: { type: "select", required: true, options: SIZES },
  services: { type: "checkbox", required: true, options: SERVICES }, // one or more
  items: { type: "checkbox", required: false, options: ITEMS }, // detailed services (shared/catalog.js)
  description: { type: "textarea", required: true, min: 20, max: 3000 },
  urgency: { type: "select", required: false, options: URGENCIES },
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

// Detailed services, grouped by area: "Area : service ; service"
export function itemsLabel(vals, lang = "fr") {
  const chosen = ITEMS.filter(x => (vals || []).includes(x.v));
  return [...new Set(chosen.map(x => x.pole))].map(pole => `${labelOf(SERVICES, pole, lang)} : ${chosen.filter(x => x.pole === pole).map(x => x[lang]).join(" ; ")}`).join("\n");
}

// Labelled rows (email body, admin summary, mailto fallback).
export function contactRows(d, lang = "fr") {
  const fr = lang === "fr";
  return [
    [fr ? "Nom et prénom" : "Full name", d.fullName],
    [fr ? "Entreprise" : "Company", d.company],
    [fr ? "Fonction" : "Role", d.role],
    ["Email", d.email],
    [fr ? "Téléphone" : "Phone", d.phone],
    [fr ? "Type d’entreprise" : "Company type", d.companyType ? labelOf(COMPANY_TYPES, d.companyType, lang) : ""],
    [fr ? "Taille de l’entreprise" : "Company size", labelOf(SIZES, d.companySize, lang)],
    [fr ? "Domaines d’intervention" : "Areas of work", servicesLabel(d.services, lang)],
    [fr ? "Prestations" : "Detailed services", itemsLabel(d.items, lang)],
    [fr ? "Niveau d’urgence" : "Urgency", d.urgency ? labelOf(URGENCIES, d.urgency, lang) : ""],
    [fr ? "Budget indicatif" : "Indicative budget", d.budget ? labelOf(BUDGETS, d.budget, lang) : ""],
    [fr ? "Description du besoin" : "Description of the need", d.description],
  ].filter(([, v]) => v);
}

export function contactText(d, lang = "fr") {
  return contactRows(d, lang).map(([k, v]) => `${k} : ${v}`).join("\n");
}
