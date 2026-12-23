// ---------------------------------------------------------------------------
// Page templates: home, expertise and outsourcing hubs, offer pages, sectors, about,
// quality, resources, contact. Legal pages live in legal.mjs.
// Visual language: editorial (typography, rules, numbers, photography), few boxes, no icon tiles.
// ---------------------------------------------------------------------------
import { config } from "../config.mjs";
import { icon } from "./icons.mjs";
import { L } from "../content/i18n.mjs";
import { EXPERTISES, BPO, OFFER, offerById, NOTE_REGULATED } from "../content/offer.mjs";
import { METHOD, WHY, SITUATIONS, TEAMS, CLIENTS, MODES, SECTORS, TOPICS, ARTICLES, GLOSSARY, HOME_FAQ } from "../content/site.mjs";
import { CATALOG, ITEMS } from "../../shared/catalog.js";
import { PHOTOS } from "../content/photos.mjs";
import { SERVICES, SIZES, BUDGETS, COMPANY_TYPES, URGENCIES } from "../../shared/contact-schema.js";
import { url, abs, T, esc, page, ctaBand, socialButtons, breadcrumbs, breadcrumbLd, waLink, UI, ROUTES, offerUrl, contactUrl } from "./layout.mjs";

// ---------------------------------------------------------------- helpers
function photo(slot, lang, { cls = "", sizes = "100vw", eager = false, decorative = false } = {}) {
  const p = PHOTOS[slot];
  if (!p || !p.file) return `<span class="photo-fallback ${cls}" aria-hidden="true"></span>`;
  const base = `/assets/img/photos/${p.file}`;
  const alt = decorative ? "" : esc(T(lang)(p.alt));
  return `<img class="photo ${cls}" src="${base}-1080.webp" srcset="${base}-640.webp 640w, ${base}-1080.webp 1080w, ${base}-1600.webp 1600w, ${base}-2000.webp 2000w" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${alt}" loading="${eager ? "eager" : "lazy"}"${eager ? ' fetchpriority="high"' : ""} decoding="${eager ? "sync" : "async"}" style="object-position:${p.pos}">`;
}
const pad = n => String(n).padStart(2, "0");
const head = (title, intro = "", id = "", cls = "") => `<header class="x-head ${cls}"><h2${id ? ` id="${id}"` : ""}>${title}</h2>${intro ? `<p>${intro}</p>` : ""}</header>`;
const arrow = (href, label, cls = "") => `<a class="link-arrow ${cls}" href="${href}">${label} ${icon("arrowRight")}</a>`;

const PERSON = { "@type": "Person", name: "Dhia Ouni", jobTitle: "Expert financier, gérant / Financial expert, managing director", sameAs: ["https://www.linkedin.com/in/dhia-ouni-7367b5385/"] };
function orgLd(lang) {
  return {
    "@context": "https://schema.org", "@type": "ProfessionalService", "@id": abs("/#organization"),
    name: "CDO Consulting", alternateName: "Dhia Ouni de Consulting", url: abs(url("home", lang)), logo: abs("/assets/img/icon-512.png"), image: abs(`/assets/img/og-${lang}.png`),
    slogan: lang === "fr" ? "Des chiffres fiables. Des décisions éclairées." : "Reliable figures. Informed decisions.",
    email: config.contact.email, telephone: config.contact.phoneE164,
    address: { "@type": "PostalAddress", addressLocality: config.contact.address.locality, addressRegion: config.contact.address.region, addressCountry: config.contact.address.countryCode },
    areaServed: [{ "@type": "Country", name: "Tunisia" }, { "@type": "Country", name: "France" }], availableLanguage: ["fr", "en"], employee: PERSON,
    sameAs: Object.values(config.social).filter(Boolean),
    knowsAbout: ["Conseil financier", "Conseil stratégique", "Corporate finance", "Contrôle de gestion", "Financial Planning & Analysis", "Gestion de trésorerie", "Contrôle interne", "Business plan", "Évaluation financière", "Power BI", "Externalisation des fonctions support"],
  };
}

function faq(lang, items, id = "faq") {
  const t = T(lang);
  return `<div class="faq" id="${id}">${items.map(([q, a]) => `<details class="faq__item"><summary><span>${t(q)}</span>${icon("chevronDown")}</summary><div class="faq__body"><p>${t(a)}</p></div></details>`).join("")}</div>`;
}
const faqLd = (lang, items) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: T(lang)(q), acceptedAnswer: { "@type": "Answer", text: T(lang)(a) } })) });

function pageHero(lang, { crumbs, title, lead, actions = "", cls = "", aside = "" }) {
  return `<section class="hero hero--page x-phero ${cls}" aria-labelledby="page-title">
  <div class="hero__bg" aria-hidden="true"></div>
  <div class="container">
    ${breadcrumbs(lang, crumbs)}
    <div class="x-phero__grid">
      <div>
        <h1 id="page-title">${title}</h1>
        ${lead ? `<p class="hero__lead">${lead}</p>` : ""}
        ${actions ? `<div class="x-phero__actions">${actions}</div>` : ""}
      </div>
      ${aside}
    </div>
  </div>
</section>`;
}

function methodSteps(lang, cls = "") {
  const t = T(lang);
  return `<ol class="x-method ${cls}">${METHOD.map((m, n) => `<li><span class="x-method__n">${pad(n + 1)}</span><h3>${t(m.t)}</h3><p>${t(m.d)}</p></li>`).join("")}</ol>`;
}

function regulatedNote(lang, id = "cadre") {
  const fr = lang === "fr";
  return `<section class="section section--white x-section-tight" aria-labelledby="${id}">
  <div class="container x-note">
    <h2 id="${id}" class="x-note__title">${fr ? "Avec vos partenaires" : "Alongside your advisers"}</h2>
    <p>${T(lang)(NOTE_REGULATED)}</p>
  </div>
</section>`;
}


// Named contact card, as on large firms' service pages: a real person to write to.
function personCard(lang, service) {
  const fr = lang === "fr";
  return `<aside class="i-person" aria-label="${fr ? "Votre interlocuteur" : "Your contact"}">
      <p class="i-tag">${fr ? "Votre interlocuteur" : "Your contact"}</p>
      <div class="i-person__id"><span class="i-person__avatar" aria-hidden="true">DO</span>
        <div><p class="i-person__name">Dhia Ouni</p><p class="i-person__role">${fr ? "Expert financier · Gérant" : "Financial expert · Managing director"}</p><p class="i-person__meta">${fr ? "Certifié RGPD · La Nouvelle Soukra, Tunisie" : "GDPR certified · La Nouvelle Soukra, Tunisia"}</p></div></div>
      <p>${fr ? "Il lit chaque demande, vous rappelle pour comprendre votre situation et définit avec vous le périmètre de la mission." : "He reads every request, calls you back to understand your situation and defines the scope of the engagement with you."}</p>
      <a class="btn btn--primary btn--block" href="${contactUrl(lang, service)}">${fr ? "Envoyer un message" : "Send a message"} ${icon("arrowRight")}</a>
      ${socialButtons(lang, "soc-btns--card")}
    </aside>`;
}

// Closing contact tiles: four ways to reach us, each one a real channel.
function contactTiles(lang) {
  const fr = lang === "fr"; const c = config.contact;
  const tile = (href, ic, title, text, ext = false) => `<li><a class="i-tile" href="${href}"${ext ? ' target="_blank" rel="noopener noreferrer" data-track="whatsapp_click"' : ""}>${icon(ic)}<strong>${title}</strong><span>${text}</span></a></li>`;
  return `<section class="section section--light i-contact" aria-labelledby="home-contact">
  <div class="container">
    <p class="i-tag">${fr ? "Contact" : "Contact"}</p>
    ${head(fr ? "Un besoin ? Parlons de votre situation." : "A need? Let’s talk about your situation.", fr ? "Choisissez le moyen qui vous convient : la réponse vient toujours de Dhia Ouni." : "Choose whichever suits you: the reply always comes from Dhia Ouni.", "home-contact")}
    <ul class="i-tiles">
      ${tile(contactUrl(lang), "arrowRight", fr ? "Présenter mon besoin" : "Tell us what you need", fr ? "Le formulaire, en quelques minutes" : "The form, in a few minutes")}
      ${tile(`mailto:${c.email}`, "mail", fr ? "Écrire un email" : "Send an email", c.email)}
      ${tile(`tel:${c.phoneE164}`, "phone", fr ? "Appeler" : "Call", c.phoneDisplay)}
      ${tile(waLink(fr ? "Bonjour, je souhaite échanger avec CDO Consulting." : "Hello, I would like to talk to CDO Consulting."), "whatsapp", fr ? "Échanger sur WhatsApp" : "Chat on WhatsApp", fr ? "Aux horaires de bureau français" : "During French office hours", true)}
    </ul>
  </div>
</section>`;
}

// =============================================================================
// HOME
// =============================================================================
export function home(lang, v) {
  const t = T(lang); const fr = lang === "fr";
  const body = `
<section class="hero hero--home x-hero i-hero" aria-labelledby="hero-title">
  <div class="i-hero__media" aria-hidden="true">${photo("hero", lang, { eager: true, decorative: true })}</div>
  <div class="container i-hero__inner">
    <h1 id="hero-title"><span class="i-tag i-tag--light">${fr ? "Externalisation et conseil financier · Tunis" : "Outsourcing & financial consulting · Tunis"}</span> ${fr ? "Votre équipe finance et RH,<br><em>sans recruter.</em>" : "Your finance and HR team,<br><em>without hiring.</em>"}</h1>
    <p class="i-hero__lead">${fr ? "Basée près de Tunis, notre équipe épaule les PME, les ETI et les groupes, en Tunisie et en France : suivi financier, administration RH et, quand il le faut, une direction financière à temps partagé." : "Based near Tunis, our team backs up SMEs, mid-sized companies and groups in Tunisia and France: finance support, HR administration and, when you need it, a part-time CFO."}</p>
    <div class="i-hero__actions">
      <a class="btn btn--gold btn--lg" href="${contactUrl(lang)}">${fr ? "Demander un accompagnement" : "Request support"} ${icon("arrowRight")}</a>
      <a class="h-link h-link--light" href="${url("expertises", lang)}">${fr ? "Découvrir nos expertises" : "Explore our expertise"}</a>
    </div>
  </div>
  <nav class="i-hero__poles" aria-label="${fr ? "Nos cinq pôles" : "Our five service areas"}">
    <ol class="container">${EXPERTISES.map((s, n) => `<li><a href="${offerUrl(s, lang)}"><span>${pad(n + 1)}</span>${t(s.name)}</a></li>`).join("")}</ol>
  </nav>
</section>

<section class="section section--light" aria-labelledby="home-bpo">
  <div class="container">
    <div class="x-headrow">
      <div><p class="i-tag">${fr ? "Vos équipes externalisées" : "Your outsourced teams"}</p>
      ${head(fr ? "Une équipe finance, une équipe RH, sans recruter" : "A finance team and an HR team, without hiring", fr ? "Notre équipe prend le relais de tâches précises. Le périmètre et les responsabilités sont écrits ; chaque livrable est relu ; les décisions restent les vôtres." : "Our team takes over specific tasks. Scope and responsibilities are in writing; every deliverable is reviewed; decisions stay with you.", "home-bpo")}</div>
      ${arrow(url("bpo", lang), fr ? "L’externalisation en détail" : "Outsourcing in detail")}
    </div>
    <ul class="i-cards i-cards--3">${TEAMS.map(x => { const s = offerById[x.to]; return `<li class="i-card">
      <a href="${offerUrl(s, lang)}">
        <figure class="i-card__media">${photo(s.photo, lang, { sizes: "(max-width: 699px) 100vw, 33vw", decorative: true })}</figure>
        <div class="i-card__body">
          <p class="i-tag">${t(x.k)}</p>
          <h3>${t(x.t)}</h3>
          <p>${t(x.d)}</p>
          <span class="i-card__more">${fr ? "En savoir plus" : "Learn more"} ${icon("arrowRight")}</span>
        </div>
      </a></li>`; }).join("")}</ul>
    <p class="i-more">${fr ? "Nous prenons aussi en charge" : "We also handle"} ${BPO.filter(s => s.id !== "rh").map(s => `<a class="h-link" href="${offerUrl(s, lang)}">${t(s.name)}</a>`).join(fr ? " et " : " and ")}.</p>
  </div>
</section>

<section class="section section--white" aria-labelledby="home-help">
  <div class="container x-intro">
    <div>
      <p class="i-tag">${fr ? "Votre situation" : "Your situation"}</p>
      <h2 id="home-help" class="x-intro__title">${fr ? "Comment pouvons-nous vous aider ?" : "How can we help?"}</h2>
      <p class="x-lead">${fr ? "Nous partons de vos chiffres pour éclairer vos décisions : nous analysons, nous structurons, puis nous accompagnons la mise en œuvre." : "We start from your figures to inform your decisions: we analyse, we structure, then we support implementation."}</p>
    </div>
    <ul class="x-situations">${SITUATIONS.map(x => `<li><a href="${offerUrl(offerById[x.to], lang)}"><strong>${t(x.t)}</strong><span>${t(x.d)}</span>${icon("arrowRight")}</a></li>`).join("")}</ul>
  </div>
</section>

<section class="section section--light" aria-labelledby="home-expertises">
  <div class="container">
    <div class="x-headrow">
      <div><p class="i-tag">${fr ? "Nos expertises" : "Our expertise"}</p>
      ${head(fr ? "Cinq pôles, un même objectif : des décisions qui reposent sur des chiffres justes" : "Five areas, one aim: decisions that rest on accurate figures", "", "home-expertises")}</div>
      ${arrow(url("expertises", lang), fr ? "Toutes nos expertises" : "All areas of expertise")}
    </div>
    <ul class="i-cards">${EXPERTISES.map((s, n) => `<li class="i-card">
      <a href="${offerUrl(s, lang)}">
        <figure class="i-card__media">${photo(s.photo, lang, { sizes: "(max-width: 699px) 100vw, (max-width: 1099px) 50vw, 33vw", decorative: true })}</figure>
        <div class="i-card__body">
          <p class="i-tag">${fr ? "Pôle" : "Area"} ${pad(n + 1)}</p>
          <h3>${t(s.name)}</h3>
          <p>${t(s.short)}</p>
          <span class="i-card__more">${fr ? "En savoir plus" : "Learn more"} ${icon("arrowRight")}</span>
        </div>
      </a></li>`).join("")}
      <li class="i-card i-card--cta">
        <a href="${contactUrl(lang)}">
          <div class="i-card__body">
            <p class="i-tag i-tag--light">${fr ? "Besoin d’orientation ?" : "Not sure where to start?"}</p>
            <h3>${fr ? "Décrivez votre situation, nous vous orientons vers le bon pôle." : "Describe your situation and we will point you to the right area."}</h3>
            <span class="i-card__more">${fr ? "Présenter mon besoin" : "Tell us what you need"} ${icon("arrowRight")}</span>
          </div>
        </a></li>
    </ul>
  </div>
</section>

<section class="i-facts" aria-label="${fr ? "CDO Consulting en chiffres" : "CDO Consulting in figures"}">
  <ul class="container">
    <li><strong>${EXPERTISES.length}</strong><span>${fr ? "pôles d’expertise en conseil financier, stratégique et organisationnel" : "service areas in financial, strategic and organisational consulting"}</span></li>
    <li><strong>${ITEMS.length}</strong><span>${fr ? "prestations détaillées, décrites selon leur périmètre réel" : "detailed services, described as they really are"}</span></li>
    <li><strong>${BPO.length}</strong><span>${fr ? "fonctions support que vous pouvez externaliser" : "support functions you can outsource"}</span></li>
    <li><strong>1</strong><span>${fr ? "interlocuteur : chaque demande est lue par Dhia Ouni" : "point of contact: every request is read by Dhia Ouni"}</span></li>
  </ul>
</section>

<section class="i-founder" aria-labelledby="home-founder">
  <div class="container i-founder__grid">
    <div>
      <p class="i-tag">${fr ? "Un mot avant de commencer" : "A word before we start"}</p>
      <h2 id="home-founder" class="sr-only">${fr ? "Le mot de Dhia Ouni" : "A word from Dhia Ouni"}</h2>
      <blockquote class="i-founder__quote"><p>${fr ? "« Derrière chaque chiffre, il y a une décision à prendre. Notre travail consiste à rendre vos chiffres fiables, lisibles et utiles, puis à vous aider à agir. Écrivez-nous : j’étudie personnellement chaque demande. »" : "“Behind every figure, there is a decision to make. Our job is to make your figures reliable, readable and useful, then to help you act. Write to us: I personally review every request.”"}</p></blockquote>
    </div>
    ${personCard(lang)}
  </div>
</section>

<section class="section section--light" aria-labelledby="home-who">
  <div class="container x-duo">
    <div>
      ${head(fr ? "À qui nous nous adressons" : "Who we work for", "", "home-who")}
      <dl class="x-duo__list">${CLIENTS.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl>
    </div>
    <div>
      ${head(fr ? "Comment nous intervenons" : "How we work with you")}
      <dl class="x-duo__list">${MODES.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl>
    </div>
  </div>
</section>

<section class="section section--white" aria-labelledby="home-why">
  <div class="container">
    <p class="i-tag">${fr ? "Notre différence" : "What sets us apart"}</p>
    ${head(fr ? "Pourquoi nous choisir ?" : "Why choose us?", fr ? "Pas de promesse spectaculaire : une façon de travailler." : "No spectacular promises: a way of working.", "home-why")}
    <ol class="x-why">${WHY.map((w, n) => `<li><span class="x-why__n">${pad(n + 1)}</span><h3>${t(w.t)}</h3><p>${t(w.d)}</p></li>`).join("")}</ol>
  </div>
</section>

<section class="section section--light" aria-labelledby="home-sectors">
  <div class="container">
    <div class="x-headrow">
      <div><p class="i-tag">${fr ? "Secteurs" : "Sectors"}</p>
      ${head(fr ? "Les secteurs que nous accompagnons" : "Sectors we work with", fr ? "Les enjeux financiers changent d’un métier à l’autre ; la méthode, elle, s’adapte." : "Financial issues differ from one business to another; the method adapts.", "home-sectors")}</div>
      ${arrow(url("sectors", lang), fr ? "Voir les secteurs" : "See sectors")}
    </div>
    <ul class="x-sectors">${SECTORS.map(s => `<li><h3>${t(s.t)}</h3><p>${t(s.d)}</p></li>`).join("")}</ul>
  </div>
</section>

<section class="section section--white" aria-labelledby="home-method">
  <div class="container">
    <p class="i-tag">${fr ? "Méthode" : "Method"}</p>
    ${head(fr ? "Comment se déroule une mission" : "How an engagement runs", fr ? "Cinq étapes, les mêmes pour une mission de conseil ou d’externalisation." : "Five steps, the same for an advisory or an outsourcing engagement.", "home-method")}
    ${methodSteps(lang)}
  </div>
</section>

<section class="h-section h-bridge" aria-labelledby="home-remote">
  <div class="container h-bridge__grid">
    <div class="h-bridge__photos">
      <figure>${photo("tunis", lang, { sizes: "(max-width: 899px) 50vw, 25vw" })}<figcaption>${fr ? "Tunis, notre équipe" : "Tunis, our team"}</figcaption></figure>
      <figure>${photo("paris", lang, { sizes: "(max-width: 899px) 50vw, 25vw" })}<figcaption>${fr ? "France, votre entreprise" : "France, your company"}</figcaption></figure>
    </div>
    <div class="h-bridge__copy">
      <h2 id="home-remote">${fr ? "Depuis Tunis, au rythme de la France" : "From Tunis, on French time"}</h2>
      <p>${fr ? "Notre équipe est basée à La Nouvelle Soukra, près de Tunis. Elle travaille aux horaires français, en français, par les canaux que vous choisissez, avec des accès limités à votre mission. Tous nos rendez-vous se tiennent en ligne, sur Google Meet, Microsoft Teams ou WhatsApp." : "Our team is based in La Nouvelle Soukra, near Tunis. It works French hours, in French, through the channels you choose, with access limited to your engagement. All our meetings are held online, on Google Meet, Microsoft Teams or WhatsApp."}</p>
      ${arrow(url("firm", lang), fr ? "Découvrir le cabinet" : "About the firm")}
    </div>
  </div>
</section>

<section class="section section--light" aria-labelledby="home-faq">
  <div class="container narrow">
    ${head(fr ? "Les questions qu’on nous pose souvent" : "Questions we are often asked", "", "home-faq", "x-head--center")}
    ${faq(lang, HOME_FAQ)}
  </div>
</section>
${contactTiles(lang)}`;
  return page(lang, {
    key: "home", v, path: url("home", lang), alt: ROUTES.home, navKey: "home", bodyClass: "is-home",
    title: fr ? "Équipe financière et RH externalisée | CDO Consulting" : "Outsourced finance & HR team, Tunis | CDO Consulting",
    description: fr ? "Équipe financière externalisée et équipe RH dédiée, près de Tunis. DAF à temps partagé, business plan, Power BI. Pour PME et groupes, Tunisie et France." : "Outsourced finance team and dedicated HR team near Tunis. Part-time CFO, business plans, Power BI. For SMEs and groups in Tunisia and France.",
    ld: [orgLd(lang), { "@context": "https://schema.org", "@type": "WebSite", name: "CDO Consulting", url: abs(url("home", lang)), inLanguage: lang }, faqLd(lang, HOME_FAQ)],
    body,
  });
}

// =============================================================================
// HUBS
// =============================================================================
function offerBlocks(lang, list, shift = 0) {
  const t = T(lang); const fr = lang === "fr";
  return list.map((s, n0) => { const n = n0 + shift; return `
<section class="section ${n % 2 ? "section--light" : "section--white"} x-block-wrap" aria-labelledby="b-${s.id}">
  <div class="container x-block${n % 2 ? " x-block--rev" : ""}">
    <figure class="x-block__media">${photo(s.photo, lang, { sizes: "(max-width: 899px) 100vw, 44vw", decorative: true })}</figure>
    <div class="x-block__body">
      <p class="x-block__n">${pad(n0 + 1)}${s.tag ? ` <span>${t(s.tag).split(" · ")[1] || ""}</span>` : ""}</p>
      <h2 id="b-${s.id}">${t(s.name)}</h2>
      <p class="x-lead">${t(s.problem[0])}</p>
      <ul class="x-ticks">${s.offer.map(g => `<li>${t(g.t)}</li>`).join("")}</ul>
      ${arrow(offerUrl(s, lang), s.group === "expertise" ? (fr ? `Voir les ${ITEMS.filter(x => x.pole === s.id).length} prestations` : `See the ${ITEMS.filter(x => x.pole === s.id).length} services`) : (fr ? "Voir le détail" : "See the details"))}
    </div>
  </div>
</section>`; }).join("");
}

export function expertisesPage(lang, v) {
  const t = T(lang); const fr = lang === "fr";
  const crumbs = [{ name: t(UI.nav.expertises), href: url("expertises", lang) }];
  const body = `
${pageHero(lang, { crumbs, title: fr ? "Cinq pôles au service de vos décisions" : "Five service areas that serve your decisions",
    lead: fr ? "Finance, stratégie, performance, risques et digital : choisissez un pôle, puis les prestations qui vous sont utiles." : "Finance, strategy, performance, risk and digital: choose an area, then the services you need.",
    actions: `<a class="btn btn--gold" href="${contactUrl(lang)}">${fr ? "Présenter votre besoin" : "Tell us what you need"} ${icon("arrowRight")}</a>` })}
<nav class="x-jump" aria-label="${fr ? "Nos pôles" : "Service areas"}"><div class="container"><ul>${EXPERTISES.map((s, n) => `<li><a href="#b-${s.id}"><span>${pad(n + 1)}</span>${t(s.name)}</a></li>`).join("")}</ul></div></nav>
${offerBlocks(lang, EXPERTISES)}
<section class="section section--warm" aria-labelledby="exp-method">
  <div class="container">
    ${head(fr ? "Comment se déroule une mission" : "How an engagement runs", fr ? "Chaque mission a un périmètre écrit, des livrables définis et un calendrier." : "Every engagement has a written scope, defined deliverables and a timetable.", "exp-method")}
    ${methodSteps(lang)}
  </div>
</section>
${regulatedNote(lang)}
${ctaBand(lang, { id: "expertises" })}`;
  return page(lang, {
    key: "expertises", v, path: url("expertises", lang), alt: ROUTES.expertises, navKey: "expertises",
    title: fr ? "Nos expertises en conseil financier | CDO Consulting" : "Our financial consulting expertise | CDO Consulting",
    description: fr ? "Cinq pôles : assistance financière, corporate finance et stratégie, pilotage de la performance, risques et gouvernance, digital et opérations." : "Five areas: finance support, corporate finance and strategy, performance management, risk and governance, digital and operations.",
    ld: [breadcrumbLd(lang, crumbs), { "@context": "https://schema.org", "@type": "ItemList", itemListElement: EXPERTISES.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: t(s.name), url: abs(offerUrl(s, lang)) })) }],
    body,
  });
}

export function bpoPage(lang, v) {
  const t = T(lang); const fr = lang === "fr";
  const crumbs = [{ name: t(UI.nav.bpo), href: url("bpo", lang) }];
  const reasons = [
    [L("Se recentrer", "Refocus"), L("Vos équipes consacrent leur temps à ce qui demande leur jugement et leur connaissance du métier.", "Your teams spend their time on what needs their judgement and business knowledge.")],
    [L("Gagner en régularité", "Gain regularity"), L("Les tâches récurrentes sont faites à date fixe, avec la même méthode, même pendant les congés.", "Recurring tasks are done on fixed dates, with the same method, even during holidays.")],
    [L("Ajuster la capacité", "Adjust capacity"), L("Plus de renfort en période haute, moins le reste de l’année, sans recrutement.", "More support in busy periods, less the rest of the year, without hiring.")],
    [L("Maîtriser les coûts", "Control costs"), L("Un coût lié au périmètre convenu, prévisible et révisable.", "A cost linked to the agreed scope, predictable and adjustable.")],
  ];
  const steps = [
    [L("Cadrage", "Scoping"), L("Nous analysons vos tâches, vos volumes, vos outils et vos contraintes.", "We review your tasks, volumes, tools and constraints.")],
    [L("Périmètre écrit", "Written scope"), L("Tâches, fréquences, livrables, délais et responsabilités sont fixés dans la lettre de mission.", "Tasks, frequencies, deliverables, deadlines and responsibilities are set in the engagement letter.")],
    [L("Démarrage", "Start-up"), L("Accès nominatifs à vos outils, procédures écrites, interlocuteur désigné.", "Named access to your tools, written procedures, a designated contact.")],
    [L("Production et contrôle", "Production and checks"), L("Les travaux sont réalisés selon le calendrier, puis relus avant de vous être remis.", "Work is carried out on schedule, then reviewed before it reaches you.")],
    [L("Suivi et ajustement", "Review and adjustment"), L("Un point régulier sur les volumes, les délais et la qualité ; le périmètre évolue avec vous.", "A regular review of volumes, lead times and quality; the scope evolves with you.")],
  ];
  const modes = [
    [L("Récurrent", "Recurring"), L("Une prise en charge continue, au mois.", "Ongoing support, month by month.")],
    [L("Renfort de pointe", "Peak support"), L("Pour une saison, un pic d’activité, un remplacement.", "For a season, a busy period, a replacement.")],
    [L("Projet", "Project"), L("Une reprise d’historique, une réorganisation, une migration.", "A backlog clean-up, a reorganisation, a migration.")],
  ];
  const body = `
${pageHero(lang, { crumbs, title: fr ? "Externalisation des fonctions support" : "Support-function outsourcing",
    lead: fr ? "Administration RH, relation client, achats : une équipe dédiée prend le relais de vos tâches de support, dans un cadre écrit, avec des contrôles et sous votre autorité." : "HR administration, customer service, purchasing: a dedicated team takes over your support tasks, within a written framework, with checks and under your authority.",
    actions: `<a class="btn btn--gold" href="${contactUrl(lang)}">${fr ? "Demander un devis" : "Request a quote"} ${icon("arrowRight")}</a>` })}
<section class="section section--white" aria-labelledby="bpo-why">
  <div class="container x-intro">
    <h2 id="bpo-why" class="x-intro__title">${fr ? "Pourquoi externaliser ?" : "Why outsource?"}</h2>
    <div class="x-intro__body">
      <p class="x-lead">${fr ? "Externaliser n’a de sens que si le travail est fiable, livré à temps et contrôlé. C’est sur ces trois points que nous nous engageons, et c’est ce qui distingue un prolongement de votre équipe d’un simple prestataire." : "Outsourcing only makes sense if the work is reliable, on time and checked. Those are the three things we commit to, and what makes the difference between an extension of your team and a mere supplier."}</p>
      <dl class="x-pillars x-pillars--2">${reasons.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl>
    </div>
  </div>
</section>
${offerBlocks(lang, BPO, 1)}
<section class="section section--navy" aria-labelledby="bpo-how">
  <div class="container">
    ${head(fr ? "Comment se passe la collaboration" : "How we work together", "", "bpo-how", "x-head--light")}
    <ol class="x-method x-method--light">${steps.map(([a, b], n) => `<li><span class="x-method__n">${pad(n + 1)}</span><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join("")}</ol>
  </div>
</section>
<section class="section section--white" aria-labelledby="bpo-resp">
  <div class="container x-split">
    <div class="x-split__aside">
      ${head(fr ? "Qui fait quoi" : "Who does what", fr ? "Les responsabilités sont écrites avant de commencer. Il n’y a pas de zone grise." : "Responsibilities are written down before we start. There are no grey areas.", "bpo-resp")}
      ${arrow(url("quality", lang), fr ? "Qualité et confidentialité" : "Quality and confidentiality")}
    </div>
    <div class="x-resp">
      <div><h3>${fr ? "Nous" : "We"}</h3><ul class="x-ticks">${[L("Réalisons les tâches convenues, au calendrier convenu", "Carry out the agreed tasks on the agreed timetable"), L("Relisons chaque livrable avant de vous le remettre", "Review every deliverable before handing it over"), L("Vous signalons toute anomalie ou information manquante", "Flag any anomaly or missing information"), L("Rendons compte de l’activité", "Report on activity")].map(x => `<li>${t(x)}</li>`).join("")}</ul></div>
      <div><h3>${fr ? "Vous" : "You"}</h3><ul class="x-ticks">${[L("Transmettez les informations nécessaires", "Provide the necessary information"), L("Validez, décidez et signez, selon vos délégations", "Approve, decide and sign, under your delegations"), L("Conservez les missions confiées à vos professionnels réglementés", "Keep engagements entrusted to your regulated professionals"), L("Fixez les règles que nous appliquons", "Set the rules we apply")].map(x => `<li>${t(x)}</li>`).join("")}</ul></div>
    </div>
  </div>
</section>
<section class="section section--warm" aria-labelledby="bpo-modes">
  <div class="container">
    ${head(fr ? "Un dispositif adapté à votre besoin" : "A set-up adapted to your needs", fr ? "Le dispositif se construit à partir de votre situation, et peut évoluer." : "The set-up is built around your situation, and can evolve.", "bpo-modes")}
    <ul class="x-modes">${modes.map(([a, b]) => `<li><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join("")}</ul>
  </div>
</section>
${regulatedNote(lang)}
${ctaBand(lang, { id: "bpo", title: fr ? "Quelles tâches voulez-vous confier ?" : "Which tasks would you like to hand over?" })}`;
  return page(lang, {
    key: "bpo", v, path: url("bpo", lang), alt: ROUTES.bpo, navKey: "bpo",
    title: fr ? "Externalisation des fonctions support en Tunisie | CDO" : "Back-office outsourcing to Tunisia (BPO) | CDO Consulting",
    description: fr ? "Back-office externalisé : administration RH et préparation de la paie, relation client, ADV et achats. Périmètre écrit, contrôle, confidentialité." : "Outsourced back office: HR admin and payroll prep, customer service, sales admin and purchasing. Written scope, quality checks, confidentiality.",
    ld: [breadcrumbLd(lang, crumbs), { "@context": "https://schema.org", "@type": "ItemList", itemListElement: BPO.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: t(s.name), url: abs(offerUrl(s, lang)) })) }],
    body,
  });
}

// =============================================================================
// OFFER PAGE (expertise or outsourcing line)
// =============================================================================
// Strip linking the five service areas together (hub order), shown under the page hero.
function poleNav(lang, current) {
  const t = T(lang);
  return `<nav class="x-jump x-jump--poles" aria-label="${lang === "fr" ? "Nos pôles" : "Service areas"}"><div class="container"><ul>${EXPERTISES.map((s, n) => `<li><a href="${offerUrl(s, lang)}"${s.id === current ? ' aria-current="page"' : ""}><span>${pad(n + 1)}</span>${t(s.name)}</a></li>`).join("")}</ul></div></nav>`;
}

// Outsourcing pages: plain list of tasks.
function offerList(lang, s) {
  const t = T(lang); const fr = lang === "fr";
  return `<section class="section section--light" id="offre" aria-labelledby="offre-h">
  <div class="container">
    ${head(fr ? "Ce que nous faisons" : "What we do", fr ? "Vous retenez ce qui vous est utile : le périmètre est écrit avec vous avant de commencer." : "You choose what is useful to you: the scope is written with you before we start.", "offre-h")}
    <div class="x-offer">${s.offer.map(g => `<div class="x-offer__group"><h3>${t(g.t)}</h3><ul>${g.items.map(i => `<li>${t(i)}</li>`).join("")}</ul></div>`).join("")}</div>
  </div>
</section>`;
}

// Service area pages: every service can be ticked, then sent to the contact form.
// Plain GET form (works without JavaScript); main.js only adds the counter.
function servicePicker(lang, s) {
  const t = T(lang); const fr = lang === "fr";
  const groups = s.offer;
  return `<section class="section section--light" id="offre" aria-labelledby="offre-h">
  <div class="container">
    ${head(fr ? "Nos prestations" : "Our services", fr ? "Le périmètre exact de chaque mission est défini et écrit avec vous." : "The exact scope of each engagement is defined and written with you.", "offre-h")}
    ${groups.length > 2 ? `<ul class="x-anchors">${groups.map(g => `<li><a href="#p-${g.id}">${t(g.t)}</a></li>`).join("")}</ul>` : ""}
    <div class="x-picker">
      ${groups.map(g => `<fieldset class="x-fam" id="p-${g.id}">
        <legend class="sr-only">${t(g.t)}</legend>
        <div class="x-fam__head">
          <h3>${t(g.t)}</h3>
          ${g.intro ? `<p>${t(g.intro)}</p>` : ""}
          ${g.note ? `<p class="x-fam__note">${t(g.note)}</p>` : ""}
          ${g.see ? arrow(offerUrl(offerById[g.see], lang), fr ? `Voir aussi : ${t(offerById[g.see].name)}` : `See also: ${t(offerById[g.see].name)}`) : ""}
        </div>
        <ul class="x-fam__items">${g.items.map(i => `<li class="x-item x-item--static"><span class="x-item__mark" aria-hidden="true">${icon("check")}</span><span>${t(i)}</span></li>`).join("")}</ul>
      </fieldset>`).join("")}
      <div class="x-picker__bar"><p>${fr ? "Une ou plusieurs de ces prestations vous intéressent ?" : "Interested in one or more of these services?"}</p>
        <a class="btn btn--gold" href="${contactUrl(lang, s.id)}">${fr ? "Demander un accompagnement" : "Request support"} ${icon("arrowRight")}</a></div>
    </div>
  </div>
</section>`;
}

export function offerPage(lang, s, v) {
  const t = T(lang); const fr = lang === "fr";
  const isExp = s.group === "expertise";
  const hubKey = isExp ? "expertises" : "bpo";
  const crumbs = [{ name: t(isExp ? UI.nav.expertises : UI.nav.bpo), href: url(hubKey, lang) }, { name: t(s.name), href: offerUrl(s, lang) }];
  const related = s.related.map(id => offerById[id]).filter(Boolean);
  const body = `
${pageHero(lang, { crumbs, title: t(s.heroTitle), lead: t(s.heroLead), cls: "x-phero--offer",
    actions: `<a class="btn btn--gold" href="${contactUrl(lang, s.id)}">${fr ? "Demander un accompagnement" : "Request support"} ${icon("arrowRight")}</a><a class="h-link h-link--light" href="#offre">${isExp ? (fr ? "Voir les prestations" : "See the services") : (fr ? "Ce que nous faisons" : "What we do")}</a>`,
    aside: `<p class="x-phero__tag">${t(s.tag || s.name)}</p>` })}
${isExp ? poleNav(lang, s.id) : ""}

<section class="section section--white" aria-labelledby="probleme">
  <div class="container x-intro">
    <div>
      <h2 id="probleme" class="x-intro__title">${fr ? "Le problème que nous traitons" : "The problem we address"}</h2>
      <div class="x-forwhom">
        <h3>${fr ? "Pour qui" : "Who it is for"}</h3>
        <ul>${s.forWhom.map(x => `<li>${t(x)}</li>`).join("")}</ul>
      </div>
    </div>
    <div class="x-intro__body">${s.problem.map((p, i) => `<p class="${i ? "" : "x-lead"}">${t(p)}</p>`).join("")}
      <figure class="x-figure x-figure--wide">${photo(s.photo, lang, { sizes: "(max-width: 899px) 100vw, 58vw" })}</figure>
    </div>
  </div>
</section>

${isExp ? servicePicker(lang, s) : offerList(lang, s)}

<section class="section section--navy" aria-labelledby="valeur">
  <div class="container">
    ${head(fr ? "Ce que vous y gagnez" : "What you gain", "", "valeur", "x-head--light")}
    <ul class="x-value">${s.value.map(x => `<li><h3>${t(x.t)}</h3><p>${t(x.d)}</p></li>`).join("")}</ul>
  </div>
</section>

<section class="section section--white" aria-labelledby="livrables">
  <div class="container x-split">
    <div class="x-split__aside">
      ${head(fr ? "Ce que vous recevez" : "What you receive", fr ? "Des livrables concrets, relus avant de vous être remis." : "Concrete deliverables, reviewed before they reach you.", "livrables")}
    </div>
    <dl class="x-deliv">${s.deliverables.map(x => `<div><dt>${t(x.t)}</dt><dd>${t(x.d)}</dd></div>`).join("")}</dl>
  </div>
</section>

<section class="section section--light x-section-tight" aria-label="${fr ? "Votre interlocuteur" : "Your contact"}">
  <div class="container i-person-row">
    <div>
      <h2 class="x-intro__title">${fr ? "Parlons de votre situation" : "Let’s talk about your situation"}</h2>
      <p class="x-lead">${fr ? "Un premier échange permet de comprendre votre besoin et de vous dire, simplement, si nous pouvons vous aider." : "A first conversation lets us understand your need and tell you, plainly, whether we can help."}</p>
    </div>
    ${personCard(lang, s.id)}
  </div>
</section>
${s.frame ? `
<section class="section section--warm" aria-labelledby="cadre">
  <div class="container x-frame">
    <div>
      <h2 id="cadre">${t(s.frame.title)}</h2>
      <p class="x-lead">${t(s.frame.text)}</p>
    </div>
    ${s.frame.we ? `<div class="x-resp">
      <div><h3>${fr ? "Ce que nous prenons en charge" : "What we take on"}</h3><ul class="x-ticks">${s.frame.we.map(x => `<li>${t(x)}</li>`).join("")}</ul></div>
      <div><h3>${fr ? "Ce qui reste de votre ressort" : "What stays with you"}</h3><ul class="x-ticks x-ticks--muted">${s.frame.them.map(x => `<li>${t(x)}</li>`).join("")}</ul></div>
    </div>` : ""}
  </div>
</section>` : ""}

<section class="section section--light" aria-labelledby="questions">
  <div class="container narrow">
    ${head(fr ? "Questions fréquentes" : "Frequently asked questions", "", "questions", "x-head--center")}
    ${faq(lang, s.faq)}
  </div>
</section>

<section class="section section--white x-section-tight" aria-labelledby="related">
  <div class="container">
    ${head(fr ? "Souvent associé à" : "Often combined with", "", "related")}
    <ul class="x-rows">${related.map(r => `<li><a href="${offerUrl(r, lang)}"><strong>${t(r.name)}</strong><span>${t(r.short)}</span></a></li>`).join("")}</ul>
  </div>
</section>
${ctaBand(lang, { id: "offer", service: s.id, ctaLabel: s.cta ? t(s.cta) : undefined })}`;
  return page(lang, {
    key: "x-" + s.id, v, path: offerUrl(s, lang), alt: ROUTES["x-" + s.id], navKey: hubKey, group: s.group,
    title: t(s.seoTitle), description: t(s.seoDesc),
    ld: [breadcrumbLd(lang, crumbs), {
      "@context": "https://schema.org", "@type": "Service", name: t(s.name), description: t(s.seoDesc), serviceType: t(s.name),
      provider: { "@id": abs("/#organization") }, areaServed: [{ "@type": "Country", name: "Tunisia" }, { "@type": "Country", name: "France" }], url: abs(offerUrl(s, lang)),
    }, faqLd(lang, s.faq)],
    body,
  });
}

// =============================================================================
// SECTORS
// =============================================================================
export function sectorsPage(lang, v) {
  const t = T(lang); const fr = lang === "fr";
  const crumbs = [{ name: t(UI.nav.sectors), href: url("sectors", lang) }];
  const body = `
${pageHero(lang, { crumbs, title: fr ? "Votre métier a ses propres enjeux financiers" : "Your business has its own financial issues",
    lead: fr ? "Une PME industrielle ne se pilote pas comme une entreprise de services ou un e-commerçant. Notre méthode part de votre modèle économique pour choisir les bons indicateurs et les bons leviers." : "A manufacturing SME is not steered like a services firm or an online retailer. Our method starts from your business model to pick the right indicators and levers." })}
<section class="section section--white" aria-labelledby="sect-list">
  <div class="container">
    <h2 id="sect-list" class="sr-only">${fr ? "Secteurs" : "Sectors"}</h2>
    <ol class="x-sectorlist">${SECTORS.map((s, n) => `<li id="${s.id}">
      <span class="x-sectorlist__n">${pad(n + 1)}</span>
      <h3>${t(s.t)}</h3>
      <p>${t(s.d)}</p>
      <p class="x-sectorlist__links">${s.s.map(id => `<a href="${offerUrl(offerById[id], lang)}">${t(offerById[id].name)}</a>`).join("")}</p>
    </li>`).join("")}</ol>
  </div>
</section>
<section class="section section--warm x-section-tight" aria-labelledby="sect-note">
  <div class="container x-note">
    <h2 id="sect-note" class="x-note__title">${fr ? "Votre secteur n’est pas dans la liste ?" : "Your sector isn’t listed?"}</h2>
    <p>${fr ? "Ces exemples illustrent des enjeux courants ; ils ne sont pas une limite. Ce qui compte, c’est de comprendre comment votre entreprise gagne de l’argent et où elle en consomme. Parlons-en." : "These examples illustrate common issues; they are not a limit. What matters is understanding how your business makes money and where it consumes it. Let’s talk."}</p>
  </div>
</section>
${ctaBand(lang, { id: "sectors" })}`;
  return page(lang, {
    key: "sectors", v, path: url("sectors", lang), alt: ROUTES.sectors, navKey: "sectors",
    title: fr ? "Secteurs d’activité accompagnés | CDO Consulting" : "Sectors we work with | CDO Consulting",
    description: fr ? "Industrie, commerce, services, transport, e-commerce, BTP, import-export, groupes : les enjeux financiers de chaque secteur et nos expertises utiles." : "Manufacturing, retail, services, transport, e-commerce, construction, import-export, groups: the financial issues of each sector and how we help.",
    ld: [breadcrumbLd(lang, crumbs)],
    body,
  });
}

// =============================================================================
// ABOUT (firm)
// =============================================================================
export function firmPage(lang, v) {
  const t = T(lang); const fr = lang === "fr";
  const crumbs = [{ name: t(UI.nav.firm), href: url("firm", lang) }];
  const vmv = [
    [L("Vision", "Vision"), L("Les dirigeants de PME devraient disposer du même niveau d’analyse financière que les grandes entreprises, à la mesure de leurs moyens.", "SME leaders should have the same level of financial analysis as large companies, scaled to their means.")],
    [L("Mission", "Mission"), L("Rendre vos chiffres fiables et lisibles, éclairer vos décisions, et prendre en charge les fonctions support qui vous détournent de l’essentiel.", "Make your figures reliable and readable, inform your decisions, and take on the support functions that distract you from what matters.")],
    [L("Valeurs", "Values"), L("Rigueur dans l’analyse. Transparence sur ce que nous faisons et ne faisons pas. Confidentialité. Respect des engagements de délai.", "Rigour in analysis. Transparency about what we do and do not do. Confidentiality. Keeping to agreed deadlines.")],
  ];
  const org = [
    [L("Un interlocuteur désigné", "A designated contact"), L("Vous savez toujours à qui vous adresser.", "You always know who to contact.")],
    [L("Production", "Production"), L("Les travaux sont réalisés selon la méthode et le calendrier convenus.", "Work is carried out using the agreed method and timetable.")],
    [L("Relecture", "Review"), L("Un second regard vérifie chaque livrable : exactitude, complétude, cohérence.", "A second pair of eyes checks every deliverable: accuracy, completeness, consistency.")],
    [L("Supervision", "Supervision"), L("Dhia Ouni supervise les missions et valide les travaux qui engagent une analyse ou une recommandation.", "Dhia Ouni supervises engagements and signs off work involving analysis or recommendations.")],
    [L("Votre validation", "Your approval"), L("Rien n’est envoyé à un tiers ni déposé sans votre accord.", "Nothing is sent to a third party or filed without your agreement.")],
  ];
  const E = config.contact;
  const body = `
${pageHero(lang, { crumbs, title: fr ? "Un cabinet de conseil financier, stratégique et organisationnel" : "A financial, strategic and organisational consulting firm",
    lead: fr ? "CDO Consulting accompagne les dirigeants, les PME, les ETI, les groupes et les investisseurs, en France et à l’international." : "CDO Consulting supports business leaders, SMEs, mid-sized companies, groups and investors, in France and internationally." })}
<section class="section section--white" aria-labelledby="presentation">
  <div class="container x-intro">
    <h2 id="presentation" class="x-intro__title">${fr ? "Le cabinet" : "The firm"}</h2>
    <div class="x-intro__body">
      <p class="x-lead">${fr ? "Notre métier principal est l’analyse et le conseil financier : piloter la performance, diagnostiquer, modéliser, financer. Nous y ajoutons une capacité opérationnelle, l’externalisation des fonctions support, parce que la qualité d’une décision dépend aussi de la qualité des processus qui produisent les chiffres." : "Our core business is financial analysis and advice: steering performance, diagnosing, modelling, financing. We add an operational capability, support-function outsourcing, because the quality of a decision also depends on the quality of the processes that produce the figures."}</p>
      <p>${fr ? "Le cabinet est basé à La Nouvelle Soukra, près de Tunis. Nous travaillons à distance pour des entreprises établies en France, aux horaires français et en français. Nous n’avons pas de bureau en France et nous ne recevons pas de public : tous nos rendez-vous se tiennent en ligne, sur Google Meet, Microsoft Teams ou WhatsApp." : "The firm is based in La Nouvelle Soukra, near Tunis. We work remotely for companies established in France, on French hours and in French. We have no office in France and do not receive visitors: all our meetings are held online, on Google Meet, Microsoft Teams or WhatsApp."}</p>
    </div>
  </div>
</section>

<section class="section section--light" aria-labelledby="vmv">
  <div class="container">
    <h2 id="vmv" class="sr-only">${fr ? "Vision, mission et valeurs" : "Vision, mission and values"}</h2>
    <dl class="x-vmv">${vmv.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl>
  </div>
</section>

<section class="section section--white" aria-labelledby="direction">
  <div class="container x-person">
    <div class="x-person__card">
      <div class="profile__mono" aria-hidden="true">DO</div>
      <p class="x-person__name">Dhia Ouni</p>
      <p class="x-person__role">${fr ? "Expert financier · Gérant" : "Financial expert · Managing director"}<br>${fr ? "Certifié RGPD" : "GDPR certified"}</p>
      <a class="btn btn--outline btn--block" href="${contactUrl(lang)}">${fr ? "Écrire à Dhia Ouni" : "Write to Dhia Ouni"}</a>
    </div>
    <div>
      <h2 id="direction">${fr ? "La direction du cabinet" : "Leadership"}</h2>
      <p class="x-lead">${fr ? "Dhia Ouni, expert financier, dirige CDO Consulting. Son approche est celle d’un financier : partir des données, structurer le raisonnement, mesurer les risques, et ramener chaque analyse à une décision concrète." : "Dhia Ouni, a financial expert, leads CDO Consulting. Dhia Ouni’s approach is that of a finance professional: start from the data, structure the reasoning, measure the risks, and bring every analysis back to a concrete decision."}</p>
      <p>${fr ? "Dhia Ouni est également certifié en protection des données personnelles (RGPD) : une compétence utile dès qu’une mission touche à des données de salariés, de clients ou de fournisseurs." : "Dhia Ouni also holds a GDPR (personal data protection) certification, a useful skill whenever an engagement involves employee, customer or supplier data."}</p>
      <p>${fr ? "Dhia Ouni étudie personnellement chaque nouvelle demande, définit le périmètre des missions avec les clients et supervise les travaux qui engagent une analyse ou une recommandation." : "Dhia Ouni personally reviews every new request, defines the scope of engagements with clients and supervises work that involves analysis or recommendations."}</p>
    </div>
  </div>
</section>

<section class="section section--warm" id="organisation" aria-labelledby="org-h">
  <div class="container">
    ${head(fr ? "Comment une mission est organisée" : "How an engagement is organised", fr ? "La même organisation, que la mission soit ponctuelle ou durable." : "The same organisation, whether the engagement is one-off or ongoing.", "org-h")}
    <ol class="x-method">${org.map(([a, b], n) => `<li><span class="x-method__n">${pad(n + 1)}</span><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join("")}</ol>
  </div>
</section>

<section class="section section--white" aria-labelledby="approche">
  <div class="container">
    ${head(fr ? "Notre approche" : "Our approach", fr ? "Comprendre avant de proposer, mesurer après avoir agi." : "Understand before proposing, measure after acting.", "approche")}
    ${methodSteps(lang)}
  </div>
</section>

<section class="section section--light x-section-tight" aria-labelledby="identite">
  <div class="container x-legalid">
    <h2 id="identite">${fr ? "Identité" : "Company details"}</h2>
    <dl>
      <div><dt>${fr ? "Dénomination" : "Registered name"}</dt><dd>Dhia Ouni de Consulting</dd></div>
      <div><dt>${fr ? "Nom commercial" : "Trading name"}</dt><dd>CDO Consulting</dd></div>
      <div><dt>${fr ? "Forme juridique" : "Legal form"}</dt><dd>${fr ? "SUARL de droit tunisien" : "SUARL (Tunisian single-member limited liability company)"}</dd></div>
      <div><dt>${fr ? "Capital" : "Share capital"}</dt><dd>1 000 TND</dd></div>
      <div><dt>${fr ? "Siège" : "Registered office"}</dt><dd>${E.address.locality}, ${E.address.region}, ${fr ? E.address.country : E.address.countryEn}</dd></div>
    </dl>
    ${arrow(url("legal", lang), fr ? "Mentions légales" : "Legal notice")}
  </div>
</section>
${ctaBand(lang, { id: "firm" })}`;
  return page(lang, {
    key: "firm", v, path: url("firm", lang), alt: ROUTES.firm, navKey: "firm",
    title: fr ? "Cabinet CDO Consulting : conseil financier, Tunis" : "About CDO Consulting, financial consulting in Tunis",
    description: fr ? "CDO Consulting, cabinet de conseil financier, stratégique et organisationnel dirigé par Dhia Ouni : vision, mission, valeurs et méthode." : "CDO Consulting, a financial, strategic and organisational consulting firm led by Dhia Ouni: vision, mission, values and method.",
    ld: [breadcrumbLd(lang, crumbs), orgLd(lang)],
    body,
  });
}

// =============================================================================
// QUALITY & CONFIDENTIALITY
// =============================================================================
export function qualityPage(lang, v) {
  const t = T(lang); const fr = lang === "fr";
  const crumbs = [{ name: t(UI.nav.quality), href: url("quality", lang) }];
  const circuit = [
    [L("Production", "Production"), L("La personne affectée à votre mission réalise les travaux selon la méthode convenue.", "The person assigned to your engagement does the work using the agreed method.")],
    [L("Relecture", "Review"), L("Un second regard contrôle chaque livrable : complétude, exactitude, cohérence.", "A second pair of eyes checks every deliverable: completeness, accuracy, consistency.")],
    [L("Supervision", "Supervision"), L("Dhia Ouni valide les travaux qui engagent une analyse ou une recommandation.", "Dhia Ouni signs off work involving analysis or recommendations.")],
    [L("Votre validation", "Your approval"), L("Vous validez avant tout envoi à un tiers ou tout dépôt.", "You approve before anything is sent to a third party or filed.")],
  ];
  const conf = [
    [L("Accès contrôlés", "Controlled access"), L("Seules les personnes affectées à votre mission accèdent à vos informations. Les accès à vos outils sont nominatifs, limités au périmètre convenu et retirés en fin de mission.", "Only the people assigned to your engagement access your information. Access to your tools is named, limited to the agreed scope and removed at the end.")],
    [L("Échanges maîtrisés", "Controlled exchanges"), L("Les documents transitent par les canaux convenus avec vous. Nous évitons de faire circuler des pièces sensibles par des canaux inadaptés.", "Documents travel through the channels agreed with you. We avoid moving sensitive documents through unsuitable channels.")],
    [L("Traçabilité", "Traceability"), L("Les contrôles réalisés, les anomalies relevées et leur traitement sont documentés.", "Checks performed, anomalies found and how they were handled are documented.")],
    [L("Engagement de confidentialité", "Confidentiality commitment"), L("La confidentialité de vos informations est prévue dans la lettre de mission et s’applique à toute l’équipe.", "Confidentiality of your information is set out in the engagement letter and applies to the whole team.")],
    [L("Données personnelles", "Personal data"), L("Lorsque nous traitons des données personnelles pour votre compte (RH notamment), un accord de sous-traitance conforme à l’article 28 du RGPD encadre nos obligations.", "When we process personal data on your behalf (HR in particular), a data processing agreement under Article 28 GDPR sets out our obligations.")],
    [L("Minimisation", "Minimisation"), L("Nous ne demandons que les informations utiles à la mission.", "We only ask for the information the engagement needs.")],
  ];
  const raci = [
    [L("Réalisation des travaux convenus", "Carrying out the agreed work"), "x", ""],
    [L("Tenue des comptes, comptes annuels et déclarations", "Keeping the books, annual accounts and tax returns"), "", "x"],
    [L("Relecture de chaque livrable", "Reviewing every deliverable"), "x", ""],
    [L("Supervision des analyses et recommandations", "Supervising analysis and recommendations"), "x", ""],
    [L("Transmission des informations", "Providing information"), "", "x"],
    [L("Décisions, validations et signatures", "Decisions, approvals and signatures"), "", "x"],
  ];
  const body = `
${pageHero(lang, { crumbs, title: fr ? "Rien ne part sans avoir été relu" : "Nothing goes out without being checked",
    lead: fr ? "La qualité d’un travail financier tient à sa vérification. Voici comment nous contrôlons ce que nous produisons et comment nous protégeons vos informations." : "The quality of financial work depends on how it is checked. Here is how we control what we produce and protect your information." })}
<section class="section section--white" aria-labelledby="circuit">
  <div class="container">
    ${head(fr ? "Le circuit de contrôle" : "The control circuit", fr ? "Le même pour toutes nos missions." : "The same for all our engagements.", "circuit")}
    <ol class="x-method x-method--4">${circuit.map(([a, b], n) => `<li><span class="x-method__n">${pad(n + 1)}</span><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join("")}</ol>
  </div>
</section>
<section class="section section--light" aria-labelledby="raci">
  <div class="container x-split">
    <div class="x-split__aside">${head(fr ? "Des responsabilités sans zone grise" : "Responsibilities with no grey areas", fr ? "Chaque étape a un responsable identifié." : "Every step has an identified owner.", "raci")}</div>
    <div class="table-wrap">
      <table class="raci">
        <caption class="sr-only">${fr ? "Matrice des responsabilités" : "Responsibility matrix"}</caption>
        <thead><tr><th scope="col">${fr ? "Étape" : "Step"}</th><th scope="col">CDO Consulting</th><th scope="col">${fr ? "Vous" : "You"}</th></tr></thead>
        <tbody>${raci.map(([l, ...c]) => `<tr><th scope="row">${t(l)}</th>${c.map(x => `<td>${x ? `<span class="raci__dot" aria-hidden="true">${icon("check")}</span><span class="sr-only">${fr ? "Responsable" : "Responsible"}</span>` : ""}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>
  </div>
</section>
<section class="section section--white" aria-labelledby="confid">
  <div class="container">
    ${head(fr ? "Confidentialité" : "Confidentiality", "", "confid")}
    <dl class="x-pillars x-pillars--3">${conf.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl>
  </div>
</section>
<section class="section section--warm" aria-labelledby="gdpr">
  <div class="container x-intro">
    <h2 id="gdpr" class="x-intro__title">${fr ? "Données personnelles et transferts" : "Personal data and transfers"}</h2>
    <div class="x-intro__body">
      <p class="x-lead">${fr ? "Notre équipe est basée en Tunisie : si vous nous écrivez depuis la France ou un autre pays de l’Union européenne, vos données sont reçues et traitées depuis la Tunisie, hors de l’Union européenne." : "Our team is based in Tunisia: if you write to us from France or another EU country, your data is received and processed from Tunisia, outside the European Union."}</p>
      <p>${fr ? "Dhia Ouni, expert financier et gérant du cabinet, est certifié en protection des données personnelles (RGPD). Cette compétence guide notre organisation, nos procédures internes et les clauses contractuelles convenues avec chaque client." : "Dhia Ouni, financial expert and managing director of the firm, holds a GDPR (personal data protection) certification. This expertise shapes our organisation, our internal procedures and the contractual clauses agreed with each client."}</p>
      <p>${fr ? "Notre politique de confidentialité décrit ce traitement, nos prestataires techniques et vos droits. Pour les missions impliquant des données personnelles, les garanties applicables sont prévues au contrat ; vous pouvez nous interroger à tout moment sur ces garanties." : "Our privacy policy describes this processing, our technical providers and your rights. For engagements involving personal data, the applicable safeguards are set out in the contract; you can ask us about them at any time."}</p>
      ${arrow(url("privacy", lang), fr ? "Politique de confidentialité" : "Privacy policy")}
    </div>
  </div>
</section>
${ctaBand(lang, { id: "quality" })}`;
  return page(lang, {
    key: "quality", v, path: url("quality", lang), alt: ROUTES.quality, navKey: "quality",
    title: fr ? "Qualité, contrôle et confidentialité | CDO Consulting" : "Quality, control and confidentiality | CDO Consulting",
    description: fr ? "Circuit de contrôle, responsabilités écrites, accès limités, traçabilité, accord de sous-traitance RGPD : notre approche de la qualité et de la confidentialité." : "Control circuit, written responsibilities, limited access, traceability, GDPR processing agreement: how CDO Consulting ensures quality and confidentiality.",
    ld: [breadcrumbLd(lang, crumbs)],
    body,
  });
}

// =============================================================================
// RESOURCES
// =============================================================================
export const publishedArticles = () => ARTICLES.filter(a => a.status === "published");
export const articlePath = (a, lang) => `${url("resources", lang)}${a.slug[lang]}/`;

export function resourcesPage(lang, v) {
  const t = T(lang); const fr = lang === "fr";
  const crumbs = [{ name: t(UI.nav.resources), href: url("resources", lang) }];
  const arts = publishedArticles();
  const body = `
${pageHero(lang, { crumbs, title: fr ? "Ressources" : "Resources",
    lead: fr ? "Des repères clairs sur la finance d’entreprise, le pilotage et l’externalisation, écrits pour les dirigeants et les directions financières." : "Clear guidance on corporate finance, steering and outsourcing, written for business leaders and finance teams." })}
<section class="section section--white" aria-labelledby="themes">
  <div class="container x-split">
    <div class="x-split__aside">
      ${head(fr ? "Nos thèmes" : "Our topics", "", "themes")}
      <p>${arts.length ? (fr ? "Retrouvez nos publications par thème." : "Browse our publications by topic.") : (fr ? "Nos premières publications sont en préparation. Elles porteront sur ces thèmes." : "Our first publications are being prepared. They will cover these topics.")}</p>
    </div>
    <ul class="x-topics">${TOPICS.map(x => `<li>${t(x.t)}</li>`).join("")}</ul>
  </div>
</section>
${arts.length ? `<section class="section section--light" aria-labelledby="articles"><div class="container">${head(fr ? "Publications" : "Publications", "", "articles")}
  <ul class="x-rows">${arts.map(a => `<li><a href="${articlePath(a, lang)}"><strong>${t(a.title)}</strong><span>${t(a.desc)}</span></a></li>`).join("")}</ul></div></section>` : ""}
<section class="section section--light" aria-labelledby="glossaire">
  <div class="container">
    ${head(fr ? "Petit glossaire de la finance d’entreprise" : "A short corporate finance glossary", fr ? "Les notions que nous utilisons le plus souvent avec nos clients, expliquées simplement." : "The terms we use most often with clients, explained simply.", "glossaire")}
    <dl class="x-glossary">${GLOSSARY.map(([k, d]) => `<div><dt>${t(k)}</dt><dd>${t(d)}</dd></div>`).join("")}</dl>
  </div>
</section>
${ctaBand(lang, { id: "resources", title: fr ? "Une question sur vos chiffres ?" : "A question about your figures?" })}`;
  return page(lang, {
    key: "resources", v, path: url("resources", lang), alt: ROUTES.resources, navKey: "resources",
    title: fr ? "Ressources et glossaire financier | CDO Consulting" : "Resources and finance glossary | CDO Consulting",
    description: fr ? "Repères en finance d’entreprise : BFR, SIG, EBE, trésorerie, business plan, contrôle interne, Power BI. Glossaire et publications de CDO Consulting." : "Corporate finance essentials: working capital, margins, cash, business plans, internal control, Power BI. Glossary and publications by CDO Consulting.",
    ld: [breadcrumbLd(lang, crumbs), { "@context": "https://schema.org", "@type": "DefinedTermSet", name: fr ? "Glossaire de la finance d’entreprise" : "Corporate finance glossary", hasDefinedTerm: GLOSSARY.map(([k, d]) => ({ "@type": "DefinedTerm", name: t(k), description: t(d) })) }],
    body,
  });
}

export function articlePage(lang, a, v) {
  const t = T(lang); const fr = lang === "fr";
  const crumbs = [{ name: t(UI.nav.resources), href: url("resources", lang) }, { name: t(a.title), href: articlePath(a, lang) }];
  const body = `
${pageHero(lang, { crumbs, title: t(a.title), lead: t(a.desc) })}
<article class="section section--white"><div class="container narrow prose">
  <p class="article-meta">${fr ? "Par" : "By"} <a href="${url("firm", lang)}">Dhia Ouni</a>, ${fr ? "expert financier" : "financial expert"} · <time datetime="${a.date}">${new Date(a.date + "T12:00:00Z").toLocaleDateString(fr ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" })}</time></p>
  ${t(a.body)}</div></article>
${ctaBand(lang, { id: "article" })}`;
  return page(lang, { key: "article", v, path: articlePath(a, lang), alt: { fr: articlePath(a, "fr"), en: articlePath(a, "en") }, navKey: "resources", title: `${t(a.seoTitle || a.title)} | CDO Consulting`, description: t(a.desc),
    ld: [breadcrumbLd(lang, crumbs), { "@context": "https://schema.org", "@type": "Article", headline: t(a.title), description: t(a.desc), datePublished: a.date, dateModified: a.updated || a.date, inLanguage: lang, mainEntityOfPage: abs(articlePath(a, lang)), image: abs(`/assets/img/og-${lang}.png`), author: PERSON, publisher: { "@id": abs("/#organization") } }], body });
}

// =============================================================================
// CONTACT
// =============================================================================
function contactForm(lang) {
  const fr = lang === "fr";
  const err = n => `<p class="field__error" id="cf-${n}-err" data-error-for="${n}"></p>`;
  const opt = (list, ph) => `<option value="">${ph}</option>` + list.map(o => `<option value="${o.v}">${esc(o[lang])}</option>`).join("");
  const input = (name, label, { type = "text", req = false, auto = "", max = 120, help = "", ph = "" } = {}) => `<div class="field" data-field="${name}"><label for="cf-${name}">${label}${req ? "" : ` <span class="field__opt">${fr ? "(facultatif)" : "(optional)"}</span>`}</label>
      <input id="cf-${name}" name="${name}" type="${type}"${auto ? ` autocomplete="${auto}"` : ""} maxlength="${max}"${req ? " required" : ""}${ph ? ` placeholder="${ph}"` : ""} aria-describedby="${help ? `cf-${name}-help ` : ""}cf-${name}-err">${help ? `<p class="field__help" id="cf-${name}-help">${help}</p>` : ""}${err(name)}</div>`;
  const choice = (name, x) => `<label class="choice"><input type="checkbox" name="${name}" value="${x.v}"><span class="choice__mark">${icon("check")}</span><span>${esc(x[lang])}</span></label>`;
  const areas = SERVICES.filter(x => CATALOG[x.v]);
  const others = SERVICES.filter(x => !CATALOG[x.v]);
  const area = x => choice("services", x);
  const select = (name, label, list, ph, req = false, help = "") => `<div class="field" data-field="${name}"><label for="cf-${name}">${label}${req ? "" : ` <span class="field__opt">${fr ? "(facultatif)" : "(optional)"}</span>`}</label>
          <select id="cf-${name}" name="${name}"${req ? " required" : ""} aria-describedby="${help ? `cf-${name}-help ` : ""}cf-${name}-err">${opt(list, ph)}</select>${help ? `<p class="field__help" id="cf-${name}-help">${help}</p>` : ""}${err(name)}</div>`;
  return `<form class="cf-form" id="contact-form" data-endpoint="/api/contact" novalidate hidden>
      <div class="cf-grid">
        ${input("fullName", fr ? "Nom et prénom" : "Full name", { req: true, auto: "name" })}
        ${input("company", fr ? "Entreprise" : "Company", { req: true, auto: "organization", max: 160 })}
        ${input("email", fr ? "Adresse email professionnelle" : "Business email address", { type: "email", req: true, auto: "email", max: 160, ph: fr ? "prenom.nom@entreprise.fr" : "firstname.lastname@company.com" })}
        ${input("phone", fr ? "Téléphone" : "Phone", { type: "tel", auto: "tel", max: 40 })}
        ${input("role", fr ? "Fonction" : "Job title", { auto: "organization-title", ph: fr ? "Ex. : Directeur général, DAF" : "E.g. CEO, CFO" })}
        ${select("companyType", fr ? "Type d’entreprise" : "Company type", COMPANY_TYPES, fr ? "Choisir…" : "Choose…")}
        ${select("companySize", fr ? "Taille de l’entreprise" : "Company size", SIZES, fr ? "Choisir…" : "Choose…", true)}
        ${select("urgency", fr ? "Niveau d’urgence" : "Urgency", URGENCIES, fr ? "Non précisé" : "Not specified")}
        <fieldset class="field field--full" data-field="services"><legend>${fr ? "Domaine d’intervention" : "Area of work"}</legend>
          <p class="field__help" id="cf-services-help">${fr ? "Cochez un ou plusieurs domaines. Précisez votre besoin dans la description." : "Tick one or more areas. Describe your need below."}</p>
          <div class="choices cf-services" aria-describedby="cf-services-help cf-services-err">
            <p class="cf-group">${fr ? "Conseil" : "Consulting"}</p>
            ${areas.map(area).join("")}
            <p class="cf-group">${fr ? "Externalisation et autres demandes" : "Outsourcing and other requests"}</p>
            ${others.map(x => choice("services", x)).join("")}
          </div>${err("services")}</fieldset>
        <div class="field field--full" data-field="description"><label for="cf-description">${fr ? "Description du besoin" : "Description of your need"}</label>
          <textarea id="cf-description" name="description" maxlength="3000" required aria-describedby="cf-description-help cf-description-err" placeholder="${fr ? "Ex. : PME industrielle de 40 salariés, nous voulons un tableau de bord mensuel et un prévisionnel de trésorerie." : "E.g. a 40-employee manufacturing SME; we want a monthly dashboard and a cash forecast."}"></textarea>
          <p class="field__help" id="cf-description-help">${fr ? "20 caractères minimum. N’indiquez pas de données sensibles (santé, numéros de sécurité sociale, coordonnées bancaires)." : "At least 20 characters. Please do not include sensitive data (health, social security numbers, bank details)."}</p>${err("description")}</div>
        ${select("budget", fr ? "Budget indicatif" : "Indicative budget", BUDGETS, fr ? "Non précisé" : "Not specified", false, fr ? "Pour la mission ou par an, selon votre besoin." : "For the engagement or per year, as relevant.")}
        <div class="field field--full consent-box" data-field="consentPrivacy"><label class="choice"><input type="checkbox" name="consentPrivacy" aria-describedby="cf-consentPrivacy-err"><span class="choice__mark">${icon("check")}</span><span>${fr ? "J’accepte que CDO Consulting utilise ces informations pour répondre à ma demande." : "I agree that CDO Consulting may use this information to answer my request."}</span></label>
          <p>${fr ? `Ces informations servent uniquement à traiter votre demande. Voir notre <a href="${url("privacy", lang)}">politique de confidentialité</a>.` : `This information is only used to handle your request. See our <a href="${url("privacy", lang)}">privacy policy</a>.`}</p>${err("consentPrivacy")}</div>
      </div>
      <div class="qc-hp" aria-hidden="true"><label for="cf-website">Website</label><input id="cf-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
      <div class="cf-actions"><button type="submit" class="btn btn--primary btn--lg" data-submit>${fr ? "Envoyer ma demande" : "Send my request"} ${icon("arrowRight")}</button></div>
      <div class="cf-status" role="status" aria-live="polite" tabindex="-1"></div>
    </form>`;
}

export function contactPage(lang, v) {
  const t = T(lang); const fr = lang === "fr";
  const crumbs = [{ name: t(UI.nav.contact), href: url("contact", lang) }];
  const c = config.contact;
  const next = [
    [L("Lecture de votre demande", "Your request is read"), L("par Dhia Ouni, personnellement.", "by Dhia Ouni, personally.")],
    [L("Premier échange", "First conversation"), L("pour comprendre votre situation et vos attentes.", "to understand your situation and expectations.")],
    [L("Proposition", "Proposal"), L("un périmètre, des livrables, un calendrier et des honoraires écrits.", "a written scope, deliverables, timetable and fees.")],
  ];
  const body = `
${pageHero(lang, { crumbs, title: fr ? "Présentez-nous votre besoin" : "Tell us what you need",
    lead: fr ? "Quelques lignes suffisent pour commencer. Nous revenons vers vous pour un premier échange, sans engagement." : "A few lines are enough to start. We will get back to you for a first conversation, with no commitment." })}
<section class="section section--light" id="formulaire" aria-labelledby="cf-title">
  <div class="container cf-layout">
    <aside class="cf-aside">
      <h2 id="cf-title" class="h3">${fr ? "Comment se passe la suite" : "What happens next"}</h2>
      <ol class="cf-next">${next.map(([a, b], n) => `<li><span>${n + 1}</span><p><strong>${t(a)}</strong> ${t(b)}</p></li>`).join("")}</ol>
      <div class="cf-direct">
        <p class="cf-direct__title">${fr ? "Vous préférez nous joindre directement ?" : "Prefer to reach us directly?"}</p>
        <ul>
          <li>${icon("mail")}<a href="mailto:${c.email}" data-track="email_click">${c.email}</a></li>
          <li>${icon("phone")}<a href="tel:${c.phoneE164}">${c.phoneDisplay}</a></li>
          <li>${icon("whatsapp")}<a href="${waLink(fr ? "Bonjour, je souhaite échanger avec CDO Consulting." : "Hello, I would like to talk to CDO Consulting.")}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">WhatsApp</a></li>
          <li>${icon("pin")}<span>${c.address.locality}, ${c.address.region}, ${fr ? c.address.country : c.address.countryEn}</span></li>
        </ul>
        <p class="cf-direct__note">${fr ? "Horaires de bureau français, du lundi au vendredi." : "French office hours, Monday to Friday."}</p>
      </div>
    </aside>
    <div class="cf-card">
      <noscript><p class="qc-noscript">${fr ? `Ce formulaire nécessite JavaScript. Écrivez-nous directement à <a href="mailto:${c.email}">${c.email}</a>.` : `This form requires JavaScript. Email us directly at <a href="mailto:${c.email}">${c.email}</a>.`}</p></noscript>
      ${contactForm(lang)}
    </div>
  </div>
</section>`;
  return page(lang, {
    key: "contact", v, path: url("contact", lang), alt: ROUTES.contact, navKey: "contact", bodyClass: "is-contact", contactForm: true,
    title: fr ? "Contact : présentez votre besoin | CDO Consulting" : "Contact: tell us what you need | CDO Consulting",
    description: fr ? "Présentez votre besoin en conseil financier ou en externalisation : formulaire, email, téléphone ou WhatsApp. Réponse personnelle de Dhia Ouni." : "Tell us about your financial consulting or outsourcing need: form, email, phone or WhatsApp. A personal reply from Dhia Ouni.",
    ld: [breadcrumbLd(lang, crumbs), { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact", url: abs(url("contact", lang)), about: { "@id": abs("/#organization") } }],
    body,
  });
}

export { OFFER };
