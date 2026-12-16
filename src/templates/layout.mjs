import { config } from "../config.mjs";
import { icon } from "./icons.mjs";
import { L } from "../content/i18n.mjs";
import { EXPERTISES, BPO, OFFER } from "../content/offer.mjs";

// ---------------------------------------------------------------- routing
// French is the default language (no prefix); English lives under /en/.
export const ROUTES = {
  home:       { fr: "/", en: "/en/" },
  expertises: { fr: "/expertises/", en: "/en/expertise/" },
  bpo:        { fr: "/externalisation/", en: "/en/outsourcing/" },
  sectors:    { fr: "/secteurs/", en: "/en/sectors/" },
  firm:       { fr: "/cabinet/", en: "/en/firm/" },
  quality:    { fr: "/qualite-confidentialite/", en: "/en/quality-confidentiality/" },
  resources:  { fr: "/ressources/", en: "/en/resources/" },
  contact:    { fr: "/contact/", en: "/en/contact/" },
  legal:      { fr: "/mentions-legales/", en: "/en/legal-notice/" },
  privacy:    { fr: "/confidentialite/", en: "/en/privacy-policy/" },
  cookies:    { fr: "/cookies/", en: "/en/cookie-policy/" },
};
for (const s of EXPERTISES) ROUTES["x-" + s.id] = { fr: `/expertises/${s.slug.fr}/`, en: `/en/expertise/${s.slug.en}/` };
for (const s of BPO) ROUTES["x-" + s.id] = { fr: `/externalisation/${s.slug.fr}/`, en: `/en/outsourcing/${s.slug.en}/` };

export const url = (key, lang) => ROUTES[key][lang];
export const abs = path => config.siteUrl + path;
export const offerUrl = (s, lang) => url("x-" + s.id, lang);
export const contactUrl = (lang, service) => url("contact", lang) + (service ? `?service=${service}` : "") + "#formulaire";

// ---------------------------------------------------------------- i18n helper
export function T(lang) {
  const t = x => (x && x.__l ? x[lang] : x);
  return t;
}
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const UI = {
  skip: L("Aller au contenu", "Skip to content"),
  nav: {
    expertises: L("Nos expertises", "Expertise"), bpo: L("Externalisation", "Outsourcing"), sectors: L("Secteurs", "Sectors"),
    firm: L("À propos", "About"), resources: L("Ressources", "Resources"), contact: L("Contact", "Contact"), quality: L("Qualité & confidentialité", "Quality & confidentiality"),
    allExpertises: L("Toutes nos expertises", "All areas of expertise"), allBpo: L("L’externalisation en détail", "Outsourcing in detail"),
  },
  cta: L("Présenter mon besoin", "Tell us what you need"),
  menu: L("Menu", "Menu"), close: L("Fermer", "Close"),
  homeCrumb: L("Accueil", "Home"),
  tagline: L("Des chiffres fiables. Des décisions éclairées.", "Reliable figures. Informed decisions."),
  footerAbout: L("Cabinet de conseil financier, stratégique et organisationnel, au service des dirigeants, des PME, des ETI et des groupes. Équipe basée à Tunis, aux horaires français.", "Financial, strategic and organisational consulting for business leaders, SMEs, mid-sized companies and groups. Team based in Tunis, working French hours."),
  follow: L("Suivez-nous", "Follow us"), soon: L("bientôt disponible", "coming soon"),
  legal: L("Mentions légales", "Legal notice"), privacy: L("Confidentialité", "Privacy"), cookies: L("Cookies", "Cookies"), manageCookies: L("Gérer les cookies", "Manage cookies"),
  rights: L("Tous droits réservés.", "All rights reserved."),
  whatsapp: L("Écrire sur WhatsApp", "Message on WhatsApp"),
  share: L("Partager cette page", "Share this page"), copyLink: L("Copier le lien", "Copy link"), copied: L("Lien copié", "Link copied"),
};
export { UI };

// ---------------------------------------------------------------- logo
// Brand logo: the complete official CDO Consulting artwork (transparent WebP, for dark backgrounds).
export function logo(lang = "fr", place = "header") {
  const sizes = place === "footer" ? "240px" : "(max-width: 599px) 142px, 166px";
  return lang === "en"
    ? `<img class="logo-svg" src="/assets/img/logo-cdo-full-en.webp" srcset="/assets/img/logo-cdo-full-en-360.webp 360w, /assets/img/logo-cdo-full-en.webp 594w" sizes="${sizes}" width="594" height="244" alt="CDO Consulting — Partner in your investments">`
    : `<img class="logo-svg" src="/assets/img/logo-cdo-full.webp" srcset="/assets/img/logo-cdo-full-360.webp 360w, /assets/img/logo-cdo-full.webp 720w" sizes="${sizes}" width="720" height="243" alt="CDO Consulting — Partenaire de vos investissements">`;
}

// ---------------------------------------------------------------- social
export function socialLinks(lang, cls = "") {
  const t = T(lang);
  const items = [["linkedin", "LinkedIn"], ["facebook", "Facebook"], ["instagram", "Instagram"], ["tiktok", "TikTok"]];
  return `<ul class="social ${cls}">${items.map(([k, n]) => {
    const href = config.social[k];
    return href
      ? `<li><a class="social__link" href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${n} (${lang === "fr" ? "nouvel onglet" : "new tab"})" data-track="social_${k}">${icon(k)}</a></li>`
      : `<li><span class="social__link is-soon" role="img" aria-label="${n} — ${t(UI.soon)}" title="${n} — ${t(UI.soon)}">${icon(k)}</span></li>`;
  }).join("")}</ul>`;
}

// Brand-coloured follow buttons for every configured account (contact card, footer).
export function socialButtons(lang, cls = "") {
  const fr = lang === "fr";
  const items = [
    ["linkedin", "LinkedIn", fr ? "Suivez-nous sur LinkedIn" : "Follow us on LinkedIn"],
    ["facebook", "Facebook", fr ? "Suivez-nous sur Facebook" : "Follow us on Facebook"],
    ["instagram", "Instagram", fr ? "Suivez-nous sur Instagram" : "Follow us on Instagram"],
  ].filter(([k]) => config.social[k]);
  if (!items.length) return "";
  return `<div class="soc-btns ${cls}">${items.map(([k, n, label]) => `<a class="btn btn--sm btn--${k}" href="${esc(config.social[k])}" target="_blank" rel="noopener noreferrer" aria-label="${label} (${fr ? "nouvel onglet" : "new tab"})" data-track="social_${k}">${icon(k)} <span class="soc-btns__long">${label}</span><span class="soc-btns__short">${n}</span></a>`).join("")}</div>`;
}

export function waLink(text) {
  return `https://wa.me/${config.contact.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
}

// ---------------------------------------------------------------- header
function megaPanel(lang, id, list, kicker, text, hubKey, hubLabel, extra = "") {
  const t = T(lang);
  return `<div class="mega" id="${id}" hidden>
            <div class="mega__inner">
              <ul class="mega__grid">${list.map((s, n) => `<li><a class="mega__item" href="${offerUrl(s, lang)}">
                <span class="mega__n" aria-hidden="true">0${n + 1}</span>
                <span><strong>${t(s.name)}</strong><small>${t(s.short)}</small></span></a></li>`).join("")}</ul>
              <div class="mega__aside">
                <p class="mega__kicker">${kicker}</p>
                <p>${text}</p>
                <a class="link-arrow link-arrow--light" href="${url(hubKey, lang)}">${t(hubLabel)} ${icon("arrowRight")}</a>${extra}
              </div>
            </div>
          </div>`;
}

function header(lang, page) {
  const t = T(lang);
  const fr = lang === "fr";
  const other = fr ? "en" : "fr";
  const altHref = page.alt ? page.alt[other] : url("home", other);
  const cur = k => (page.navKey === k ? ' aria-current="page"' : "");
  const group = page.group; // "expertise" | "bpo" on offer pages
  const link = (k, label) => `<li class="nav__item nav__item--${k}"><a class="nav__link" href="${url(k, lang)}"${cur(k)}>${t(label)}</a></li>`;
  return `<header class="site-header" data-header>
  <div class="container site-header__inner">
    <a class="brand" href="${url("home", lang)}" aria-label="CDO Consulting — ${t(UI.homeCrumb)}">${logo(lang)}</a>
    <nav class="nav" aria-label="${fr ? "Navigation principale" : "Main navigation"}">
      <ul class="nav__list">
        <li class="nav__item has-mega">
          <button class="nav__link nav__toggle" type="button" aria-expanded="false" aria-controls="mega-expertises"${page.navKey === "expertises" || group === "expertise" ? ' data-current="true"' : ""}>${t(UI.nav.expertises)} ${icon("chevronDown", "nav__chev")}</button>
          ${megaPanel(lang, "mega-expertises", EXPERTISES, fr ? "Conseil financier & stratégique" : "Financial & strategic consulting", fr ? "Cinq pôles pour analyser, décider, financer et piloter." : "Five service areas to analyse, decide, finance and steer.", "expertises", UI.nav.allExpertises)}
        </li>
        <li class="nav__item has-mega">
          <button class="nav__link nav__toggle" type="button" aria-expanded="false" aria-controls="mega-bpo"${page.navKey === "bpo" || group === "bpo" ? ' data-current="true"' : ""}>${t(UI.nav.bpo)} ${icon("chevronDown", "nav__chev")}</button>
          ${megaPanel(lang, "mega-bpo", BPO, fr ? "Externalisation des fonctions support" : "Support-function outsourcing", fr ? "Une équipe dédiée qui prend le relais de vos tâches administratives, avec des responsabilités écrites." : "A dedicated team taking over your administrative work, with responsibilities in writing.", "bpo", UI.nav.allBpo,
            `<a class="mega__sub" href="${url("quality", lang)}">${t(UI.nav.quality)}</a>`)}
        </li>
        ${link("sectors", UI.nav.sectors)}
        ${link("firm", UI.nav.firm)}
        ${link("resources", UI.nav.resources)}
        ${link("contact", UI.nav.contact)}
      </ul>
    </nav>
    <div class="site-header__actions">
      <a class="lang-switch" href="${altHref}" hreflang="${other}" lang="${other}" data-lang-switch aria-label="${other === "en" ? "English version" : "Version française"}">
        <span${fr ? ' class="is-on"' : ""}>FR</span><span aria-hidden="true">/</span><span${!fr ? ' class="is-on"' : ""}>EN</span></a>
      <a class="btn btn--gold btn--sm header-cta" href="${contactUrl(lang)}">${t(UI.cta)}</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="${t(UI.menu)}">${icon("menu", "burger__open")}${icon("close", "burger__close")}</button>
    </div>
  </div>
</header>
  <div class="mobile-menu" id="mobile-menu" hidden>
    <div class="mobile-menu__panel" role="dialog" aria-modal="true" aria-label="${t(UI.menu)}">
      <nav aria-label="${fr ? "Navigation mobile" : "Mobile navigation"}">
        <p class="mobile-menu__label">${t(UI.nav.expertises)}</p>
        <ul class="mobile-menu__list">${EXPERTISES.map(s => `<li><a href="${offerUrl(s, lang)}">${t(s.name)}</a></li>`).join("")}
          <li><a class="mobile-menu__hub" href="${url("expertises", lang)}">${t(UI.nav.allExpertises)}</a></li></ul>
        <p class="mobile-menu__label">${t(UI.nav.bpo)}</p>
        <ul class="mobile-menu__list">${BPO.map(s => `<li><a href="${offerUrl(s, lang)}">${t(s.name)}</a></li>`).join("")}
          <li><a class="mobile-menu__hub" href="${url("bpo", lang)}">${t(UI.nav.allBpo)}</a></li></ul>
        <ul class="mobile-menu__main">
          <li><a href="${url("home", lang)}">${t(UI.homeCrumb)}</a></li>
          <li><a href="${url("sectors", lang)}">${t(UI.nav.sectors)}</a></li>
          <li><a href="${url("firm", lang)}">${t(UI.nav.firm)}</a></li>
          <li><a href="${url("resources", lang)}">${t(UI.nav.resources)}</a></li>
          <li><a href="${url("contact", lang)}">${t(UI.nav.contact)}</a></li>
        </ul>
      </nav>
      <div class="mobile-menu__foot">
        <a class="btn btn--gold btn--block" href="${contactUrl(lang)}">${t(UI.cta)}</a>
        <div class="mobile-menu__row">
          <a class="lang-switch" href="${altHref}" hreflang="${other}" lang="${other}" data-lang-switch><span${fr ? ' class="is-on"' : ""}>Français</span><span aria-hidden="true">/</span><span${!fr ? ' class="is-on"' : ""}>English</span></a>
          <a class="mobile-menu__wa" href="${waLink()}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">${icon("whatsapp")} WhatsApp</a>
        </div>
      </div>
    </div>
  </div>`;
}

// ---------------------------------------------------------------- footer
function footer(lang) {
  const t = T(lang);
  const fr = lang === "fr";
  const c = config.contact;
  const col = (title, items) => `<div><h2 class="site-footer__title">${title}</h2><ul class="site-footer__links">${items.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>`;
  return `<footer class="site-footer">
  <div class="container site-footer__grid">
    <div class="site-footer__brand">
      <a href="${url("home", lang)}" class="brand">${logo(lang, "footer")}</a>
      <p class="site-footer__tagline">${t(UI.tagline)}</p>
      <p>${t(UI.footerAbout)}</p>
    </div>
    ${col(t(UI.nav.expertises), [...EXPERTISES.map(s => [offerUrl(s, lang), t(s.name)]), [url("expertises", lang), t(UI.nav.allExpertises)]])}
    ${col(t(UI.nav.bpo), [...BPO.map(s => [offerUrl(s, lang), t(s.name)]), [url("bpo", lang), t(UI.nav.allBpo)]])}
    ${col(fr ? "Le cabinet" : "The firm", [[url("firm", lang), t(UI.nav.firm)], [url("quality", lang), t(UI.nav.quality)], [url("sectors", lang), t(UI.nav.sectors)], [url("resources", lang), t(UI.nav.resources)]])}
    <div>
      <h2 class="site-footer__title">${t(UI.nav.contact)}</h2>
      <ul class="site-footer__contact">
        <li>${icon("mail")}<a href="mailto:${c.email}" data-track="email_click">${c.email}</a></li>
        <li>${icon("phone")}<a href="tel:${c.phoneE164}">${c.phoneDisplay}</a></li>
        <li>${icon("whatsapp")}<a href="${waLink()}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">WhatsApp</a></li>
        <li>${icon("pin")}<span>${c.address.locality}, ${c.address.region}, ${fr ? c.address.country : c.address.countryEn}</span></li>
      </ul>
      <a class="link-arrow link-arrow--light site-footer__cta" href="${contactUrl(lang)}">${t(UI.cta)} ${icon("arrowRight")}</a>
      ${socialButtons(lang, "soc-btns--footer")}
    </div>
  </div>
  <div class="container site-footer__bottom">
    <p>© ${new Date().getFullYear()} CDO Consulting${fr ? " (Dhia Ouni de Consulting)" : " (Dhia Ouni de Consulting)"}. ${t(UI.rights)}</p>
    ${socialLinks(lang, "social--sm")}
    <ul class="site-footer__legal">
      <li><a href="${url("legal", lang)}">${t(UI.legal)}</a></li>
      <li><a href="${url("privacy", lang)}">${t(UI.privacy)}</a></li>
      <li><a href="${url("cookies", lang)}">${t(UI.cookies)}</a></li>
      <li><button type="button" class="linklike" data-consent-open>${t(UI.manageCookies)}</button></li>
    </ul>
  </div>
</footer>
<a class="wa-float" href="${waLink()}" target="_blank" rel="noopener noreferrer" aria-label="${t(UI.whatsapp)}" data-track="whatsapp_click">${icon("whatsapp")}</a>
<div class="cta-dock" aria-label="${fr ? "Contact rapide" : "Quick contact"}" role="region">
  <a class="btn btn--gold cta-dock__btn" href="${contactUrl(lang)}" data-track="dock_cta">${t(UI.cta)} ${icon("arrowRight")}</a>
  <a class="cta-dock__wa" href="${waLink()}" target="_blank" rel="noopener noreferrer" aria-label="${t(UI.whatsapp)}" data-track="whatsapp_click">${icon("whatsapp")}</a>
</div>`;
}

// ---------------------------------------------------------------- consent UI
function consentUI(lang) {
  const fr = lang === "fr";
  return `<div class="consent" data-consent-banner hidden role="region" aria-label="${fr ? "Gestion des cookies" : "Cookie preferences"}">
  <div class="consent__inner">
    <div class="consent__text">
      <p class="consent__title">${fr ? "Vos choix en matière de cookies" : "Your cookie choices"}</p>
      <p>${fr ? "Nous utilisons uniquement des cookies nécessaires au fonctionnement du site. Avec votre accord, des traceurs publicitaires (Meta, TikTok) peuvent mesurer l’efficacité de nos campagnes. Vous pouvez changer d’avis à tout moment." : "We only use cookies required for the site to work. With your consent, advertising trackers (Meta, TikTok) may measure the effectiveness of our campaigns. You can change your mind at any time."}
      <a href="${url("cookies", lang)}">${fr ? "En savoir plus" : "Learn more"}</a></p>
    </div>
    <div class="consent__actions">
      <button type="button" class="btn btn--outline-light btn--sm" data-consent-reject>${fr ? "Tout refuser" : "Reject all"}</button>
      <button type="button" class="btn btn--outline-light btn--sm" data-consent-open>${fr ? "Personnaliser" : "Customise"}</button>
      <button type="button" class="btn btn--gold btn--sm" data-consent-accept>${fr ? "Tout accepter" : "Accept all"}</button>
    </div>
  </div>
</div>
<div class="modal" data-consent-modal hidden>
  <div class="modal__backdrop" data-consent-close></div>
  <div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="consent-title" tabindex="-1">
    <button type="button" class="modal__close" data-consent-close aria-label="${fr ? "Fermer" : "Close"}">${icon("close")}</button>
    <h2 id="consent-title">${fr ? "Préférences de cookies" : "Cookie preferences"}</h2>
    <div class="consent-opt">
      <div><p class="consent-opt__title">${fr ? "Strictement nécessaires" : "Strictly necessary"}</p>
      <p>${fr ? "Mémorisation de vos choix de cookies et du brouillon de formulaire (dans votre navigateur). Toujours actifs." : "Remembering your cookie choices and form draft (in your browser). Always active."}</p></div>
      <span class="consent-opt__always">${fr ? "Toujours actifs" : "Always on"}</span>
    </div>
    <div class="consent-opt">
      <div><p class="consent-opt__title" id="mk-label">${fr ? "Publicité et mesure des campagnes" : "Advertising and campaign measurement"}</p>
      <p>${fr ? "Meta Pixel (Facebook, Instagram) et TikTok Pixel : mesure des visites issues de nos publicités et des demandes envoyées." : "Meta Pixel (Facebook, Instagram) and TikTok Pixel: measuring visits from our ads and requests sent."}
      <span class="consent-opt__status" data-consent-status></span></p></div>
      <label class="switch"><input type="checkbox" data-consent-marketing aria-labelledby="mk-label"><span class="switch__track" aria-hidden="true"></span></label>
    </div>
    <div class="modal__actions">
      <button type="button" class="btn btn--outline btn--sm" data-consent-reject>${fr ? "Tout refuser" : "Reject all"}</button>
      <button type="button" class="btn btn--primary btn--sm" data-consent-save>${fr ? "Enregistrer mes choix" : "Save my choices"}</button>
    </div>
  </div>
</div>`;
}

// ---------------------------------------------------------------- breadcrumbs
export function breadcrumbs(lang, items) {
  const t = T(lang);
  const all = [{ name: t(UI.homeCrumb), href: url("home", lang) }, ...items];
  return `<nav class="crumbs" aria-label="${lang === "fr" ? "Fil d’Ariane" : "Breadcrumb"}"><ol>${all.map((it, i) =>
    i === all.length - 1 ? `<li aria-current="page">${esc(it.name)}</li>` : `<li><a href="${it.href}">${esc(it.name)}</a></li>`).join("")}</ol></nav>`;
}
export function breadcrumbLd(lang, items) {
  const t = T(lang);
  const all = [{ name: t(UI.homeCrumb), href: url("home", lang) }, ...items];
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.href) })) };
}

// ---------------------------------------------------------------- document
export function page(lang, p) {
  const t = T(lang);
  const canonical = abs(p.path);
  const alt = p.alt || {};
  const ogImage = abs(`/assets/img/og-${lang}.png`);
  const ld = (p.ld || []).map(o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`).join("\n");
  return `<!DOCTYPE html>
<html lang="${lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="canonical" href="${canonical}">
${alt.fr ? `<link rel="alternate" hreflang="fr" href="${abs(alt.fr)}">
<link rel="alternate" hreflang="en" href="${abs(alt.en)}">
<link rel="alternate" hreflang="x-default" href="${abs(alt.fr)}">` : ""}
<meta name="theme-color" content="#14283F">
<meta name="format-detection" content="telephone=no">
<link rel="icon" href="/assets/img/favicon.svg?v=${p.v}" type="image/svg+xml">
<link rel="icon" href="/favicon.ico?v=${p.v}" sizes="16x16 32x32 48x48">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png?v=${p.v}">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CDO Consulting">
<meta property="og:locale" content="${lang === "fr" ? "fr_FR" : "en_GB"}">
<meta property="og:locale:alternate" content="${lang === "fr" ? "en_GB" : "fr_FR"}">
<meta property="og:title" content="${esc(p.ogTitle || p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="CDO Consulting — ${lang === "fr" ? "Des chiffres fiables. Des décisions éclairées." : "Reliable figures. Informed decisions."}">
<meta name="twitter:card" content="summary_large_image">
<script src="/assets/js/boot.js?v=${p.v}"></script>
<link rel="preload" href="/assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/main.css?v=${p.v}">
<script src="/assets/js/site-config.js?v=${p.v}" defer></script>
<script src="/assets/js/main.js?v=${p.v}" defer></script>${config.cfAnalyticsToken && config.cfAnalyticsManualSnippet ? `
<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${esc(JSON.stringify({ token: config.cfAnalyticsToken }))}'></script>` : ""}
${p.contactForm ? `<script type="module" src="/assets/js/contact-form.js?v=${p.v}"></script>` : ""}
${ld}
</head>
<body class="${p.bodyClass || ""}" data-page="${p.key}" data-lang="${lang}">
<a class="skip-link" href="#main">${t(UI.skip)}</a>
${header(lang, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(lang)}
${consentUI(lang)}
</body>
</html>`;
}


// ---------------------------------------------------------------- shared blocks
export function ctaBand(lang, opts = {}) {
  const t = T(lang);
  const fr = lang === "fr";
  const title = opts.title || (fr ? "Parlons de votre projet" : "Let’s talk about your project");
  const text = opts.text || (fr ? "Décrivez votre situation en quelques lignes. Dhia Ouni, expert financier, étudie personnellement chaque demande et vous propose un premier échange." : "Describe your situation in a few lines. Dhia Ouni, financial expert, personally reviews every request and suggests a first conversation.");
  return `<section class="cta-band" aria-labelledby="cta-${opts.id || "band"}">
  <div class="container cta-band__inner">
    <div>
      <h2 id="cta-${opts.id || "band"}">${title}</h2>
      <p>${text}</p>
    </div>
    <div class="cta-band__actions">
      <a class="btn btn--gold btn--lg" href="${contactUrl(lang, opts.service)}">${opts.ctaLabel || (fr ? "Demander un accompagnement" : "Request support")} ${icon("arrowRight")}</a>
      <a class="cta-band__mail" href="mailto:${config.contact.email}" data-track="email_click">${icon("mail")} ${config.contact.email}</a>
      <a class="cta-band__mail" href="${waLink(fr ? "Bonjour, je souhaite échanger avec CDO Consulting au sujet d’un projet." : "Hello, I would like to talk to CDO Consulting about a project.")}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">${icon("whatsapp")} ${fr ? "Échanger avec un consultant" : "Talk to a consultant"}</a>
    </div>
  </div>
</section>`;
}

export function shareBar(lang, path, title) {
  const t = T(lang);
  const u = encodeURIComponent(abs(path));
  const tt = encodeURIComponent(title);
  return `<div class="share" aria-label="${t(UI.share)}">
  <span class="share__label">${icon("share")} ${t(UI.share)}</span>
  <a href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-track="share_linkedin">${icon("linkedin")}</a>
  <a href="https://wa.me/?text=${tt}%20${u}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" data-track="share_whatsapp">${icon("whatsapp")}</a>
  <button type="button" data-copy-link="${abs(path)}" data-copied="${t(UI.copied)}" aria-label="${t(UI.copyLink)}">${icon("link")}</button>
</div>`;
}
