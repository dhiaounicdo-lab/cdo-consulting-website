// ---------------------------------------------------------------------------
// Page templates: home, expertise and outsourcing hubs, offer pages, sectors, about,
// quality, resources, contact. Legal pages live in legal.mjs.
// Visual language: editorial (typography, rules, numbers, photography), few boxes, no icon tiles.
// ---------------------------------------------------------------------------
import { config } from "../config.mjs";
import { icon } from "./icons.mjs";
import { L } from "../content/i18n.mjs";
import { OFFER, SERVICE_GROUPS, offerById, NOTE_REGULATED } from "../content/offer.mjs";
import { METHOD, WHY, WHEN, CLIENTS, MODES, SECTORS, ARTICLES, GLOSSARY, HOME_FAQ } from "../content/site.mjs";
import { PHOTOS } from "../content/photos.mjs";
import { SERVICES, SIZES, BUDGETS, COMPANY_TYPES, URGENCIES } from "../../shared/contact-schema.js";
import { url, abs, T, esc, page, ctaBand, breadcrumbs, breadcrumbLd, waLink, UI, ROUTES, offerUrl, contactUrl } from "./layout.mjs";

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
    <h1 id="hero-title"><span class="i-tag i-tag--light">${fr ? "Externalisation et conseil financier · Tunis" : "Outsourcing & financial consulting · Tunis"}</span> ${fr ? "Votre gestion au quotidien,<br><em>sans recruter.</em>" : "Your day-to-day management,<br><em>without hiring.</em>"}</h1>
    <p class="i-hero__lead">${fr ? "Basée à Tunis, en Tunisie, notre équipe épaule les PME, les ETI et les groupes, ici et en France : finance, RH, achats, suivi des fournisseurs et des clients, pilotage. Vous gardez les décisions." : "Based in Tunis, Tunisia, our team backs up SMEs, mid-sized companies and groups, here and in France: finance, HR, purchasing, supplier and customer follow-up, and steering. You keep the decisions."}</p>
    <div class="i-hero__actions">
      <a class="btn btn--gold btn--lg" href="${contactUrl(lang)}">${fr ? "Présenter mon besoin" : "Tell us what you need"} ${icon("arrowRight")}</a>
      <a class="h-link h-link--light" href="#services">${fr ? "Voir nos services" : "See our services"}</a>
    </div>
  </div>
</section>

<section class="section section--light" id="services" aria-labelledby="home-services">
  <div class="container">
    ${head(fr ? "Toute la gestion de votre entreprise, avec une seule équipe" : "Your whole business administration, with one team", "", "home-services")}
    <div class="s-group">
      <div class="s-group__head"><h3>${t(SERVICE_GROUPS[0].t)}</h3><p>${t(SERVICE_GROUPS[0].d)}</p></div>
      <ul class="i-cards i-cards--4">${SERVICE_GROUPS[0].list.map(s => `<li class="i-card">
      <a href="${offerUrl(s, lang)}">
        <figure class="i-card__media">${photo(s.photo, lang, { sizes: "(max-width: 699px) 100vw, (max-width: 1099px) 50vw, 25vw", decorative: true })}</figure>
        <div class="i-card__body">
          <h4>${t(s.name)}</h4>
          <p>${t(s.short)}</p>
        </div>
      </a></li>`).join("")}</ul>
    </div>
    <div class="s-group">
      <div class="s-group__head"><h3>${t(SERVICE_GROUPS[1].t)}</h3><p>${t(SERVICE_GROUPS[1].d)}</p></div>
      <ul class="x-rows">${SERVICE_GROUPS[1].list.map(s => `<li><a href="${offerUrl(s, lang)}"><strong>${t(s.name)}</strong><span>${t(WHEN[s.id])}</span></a></li>`).join("")}</ul>
    </div>
  </div>
</section>

<section class="section section--white" aria-labelledby="home-method">
  <div class="container">
    ${head(fr ? "Comment ça se passe" : "How it works", fr ? "Les mêmes étapes, que vous nous confiiez une tâche ou une étude." : "The same steps, whether you hand us a task or a study.", "home-method")}
    ${methodSteps(lang)}
  </div>
</section>

<section class="i-founder" aria-labelledby="home-founder">
  <div class="container narrow">
    <h2 id="home-founder" class="sr-only">${fr ? "Le mot de Dhia Ouni" : "A word from Dhia Ouni"}</h2>
    <blockquote class="i-founder__quote"><p>${fr ? "« Derrière chaque chiffre, il y a une décision à prendre. Notre travail consiste à rendre vos chiffres fiables, lisibles et utiles, puis à vous aider à agir. Écrivez-nous : j’étudie personnellement chaque demande. »" : "“Behind every figure, there is a decision to make. Our job is to make your figures reliable, readable and useful, then to help you act. Write to us: I personally review every request.”"}</p></blockquote>
    <p class="i-founder__sign"><strong>Dhia Ouni</strong>, ${fr ? "expert financier et gérant" : "financial expert and managing director"}. ${arrow(url("firm", lang), fr ? "Découvrir le cabinet" : "About the firm")}</p>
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
      <p>${fr ? "Notre équipe est basée à Tunis, en Tunisie (La Nouvelle Soukra). Elle travaille aux horaires français, en français, par les canaux que vous choisissez, avec des accès limités à votre mission et un calendrier fixé au démarrage. Tous nos rendez-vous se tiennent en ligne, sur Google Meet, Microsoft Teams ou WhatsApp." : "Our team is based in Tunis, Tunisia (La Nouvelle Soukra). It works French hours, in French, through the channels you choose, with access limited to your engagement and a timetable set at the start. All our meetings are held online, on Google Meet, Microsoft Teams or WhatsApp."}</p>
    </div>
  </div>
</section>

<section class="section section--white" aria-labelledby="home-faq">
  <div class="container narrow">
    ${head(fr ? "Les questions qu’on nous pose souvent" : "Questions we are often asked", "", "home-faq", "x-head--center")}
    ${faq(lang, HOME_FAQ)}
  </div>
</section>
${contactTiles(lang)}`;
  return page(lang, {
    key: "home", v, path: url("home", lang), alt: ROUTES.home, navKey: "home", bodyClass: "is-home",
    title: fr ? "Externalisation de la gestion des PME | CDO Consulting" : "Outsourced business admin for SMEs | CDO Consulting",
    description: fr ? "Finance, RH, achats, suivi des fournisseurs et des clients, DAF à temps partagé : une équipe externalisée à Tunis, pour PME en Tunisie et en France." : "Finance, HR, purchasing, supplier and customer follow-up, part-time CFO: one outsourced team in Tunis, for SMEs in Tunisia and France.",
    ld: [orgLd(lang), { "@context": "https://schema.org", "@type": "WebSite", name: "CDO Consulting", url: abs(url("home", lang)), inLanguage: lang }, faqLd(lang, HOME_FAQ)],
    body,
  });
}

// =============================================================================
// SERVICES PAGE: the eight services, in two groups
// =============================================================================
export function expertisesPage(lang, v) {
  const t = T(lang); const fr = lang === "fr";
  const crumbs = [{ name: t(UI.nav.expertises), href: url("expertises", lang) }];
  const all = SERVICE_GROUPS.flatMap(g => g.list);
  const body = `
${pageHero(lang, { crumbs, title: fr ? "Nos services" : "Our services",
    lead: fr ? "Il y a ce que nous faisons pour vous, et ce que nous préparons pour vous aider à décider. Vous prenez un seul service ou plusieurs, comme cela vous arrange." : "Some things we do for you, others we prepare to help you decide. Take one service or several, whatever suits you." })}
${SERVICE_GROUPS.map((g, n) => `<section class="section ${n ? "section--light" : "section--white"}" aria-labelledby="g-${g.id}">
  <div class="container">
    ${head(t(g.t), t(g.d), `g-${g.id}`)}
    <ul class="s-list">${g.list.map(s => `<li><h3><a href="${offerUrl(s, lang)}">${t(s.name)}</a></h3>
      <ul class="x-ticks">${s.offer.map(o => `<li>${t(o.t)}</li>`).join("")}</ul>
      ${arrow(offerUrl(s, lang), fr ? "Voir le détail" : "See the details")}</li>`).join("")}</ul>
  </div>
</section>`).join("\n")}
<section class="section section--white" aria-labelledby="modes">
  <div class="container x-split">
    <div class="x-split__aside">
      ${head(fr ? "À votre rythme" : "At your pace", fr ? "Vous choisissez la formule, et elle peut changer en cours de route." : "You choose the arrangement, and it can change along the way.", "modes")}
      ${arrow(url("bpo", lang), fr ? "L’externalisation, comment ça marche" : "How outsourcing works")}
    </div>
    <dl class="x-deliv">${MODES.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl>
  </div>
</section>
${regulatedNote(lang)}
${ctaBand(lang, { id: "expertises" })}`;
  return page(lang, {
    key: "expertises", v, path: url("expertises", lang), alt: ROUTES.expertises, navKey: "expertises",
    title: fr ? "Nos services : gestion externalisée et conseil | CDO" : "Services: outsourced admin and advice | CDO Consulting",
    description: fr ? "Finance, RH et paie, achats, clients, DAF à temps partagé, business plan, diagnostic et tableaux de bord : les huit services de CDO Consulting." : "Finance, HR and payroll, purchasing, customers, part-time CFO, business plans, diagnostics and dashboards: the eight services of CDO Consulting.",
    ld: [breadcrumbLd(lang, crumbs), { "@context": "https://schema.org", "@type": "ItemList", itemListElement: all.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: t(s.name), url: abs(offerUrl(s, lang)) })) }],
    body,
  });
}

export function bpoPage(lang, v) {
  const t = T(lang); const fr = lang === "fr";
  const crumbs = [{ name: t(UI.nav.expertises), href: url("expertises", lang) }, { name: fr ? "Externalisation" : "Outsourcing", href: url("bpo", lang) }];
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
  const body = `
${pageHero(lang, { crumbs, title: fr ? "Externalisation des fonctions support" : "Support-function outsourcing",
    lead: fr ? "Vous nous confiez une tâche, nous la faisons, vous gardez la main. Voici comment, étape par étape." : "You hand us a task, we do it, you stay in control. Here is how, step by step." })}
<section class="section section--white" aria-labelledby="bpo-why">
  <div class="container x-intro">
    <h2 id="bpo-why" class="x-intro__title">${fr ? "Pourquoi externaliser ?" : "Why outsource?"}</h2>
    <div class="x-intro__body">
      <p class="x-lead">${fr ? "Externaliser n’a de sens que si le travail est fiable, livré à temps et contrôlé. C’est sur ces trois points que nous nous engageons, et c’est ce qui distingue un prolongement de votre équipe d’un simple prestataire." : "Outsourcing only makes sense if the work is reliable, on time and checked. Those are the three things we commit to, and what makes the difference between an extension of your team and a mere supplier."}</p>
      <dl class="x-pillars x-pillars--2">${reasons.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl>
    </div>
  </div>
</section>
<section class="section section--navy" aria-labelledby="bpo-how">
  <div class="container">
    ${head(fr ? "Comment se passe la collaboration" : "How we work together", "", "bpo-how", "x-head--light")}
    <ol class="x-method x-method--light">${steps.map(([a, b], n) => `<li><span class="x-method__n">${pad(n + 1)}</span><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join("")}</ol>
  </div>
</section>
<section class="section section--white" aria-labelledby="bpo-list">
  <div class="container">
    <div class="x-headrow">${head(fr ? "Ce que vous pouvez nous confier" : "What you can hand over to us", "", "bpo-list")}
    ${arrow(url("quality", lang), fr ? "Qui fait quoi, et comment nous contrôlons" : "Who does what, and how we check")}</div>
    <ul class="x-rows">${SERVICE_GROUPS[0].list.map(s => `<li><a href="${offerUrl(s, lang)}"><strong>${t(s.name)}</strong><span>${t(s.short)}</span></a></li>`).join("")}</ul>
  </div>
</section>
${ctaBand(lang, { id: "bpo", title: fr ? "Quelles tâches voulez-vous confier ?" : "Which tasks would you like to hand over?" })}`;
  return page(lang, {
    key: "bpo", v, path: url("bpo", lang), alt: ROUTES.bpo, navKey: "expertises",
    title: fr ? "Externalisation des fonctions support en Tunisie | CDO" : "Back-office outsourcing to Tunisia (BPO) | CDO Consulting",
    description: fr ? "Back-office externalisé : administration RH et préparation de la paie, relation client, ADV et achats. Périmètre écrit, contrôle, confidentialité." : "Outsourced back office: HR admin and payroll prep, customer service, sales admin and purchasing. Written scope, quality checks, confidentiality.",
    ld: [breadcrumbLd(lang, crumbs), { "@context": "https://schema.org", "@type": "ItemList", itemListElement: SERVICE_GROUPS[0].list.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: t(s.name), url: abs(offerUrl(s, lang)) })) }],
    body,
  });
}

// =============================================================================
// OFFER PAGE (expertise or outsourcing line)
// =============================================================================
// Everything we do for this service, one family per line: click to open.
function offerDetails(lang, s) {
  const t = T(lang); const fr = lang === "fr";
  return `<section class="section section--light" id="offre" aria-labelledby="offre-h">
  <div class="container x-split">
    <div class="x-split__aside">${head(fr ? "Ce que nous faisons" : "What we do", fr ? "Prenez ce qui vous est utile. Nous écrivons le périmètre avec vous avant de commencer." : "Take what is useful to you. We write the scope with you before starting.", "offre-h")}</div>
    <div class="faq s-details">${s.offer.map((g, n) => `<details class="faq__item"${g.id ? ` id="p-${g.id}"` : ""}${n ? "" : " open"}><summary><span>${t(g.t)}</span>${icon("chevronDown")}</summary><div class="faq__body">
        ${g.intro ? `<p>${t(g.intro)}</p>` : ""}
        <ul class="x-ticks">${g.items.map(i => `<li>${t(i)}</li>`).join("")}</ul>
        ${g.note ? `<p class="x-fam__note">${t(g.note)}</p>` : ""}
        ${g.see ? arrow(offerUrl(offerById[g.see], lang), fr ? `Voir aussi : ${t(offerById[g.see].name)}` : `See also: ${t(offerById[g.see].name)}`) : ""}</div></details>`).join("")}</div>
  </div>
</section>`;
}

export function offerPage(lang, s, v) {
  const t = T(lang); const fr = lang === "fr";
  const crumbs = [{ name: t(UI.nav.expertises), href: url("expertises", lang) }, { name: t(s.name), href: offerUrl(s, lang) }];
  const related = s.related.map(id => offerById[id]).filter(Boolean);
  const body = `
${pageHero(lang, { crumbs, title: t(s.heroTitle), lead: t(s.heroLead), cls: "x-phero--offer",
    actions: `<a class="btn btn--gold" href="${contactUrl(lang, s.id)}">${t(UI.cta)} ${icon("arrowRight")}</a>` })}

<section class="section section--white" aria-labelledby="probleme">
  <div class="container x-intro">
    <div>
      <h2 id="probleme" class="x-intro__title">${fr ? "Votre situation" : "Your situation"}</h2>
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

${offerDetails(lang, s)}

<section class="section section--white" aria-labelledby="livrables">
  <div class="container x-duo">
    <div>
      ${head(fr ? "Ce que vous recevez" : "What you receive", "", "livrables")}
      <dl class="x-duo__list">${s.deliverables.map(x => `<div><dt>${t(x.t)}</dt><dd>${t(x.d)}</dd></div>`).join("")}</dl>
    </div>
    <div>
      ${head(fr ? "Ce que ça change pour vous" : "What it changes for you", "", "valeur")}
      <dl class="x-duo__list">${s.value.map(x => `<div><dt>${t(x.t)}</dt><dd>${t(x.d)}</dd></div>`).join("")}</dl>
    </div>
  </div>
</section>
${s.frame ? `
<section class="section section--warm" aria-labelledby="cadre">
  <div class="container x-frame">
    <div>
      <h2 id="cadre">${t(s.frame.title)}</h2>
      <p class="x-lead">${t(s.frame.text)}</p>
    </div>
    ${s.frame.them ? `<div>
      <h3>${fr ? "Ce qui reste de votre ressort" : "What stays with you"}</h3><ul class="x-ticks">${s.frame.them.map(x => `<li>${t(x)}</li>`).join("")}</ul>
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
${ctaBand(lang, { id: "offer", service: s.id })}`;
  return page(lang, {
    key: "x-" + s.id, v, path: offerUrl(s, lang), alt: ROUTES["x-" + s.id], navKey: "expertises",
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
${pageHero(lang, { crumbs, title: fr ? "Une expertise adaptée à votre secteur" : "Expertise suited to your sector",
    lead: fr ? "Une PME industrielle ne se pilote pas comme une entreprise de services ou un e-commerçant. Notre méthode part de votre modèle économique pour choisir les bons indicateurs et les bons leviers." : "A manufacturing SME is not steered like a services firm or an online retailer. Our method starts from your business model to pick the right indicators and levers." })}
<section class="section section--light" aria-labelledby="clients">
  <div class="container x-split">
    <div class="x-split__aside">${head(fr ? "À qui nous nous adressons" : "Who we work with", "", "clients")}</div>
    <dl class="x-deliv">${CLIENTS.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl>
  </div>
</section>
<section class="section section--white" aria-labelledby="sect-list">
  <div class="container">
    ${head(fr ? "Secteurs d’activité" : "Business sectors", "", "sect-list")}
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
  const body = `
${pageHero(lang, { crumbs, title: fr ? "Un cabinet de conseil financier, stratégique et organisationnel" : "A financial, strategic and organisational consulting firm",
    lead: fr ? "CDO Consulting accompagne les dirigeants, les PME, les ETI, les groupes et les investisseurs, en France et à l’international." : "CDO Consulting supports business leaders, SMEs, mid-sized companies, groups and investors, in France and internationally." })}
<section class="section section--white" aria-labelledby="presentation">
  <div class="container x-intro">
    <h2 id="presentation" class="x-intro__title">${fr ? "Le cabinet" : "The firm"}</h2>
    <div class="x-intro__body">
      <p class="x-lead">${fr ? "Notre métier principal est l’analyse et le conseil financier : piloter la performance, diagnostiquer, modéliser, financer. Nous y ajoutons une capacité opérationnelle, l’externalisation des fonctions support, parce que la qualité d’une décision dépend aussi de la qualité des processus qui produisent les chiffres." : "Our core business is financial analysis and advice: steering performance, diagnosing, modelling, financing. We add an operational capability, support-function outsourcing, because the quality of a decision also depends on the quality of the processes that produce the figures."}</p>
      <p>${fr ? "Le cabinet est basé à Tunis, en Tunisie (La Nouvelle Soukra). Nous travaillons à distance pour des entreprises établies en France, aux horaires français et en français. Nous n’avons pas de bureau en France et nous ne recevons pas de public : tous nos rendez-vous se tiennent en ligne, sur Google Meet, Microsoft Teams ou WhatsApp." : "The firm is based in Tunis, Tunisia (La Nouvelle Soukra). We work remotely for companies established in France, on French hours and in French. We have no office in France and do not receive visitors: all our meetings are held online, on Google Meet, Microsoft Teams or WhatsApp."}</p>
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

<section class="section section--light" aria-labelledby="pourquoi">
  <div class="container">
    <div class="x-headrow">${head(fr ? "Pourquoi travailler avec nous" : "Why work with us", "", "pourquoi")}
    ${arrow(url("quality", lang), fr ? "Comment nous contrôlons notre travail" : "How we check our work")}</div>
    <ol class="x-why">${WHY.map((w, n) => `<li><span class="x-why__n">${pad(n + 1)}</span><h3>${t(w.t)}</h3><p>${t(w.d)}</p></li>`).join("")}</ol>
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
    [L("Signalement des anomalies et compte rendu d’activité", "Flagging anomalies and reporting on activity"), "x", ""],
    [L("Transmission des informations", "Providing information"), "", "x"],
    [L("Règles à appliquer", "Setting the rules to apply"), "", "x"],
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
${arts.length ? `<section class="section section--white" aria-labelledby="articles"><div class="container">${head(fr ? "Nos articles" : "Our articles", "", "articles")}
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
  const t = T(lang);
  const fr = lang === "fr";
  const err = n => `<p class="field__error" id="cf-${n}-err" data-error-for="${n}"></p>`;
  const opt = (list, ph) => `<option value="">${ph}</option>` + list.map(o => `<option value="${o.v}">${esc(o[lang])}</option>`).join("");
  const input = (name, label, { type = "text", req = false, auto = "", max = 120, help = "", ph = "" } = {}) => `<div class="field" data-field="${name}"><label for="cf-${name}">${label}${req ? "" : ` <span class="field__opt">${fr ? "(facultatif)" : "(optional)"}</span>`}</label>
      <input id="cf-${name}" name="${name}" type="${type}"${auto ? ` autocomplete="${auto}"` : ""} maxlength="${max}"${req ? " required" : ""}${ph ? ` placeholder="${ph}"` : ""} aria-describedby="${help ? `cf-${name}-help ` : ""}cf-${name}-err">${help ? `<p class="field__help" id="cf-${name}-help">${help}</p>` : ""}${err(name)}</div>`;
  const choice = (name, x) => `<label class="choice"><input type="checkbox" name="${name}" value="${x.v}"><span class="choice__mark">${icon("check")}</span><span>${esc(x[lang])}</span></label>`;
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
            ${SERVICE_GROUPS.map(g => `<p class="cf-group">${t(g.t)}</p>${g.list.map(x => choice("services", SERVICES.find(o => o.v === x.id))).join("")}`).join("")}
            <p class="cf-group">${fr ? "Autre" : "Other"}</p>
            ${choice("services", SERVICES.find(o => o.v === "autre"))}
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
