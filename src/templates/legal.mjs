// Legal pages: legal notice, privacy policy, cookie policy, 404.
import { config } from "../config.mjs";
import { icon } from "./icons.mjs";
import { url, T, esc, page, breadcrumbs, breadcrumbLd, ROUTES } from "./layout.mjs";
import { PHOTO_CREDITS } from "../content/photos.mjs";

// =============================================================================
// LEGAL PAGES
// =============================================================================
const PH = s => `<mark class="ph">[${s}]</mark>`;

function legalShell(lang, v, key, title, desc, sections, opts = {}) {
  const t = T(lang); const fr = lang === "fr";
  const crumbs = [{ name: title, href: url(key, lang) }];
  const toc = sections.map((s, i) => `<li><a href="#s${i + 1}">${s[0]}</a></li>`).join("");
  const body = `
<section class="hero hero--page hero--compact" aria-labelledby="page-title">
  <div class="hero__bg" aria-hidden="true"></div>
  <div class="container">${breadcrumbs(lang, crumbs)}<h1 id="page-title">${title}</h1>
  <p class="hero__lead">${fr ? "Dernière mise à jour : " : "Last updated: "}${opts.updated ? `<time>${opts.updated}</time>` : PH(fr ? "date à compléter" : "date to complete")}</p></div>
</section>
<section class="section section--white">
  <div class="container legal">
    <nav class="legal__toc" aria-label="${fr ? "Sommaire" : "Contents"}"><p>${fr ? "Sommaire" : "Contents"}</p><ol>${toc}</ol></nav>
    <div class="legal__body prose">
      ${sections.some(s => s[1].includes('class="ph"')) || !opts.updated ? `<div class="notice notice--info">${icon("info")}<p>${fr ? "Les éléments entre crochets surlignés sont à compléter ou à confirmer par CDO Consulting avant la mise en ligne. Ce document ne constitue pas un avis juridique : faites-le relire par un professionnel du droit." : "Highlighted items in brackets must be completed or confirmed by CDO Consulting before going live. This document is not legal advice: have it reviewed by a legal professional."}</p></div>` : ""}
      ${sections.map((s, i) => `<section id="s${i + 1}"><h2>${opts.numbered ? `${i + 1}. ` : ""}${s[0]}</h2>${s[1]}</section>`).join("")}
    </div>
  </div>
</section>`;
  return page(lang, { key, v, path: url(key, lang), alt: ROUTES[key], navKey: key, title: `${title} — CDO Consulting`, description: desc, ld: [breadcrumbLd(lang, crumbs)], body });
}

export function legalPage(lang, v) {
  const fr = lang === "fr"; const c = config.contact;
  const S = fr ? [
    ["Éditeur du site", `<p>Le site <strong>consulting-cdo.com</strong> est édité par <strong>${LEGAL_ENTITY.name}</strong>.</p>
      <ul><li>Forme juridique : ${LEGAL_ENTITY.formFr}</li><li>Capital social : ${LEGAL_ENTITY.capital}</li><li>Siège social : ${LEGAL_ENTITY.addressFr}</li>
      <li>Matricule fiscal : ${LEGAL_ENTITY.taxId}</li>
      <li>Email : <a href="mailto:${c.email}">${c.email}</a></li><li>Téléphone et WhatsApp : ${c.phoneDisplay}</li></ul>`],
    ["Directeur de la publication", `<p>Dhia Ouni, expert financier, gérant.</p>`],
    ["Hébergement", `<p>Le site est hébergé par Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis — <a href="https://www.cloudflare.com" target="_blank" rel="noopener noreferrer">cloudflare.com</a> (service Cloudflare Workers).</p>`],
    ["Nature de l’activité", `<p>CDO Consulting est un cabinet de conseil financier, stratégique et organisationnel, qui propose aussi l’externalisation de fonctions support. CDO Consulting n’est pas une société d’expertise comptable inscrite au tableau de l’Ordre des experts-comptables en France. Ses missions d’assistance aux équipes financières (analyse, contrôle de cohérence, préparation documentaire) ne comprennent ni la tenue des comptes, ni l’établissement ou l’attestation des comptes annuels, ni les déclarations fiscales, qui restent assurés par le client ou ses professionnels habilités. CDO Consulting ne réalise ni certification des comptes, ni expertise judiciaire, ni conseil juridique ou fiscal, ni conseil en investissement financier.</p>`],
    ["Propriété intellectuelle", `<p>L’ensemble des contenus du site (textes, logo, illustrations, mise en page) est la propriété de CDO Consulting, sauf mention contraire. Toute reproduction sans autorisation préalable est interdite.</p>`],
    ["Responsabilité", `<p>Les informations publiées sur ce site sont fournies à titre général et ne constituent pas un conseil personnalisé. CDO Consulting s’efforce d’en assurer l’exactitude mais ne peut garantir l’absence d’erreurs.</p>`],
    ["Données personnelles et cookies", `<p>Voir la <a href="${url("privacy", lang)}">politique de confidentialité</a> et la <a href="${url("cookies", lang)}">politique de cookies</a>.</p>`],
    ["Droit applicable", `<p>Le présent site et les présentes mentions légales sont soumis au droit tunisien. Tout litige relatif à leur interprétation ou à leur exécution relève des tribunaux tunisiens compétents, sous réserve des dispositions impératives applicables, notamment celles qui protègent les consommateurs dans leur pays de résidence.</p>`],
    ...(PHOTO_CREDITS.length ? [["Crédits photographiques", `<p>Photographies publiées sous la licence Unsplash (unsplash.com/license) :</p><ul>${PHOTO_CREDITS.map(c => `<li>${esc(c.subject.fr)} — ${esc(c.author)}, Unsplash</li>`).join("")}</ul>`]] : []),
  ] : [
    ["Publisher", `<p>The website <strong>consulting-cdo.com</strong> is published by <strong>${LEGAL_ENTITY.nameEn}</strong>.</p>
      <ul><li>Legal form: ${LEGAL_ENTITY.formEn}</li><li>Share capital: ${LEGAL_ENTITY.capital}</li><li>Registered office: ${LEGAL_ENTITY.addressEn}</li>
      <li>Tax identification number (matricule fiscal): ${LEGAL_ENTITY.taxId}</li>
      <li>Email: <a href="mailto:${c.email}">${c.email}</a></li><li>Phone and WhatsApp: ${c.phoneDisplay}</li></ul>`],
    ["Publication director", `<p>Dhia Ouni, financial expert, managing director.</p>`],
    ["Hosting", `<p>The website is hosted by Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA — <a href="https://www.cloudflare.com" target="_blank" rel="noopener noreferrer">cloudflare.com</a> (Cloudflare Workers service).</p>`],
    ["Nature of the business", `<p>CDO Consulting is a financial, strategic and organisational consulting firm that also offers support-function outsourcing. CDO Consulting is not a chartered accounting firm registered with the French Ordre des experts-comptables. Its support for finance teams (analysis, consistency checks, document preparation) does not include keeping the books, preparing or attesting annual accounts, or tax returns, which remain with the client or its authorised professionals. CDO Consulting does not certify accounts, act as a court expert, or give legal, tax or investment advice.</p>`],
    ["Intellectual property", `<p>All content on this site (text, logo, illustrations, layout) is the property of CDO Consulting unless stated otherwise. Any reproduction without prior permission is prohibited.</p>`],
    ["Liability", `<p>Information on this site is provided for general purposes and does not constitute personalised advice. CDO Consulting strives for accuracy but cannot guarantee the absence of errors.</p>`],
    ["Personal data and cookies", `<p>See the <a href="${url("privacy", lang)}">privacy policy</a> and the <a href="${url("cookies", lang)}">cookie policy</a>.</p>`],
    ["Governing law", `<p>This website and this legal notice are governed by Tunisian law. Any dispute relating to their interpretation or performance falls within the jurisdiction of the competent Tunisian courts, subject to applicable mandatory provisions, in particular those protecting consumers in their country of residence.</p>`],
    ...(PHOTO_CREDITS.length ? [["Photo credits", `<p>Photographs published under the Unsplash License (unsplash.com/license):</p><ul>${PHOTO_CREDITS.map(c => `<li>${esc(c.subject.en)} — ${esc(c.author)}, Unsplash</li>`).join("")}</ul>`]] : []),
  ];
  return legalShell(lang, v, "legal", fr ? "Mentions légales" : "Legal notice", fr ? "Mentions légales du site CDO Consulting : éditeur, directeur de la publication, hébergement et nature de l’activité." : "Legal notice for the CDO Consulting website: publisher, publication director, hosting and nature of the business.", S, { updated: fr ? "16 décembre 2026" : "16 December 2026" });
}

// Privacy policy. Every statement below must match the actual implementation:
// form → shared/form-schema.js, server → functions/api/inquiry.js, storage/consent → static/assets/js/{form,main}.js.
// Review this page whenever a tracker, provider or storage mechanism is added (see section 14 guard below).
const PRIVACY_UPDATED = { fr: "16 décembre 2026", en: "16 December 2026" };
const LEGAL_ENTITY = {
  name: "Dhia Ouni de Consulting (nom commercial : CDO Consulting)",
  nameEn: "Dhia Ouni de Consulting (trading as CDO Consulting)",
  formFr: "Société unipersonnelle à responsabilité limitée (SUARL) de droit tunisien",
  formEn: "Single-member limited liability company (SUARL) under Tunisian law",
  capital: "1 000 TND",
  taxId: "1932923D",
  addressFr: "Résidence Texas, Appartement 1.5, Bloc B, La Nouvelle Soukra, Ariana, Tunisie",
  addressEn: "Résidence Texas, Appartement 1.5, Bloc B, La Nouvelle Soukra, Ariana, Tunisia",
};
const tbl = (head, rows) => `<div class="table-wrap"><table class="data-table"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>
      ${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map(c => `<td>${c}</td>`).join("")}</tr>`).join("\n      ")}
      </tbody></table></div>`;

export function privacyPage(lang, v) {
  const fr = lang === "fr"; const c = config.contact; const E = LEGAL_ENTITY;
  const mail = `<a href="mailto:${c.email}">${c.email}</a>`;
  const wa = `<a href="https://wa.me/${c.whatsapp}" target="_blank" rel="noopener noreferrer">${c.phoneDisplay}</a>`;
  const cookieLink = `<a href="${url("cookies", lang)}">${fr ? "politique de cookies" : "cookie policy"}</a>`;
  const prefsBtn = `<button type="button" class="linklike" data-consent-open>${fr ? "ouvrir les préférences de cookies" : "open cookie preferences"}</button>`;
  // Guard: if a tracker gets configured, this policy no longer matches the site until reviewed.
  // Cloudflare Turnstile is described below whenever config.turnstileSiteKey is set.
  const pixels = !!(config.tracking.metaPixelId || config.tracking.tiktokPixelId);
  const review = what => PH(fr ? `${what} est configuré dans src/config.mjs : mettre à jour cette section avant publication` : `${what} is configured in src/config.mjs: update this section before publishing`);
  const pixelWarn = pixels ? `<p>${review(fr ? "Un pixel publicitaire" : "An advertising pixel")}</p>` : "";
  const tsWarn = !config.turnstileSiteKey ? "" : fr
    ? `<p><strong>Vérification anti-robots (Cloudflare Turnstile) :</strong> avant l’envoi d’un formulaire, un module de Cloudflare vérifie qu’il est utilisé par une personne et non par un robot. Il analyse des signaux techniques de votre navigateur et de votre connexion, sans vous demander d’informations personnelles. Le site reçoit seulement un jeton de vérification, qu’il fait contrôler par Cloudflare avec votre adresse IP au moment de l’envoi ; ni le jeton ni l’adresse IP ne sont conservés par le site.</p>`
    : `<p><strong>Anti-bot check (Cloudflare Turnstile):</strong> before a form is sent, a Cloudflare module checks that it is being used by a person and not a bot. It analyses technical signals from your browser and connection, without asking you for personal information. The website only receives a verification token, which it has Cloudflare check together with your IP address at the time of sending; neither the token nor the IP address is kept by the website.</p>`;
  const tsProvider = config.turnstileSiteKey ? (fr ? "vérification anti-robots des formulaires (Cloudflare Turnstile), " : "anti-bot check on the forms (Cloudflare Turnstile), ") : "";

  const S = fr ? [
    ["Introduction", `<p>CDO Consulting attache une grande importance à la protection de vos données personnelles. Cette politique explique, simplement, quelles données nous recueillons sur ce site, pourquoi nous les utilisons, avec qui elles sont partagées, combien de temps elles sont conservées et comment exercer vos droits.</p>
      <p>Elle décrit le fonctionnement réel du site : seuls les services et outils effectivement utilisés y sont mentionnés.</p>`],
    ["Identité du responsable du traitement", `<p>Le responsable du traitement de vos données est :</p>
      <ul><li><strong>${E.name}</strong></li><li>Forme juridique : ${E.formFr}</li><li>Capital social : ${E.capital}</li><li>Matricule fiscal : ${E.taxId}</li><li>Siège social : ${E.addressFr}</li></ul>
      <p>CDO Consulting est établie en Tunisie et ne dispose pas d’établissement dans l’Union européenne.</p>`],
    ["Coordonnées", `<ul><li>Email : ${mail}</li><li>WhatsApp : ${wa}</li><li>Courrier : CDO Consulting, ${E.addressFr}</li></ul>
      <p>Pour toute question sur vos données personnelles, écrivez-nous de préférence par email en indiquant « Données personnelles » dans l’objet.</p>`],
    ["Champ d’application", `<p>Cette politique s’applique au site consulting-cdo.com, en français et en anglais, et en particulier :</p>
      <ul><li>au formulaire de contact (pages « Contact » en français et en anglais) ;</li><li>aux échanges que vous engagez avec nous par email ou par WhatsApp depuis le site ;</li><li>aux informations que le site enregistre dans votre navigateur.</li></ul>
      <p>Elle ne couvre pas les données que nos clients nous confient dans le cadre d’une mission (conseil, externalisation), qui sont régies par le contrat conclu avec chaque client, ni les sites et services tiers vers lesquels le site renvoie (WhatsApp, Facebook, LinkedIn…), qui appliquent leurs propres politiques.</p>`],
    ["Données personnelles collectées", `<p><strong>Données que vous saisissez dans le formulaire de contact :</strong></p>
      <ul><li><strong>Obligatoires :</strong> nom et prénom, entreprise, adresse email professionnelle, taille de l’entreprise, domaine(s) recherché(s) et description de votre besoin.</li>
      <li><strong>Facultatives :</strong> téléphone, fonction, type d’entreprise, prestations souhaitées, niveau d’urgence et budget indicatif.</li>
      <li><strong>Confirmation :</strong> case à cocher obligatoire indiquant que vous avez pris connaissance de la présente politique et acceptez le traitement de votre demande. Le formulaire ne comporte aucune inscription à une newsletter ni aucun consentement à des fins publicitaires.</li></ul>
      <p>Nous ne vous demandons aucune donnée sensible (santé, opinions, etc.) ni de données nominatives sur vos salariés ou vos clients. Merci de ne pas en saisir dans les zones de texte libre.</p>
      <p><strong>Informations jointes à l’envoi :</strong> page du site d’où provient la demande, langue du site, date et heure de l’envoi.</p>
      <p><strong>Éléments techniques de protection :</strong> le formulaire transmet aussi le temps de remplissage et un champ invisible destiné à détecter les robots. Ces éléments servent uniquement à protéger le formulaire : ils ne figurent pas dans l’email qui nous est transmis et ne sont pas conservés par le site.</p>
      <p><strong>Données de connexion :</strong> lors de votre visite, notre hébergeur traite des données techniques (adresse IP, type de navigateur, pages demandées, date et heure) nécessaires au fonctionnement et à la sécurité du site. Le site lui-même n’enregistre pas votre adresse IP.</p>
      <p><strong>Échanges par email ou WhatsApp :</strong> si vous nous contactez par ces moyens, nous recevons le contenu de vos messages, votre adresse email ou votre numéro de téléphone et le nom associé à votre compte.</p>
      <p><strong>Stockage dans votre navigateur :</strong> voir la section 13.</p>${tsWarn}`],
    ["Comment les données sont collectées", `<ul><li><strong>Directement auprès de vous</strong>, lorsque vous remplissez le formulaire, nous écrivez par email ou nous contactez par WhatsApp.</li>
      <li><strong>Automatiquement</strong>, pour les données de connexion traitées par l’hébergeur et pour les informations enregistrées dans votre navigateur (préférences de cookies).</li></ul>
      <p>Tant que vous n’avez pas cliqué sur « Envoyer ma demande », rien ne nous est transmis et rien n’est enregistré. Le site ne recueille pas de données vous concernant auprès de tiers et n’utilise aucun outil publicitaire (section 14).</p>`],
    ["Finalités du traitement", `<p>Vos données sont utilisées pour :</p>
      <ul><li>répondre à votre demande ;</li><li>comprendre votre entreprise et vos besoins ;</li><li>évaluer les services adaptés à votre situation ;</li><li>préparer une proposition commerciale ;</li><li>vous recontacter par le moyen que vous avez choisi ;</li><li>gérer nos échanges et, le cas échéant, la relation commerciale qui en découle ;</li><li>protéger le formulaire contre les abus (robots, envois automatisés, requêtes malveillantes) ;</li><li>assurer le bon fonctionnement et la sécurité du site.</li></ul>
      <p>Vos données ne sont utilisées ni pour de la publicité, ni pour du profilage, ni pour l’envoi d’une newsletter.</p>`],
    ["Bases légales du traitement", `<p><strong>Loi tunisienne.</strong> CDO Consulting, établie en Tunisie, est soumise à la loi organique n° 2004-63 du 27 juillet 2004 portant sur la protection des données à caractère personnel. Votre consentement au traitement de votre demande est recueilli par la case à cocher obligatoire du formulaire. Lorsque vous nous contactez par email ou WhatsApp, vous nous transmettez vous-même vos informations afin d’obtenir une réponse.</p>
      <p><strong>Règlement général sur la protection des données (RGPD).</strong> Lorsque vous êtes situé dans l’Union européenne, le RGPD peut également s’appliquer, CDO Consulting proposant ses services à des entreprises établies en France. Les bases légales retenues sont alors les suivantes :</p>
      ${tbl(["Traitement", "Base légale (RGPD)"], [
        ["Étudier votre demande, préparer une proposition, vous recontacter", "Mesures précontractuelles prises à votre demande (article 6.1.b)"],
        ["Suivre nos échanges et conserver les demandes sans suite pendant la durée indiquée en section 15", "Intérêt légitime de CDO Consulting à assurer le suivi de ses échanges et à pouvoir y donner suite (article 6.1.f)"],
        ["Protéger le formulaire et sécuriser le site", "Intérêt légitime à prévenir les abus et à assurer la sécurité du site (article 6.1.f)"],
        ["Préférences de cookies dans votre navigateur", "Stockage strictement nécessaire, qui ne requiert pas de consentement"],
      ])}
      <p>La case à cocher du formulaire ne constitue donc pas, au sens du RGPD, la base légale de l’ensemble de ces traitements : elle confirme que vous avez été informé. Aucun traitement fondé sur un consentement publicitaire n’est actuellement mis en œuvre.</p>`],
    ["Envoi et traitement du formulaire", `<ol><li>Pendant la saisie, vos réponses sont vérifiées dans votre navigateur. Rien n’est enregistré ni transmis à ce stade.</li>
      <li>Lorsque vous cliquez sur « Envoyer ma demande », vos réponses sont transmises par une connexion chiffrée (HTTPS) à la fonction serveur du site, exécutée par notre hébergeur Cloudflare.</li>
      <li>Le serveur contrôle la demande (origine, format, taille, protections anti-abus), ne retient que les champs prévus par le formulaire et vérifie à nouveau chaque réponse.</li>
      <li>Si la demande est valide, il l’enregistre dans la base de données du site, hébergée par Cloudflare, et, lorsque l’envoi d’email est activé, la transmet également par email à l’adresse de CDO Consulting.</li>
      <li>Le site ne vous confirme l’envoi que si votre demande a effectivement été enregistrée dans la base de données ou acceptée par le service d’email. Sinon, un message d’erreur s’affiche, vos réponses restent dans le formulaire et d’autres moyens de contact vous sont proposés.</li></ol>
      <p>Une fois envoyée, votre demande est conservée dans la base de données du site, consultée par CDO Consulting au moyen d’un espace d’administration protégé par une authentification. Elle peut aussi exister sous la forme d’un email dans la messagerie de CDO Consulting, ainsi que dans les journaux techniques des prestataires (section 15). Aucun email de confirmation ne vous est envoyé automatiquement.</p>`],
    ["Communication par email", `<ul><li>Les demandes envoyées depuis le formulaire sont adressées à ${mail}. L’email contient l’ensemble de vos réponses, ainsi que la page d’origine, la langue du site et la date d’envoi.</li>
      <li>Votre adresse email est indiquée comme adresse de réponse, afin que nous puissions vous répondre directement.</li>
      <li>Si vous nous écrivez directement, votre message est reçu dans la messagerie professionnelle de CDO Consulting.</li>
      <li>Nous utilisons votre adresse email uniquement pour échanger avec vous au sujet de votre demande et de la relation qui peut en découler.</li></ul>`],
    ["Prestataires techniques", `<p>Le site s’appuie sur un nombre limité de prestataires, qui traitent les données uniquement pour les besoins de leur service :</p>
      ${tbl(["Prestataire", "Rôle", "Données concernées"], [
        ["Cloudflare, Inc.", "Hébergement du site, exécution de la fonction qui traite le formulaire, stockage des demandes dans la base de données du site (service Cloudflare D1), authentification de l’espace d’administration, envoi de l’email de notification de votre demande (service d’email de Cloudflare), " + tsProvider + (config.cfAnalyticsToken ? "mesure d’audience sans cookie (Cloudflare Web Analytics), " : "") + "sécurité de l’infrastructure", "Données de connexion ; contenu de votre demande"],
        ["Microsoft Corporation (Microsoft 365, souscrit via GoDaddy)", "Messagerie professionnelle de CDO Consulting (adresses @consulting-cdo.com) : réception, envoi et stockage des emails", "Emails reçus et échangés"],
        ["Google LLC (Gmail)", "Réception et stockage des emails de notification contenant les demandes envoyées depuis le site", "Contenu de votre demande, adresses email"],
        ["WhatsApp (Meta)", "Messagerie, uniquement si vous choisissez ce canal (section 12)", "Vos messages, votre numéro et le nom de votre compte"],
      ])}
      <p>Ces prestataires appliquent leurs propres conditions et documents relatifs à la protection des données. Le site ne charge aucune police, carte, vidéo ou autre contenu hébergé par un tiers, et ses images sont hébergées avec le site.</p>`],
    ["Communication par WhatsApp", `<ul><li>WhatsApp est un moyen de contact facultatif : vous pouvez toujours utiliser le formulaire ou l’email.</li>
      <li>Les liens WhatsApp du site ouvrent une conversation avec le ${c.phoneDisplay}. Rien n’est envoyé tant que vous n’envoyez pas vous-même le message dans WhatsApp.</li>
      <li>WhatsApp est un service de Meta : vos messages sont traités par WhatsApp selon ses propres conditions et sa politique de confidentialité. CDO Consulting reçoit votre message, votre numéro et le nom associé à votre compte.</li></ul>`],
    ["Cookies et stockage dans votre navigateur", `<p>Le site ne dépose lui-même aucun cookie. Il utilise un seul élément de stockage de votre navigateur, strictement nécessaire :</p>
      ${tbl(["Nom", "Type", "Finalité", "Durée"], [
        ["cdo-consent", "localStorage", "Mémoriser vos préférences en matière de cookies, si vous les enregistrez", "182 jours"],
      ])}
      <p>Ces informations restent dans votre navigateur et ne nous sont pas transmises . Vous pouvez les effacer à tout moment depuis les réglages de votre navigateur.</p>
      <p>Aucun traceur publicitaire n’étant actif, aucun bandeau de consentement ne s’affiche. Vous pouvez néanmoins consulter vos préférences à tout moment : ${prefsBtn}. Pour plus de détails, consultez notre ${cookieLink}.</p>`],
    ["Mesure d’audience et publicité", `<p>Le seul outil de mesure d’audience actif est Cloudflare Web Analytics, qui ne dépose aucun cookie et ne crée aucun identifiant (voir la ${cookieLink}). Aucun outil publicitaire n’est actif : ni Google Analytics, ni Google Tag Manager, ni pixel Meta (Facebook / Instagram), ni pixel TikTok, ni outil d’enregistrement de session ou de carte de chaleur.</p>
      <p>Le site est conçu pour pouvoir activer ultérieurement les pixels Meta et TikTok. Ils ne fonctionneraient alors qu’après votre accord explicite, recueilli par un bandeau vous permettant d’accepter ou de refuser, et la présente politique ainsi que la ${cookieLink} seraient mises à jour au préalable.</p>
      <p>Les boutons de partage (LinkedIn, WhatsApp) sont de simples liens : ils ne chargent aucun script tiers tant que vous ne cliquez pas.</p>${pixelWarn}`],
    ["Durées de conservation", `${tbl(["Données", "Lieu de conservation", "Durée"], [
        ["Préférences de cookies", "Votre navigateur (localStorage)", "182 jours"],
        ["Demandes envoyées par le formulaire du site", "Base de données du site (Cloudflare D1)", "3 ans à compter de la dernière mise à jour de leur suivi, puis suppression automatique"],
        ["Demandes n’ayant pas abouti à une mission (formulaire, email, WhatsApp)", "Messagerie de CDO Consulting", "3 ans à compter du dernier contact"],
        ["Demandes ayant abouti à une mission", "Messagerie et dossiers de CDO Consulting", "Durée de la relation contractuelle, puis durées de conservation imposées par la loi"],
        ["Journaux de connexion et copies techniques des emails", "Cloudflare, Microsoft, Google (Gmail)", "Selon les politiques et la configuration de ces prestataires"],
        ["Messages WhatsApp", "WhatsApp et appareils de CDO Consulting", "Durées indiquées ci-dessus, sous réserve du fonctionnement propre de WhatsApp"],
      ])}
      <p>Les durées applicables aux demandes sont des engagements de CDO Consulting : à leur échéance, les données concernées sont supprimées par CDO Consulting. Les demandes enregistrées dans la base de données du site sont en outre supprimées automatiquement à l’issue du délai indiqué ; elles peuvent être supprimées plus tôt, notamment à votre demande.</p>
      <p>Les durées de conservation propres à nos prestataires techniques et à WhatsApp relèvent de leurs politiques et ne dépendent pas de CDO Consulting.</p>`],
    ["Sécurité des données", `<p>Les mesures suivantes sont mises en œuvre sur le site :</p>
      <ul><li>connexion chiffrée (HTTPS) et en-têtes de sécurité, dont une politique de sécurité du contenu (CSP), appliqués par l’hébergement ;</li>
      <li>vérification de toutes les réponses côté serveur, en plus des contrôles effectués dans votre navigateur ;</li>
      <li>filtrage des données reçues : seuls les champs prévus sont pris en compte, et les requêtes mal formées ou trop volumineuses sont rejetées ;</li>
      <li>protections anti-abus : champ invisible destiné aux robots et délai minimal de remplissage du formulaire ;</li>
      <li>neutralisation du code HTML dans le contenu des emails générés et dans l’espace d’administration, pour empêcher toute injection ;</li>
      <li>espace d’administration des demandes accessible uniquement après authentification (Cloudflare Access) ;</li>
      <li>messages d’erreur génériques, qui ne révèlent aucune information technique ;</li>
      <li>clés d’accès aux services (envoi d’email) conservées côté serveur et jamais exposées dans le navigateur.</li></ul>
      <p>Aucune mesure de sécurité n’étant infaillible, nous vous invitons à ne transmettre que les informations utiles à l’étude de votre demande.</p>`],
    ["Partage et destinataires des données", `<p>Vos données sont accessibles uniquement :</p>
      <ul><li>aux personnes de CDO Consulting chargées de traiter votre demande ;</li><li>aux prestataires techniques décrits en section 11, dans la limite de leur service ;</li><li>à WhatsApp (Meta), si vous choisissez ce canal ;</li><li>aux autorités administratives ou judiciaires, uniquement lorsque la loi l’impose.</li></ul>
      <p>CDO Consulting ne vend ni ne loue vos données et ne les transmet à aucun partenaire à des fins commerciales ou publicitaires.</p>`],
    ["Traitement international des données", `<p>CDO Consulting est établie en Tunisie : vos demandes sont reçues et traitées depuis la Tunisie. Si vous nous écrivez depuis la France ou un autre pays, vos données sont donc transmises à une société située hors de l’Union européenne.</p>
      <p>Nos prestataires techniques (Cloudflare, Microsoft, Google et, si vous l’utilisez, WhatsApp) exploitent des infrastructures internationales et peuvent traiter des données dans d’autres pays, y compris hors de Tunisie et hors de l’Union européenne, selon leurs propres conditions. Leurs documents relatifs à la protection des données décrivent les garanties qu’ils appliquent.</p>
      <p>Vous pouvez nous demander des informations sur les garanties applicables à ces transferts en écrivant à ${mail}.</p>`],
    ["Vos droits", `<p>Vous disposez des droits suivants sur vos données :</p>
      <ul><li><strong>Accès :</strong> savoir si nous détenons des données vous concernant et en obtenir une copie.</li>
      <li><strong>Rectification :</strong> faire corriger des données inexactes ou incomplètes.</li>
      <li><strong>Suppression :</strong> demander l’effacement de vos données, lorsque la loi le permet, par exemple si elles ne sont plus nécessaires.</li>
      <li><strong>Opposition :</strong> vous opposer à un traitement lorsque la loi le prévoit, notamment s’il repose sur notre intérêt légitime.</li>
      <li><strong>Limitation :</strong> demander que l’utilisation de vos données soit temporairement suspendue, par exemple le temps de vérifier leur exactitude, lorsque cela s’applique.</li>
      <li><strong>Portabilité :</strong> recevoir les données que vous nous avez fournies dans un format courant, lorsque le RGPD s’applique et le prévoit.</li>
      <li><strong>Retrait du consentement :</strong> retirer à tout moment un consentement que vous avez donné, sans remettre en cause les traitements déjà effectués.</li></ul>
      <p>Ces droits s’exercent dans les conditions prévues par la loi tunisienne et, lorsqu’il s’applique, par le RGPD.</p>`],
    ["Comment exercer vos droits", `<ul><li>Écrivez à ${mail} en indiquant « Données personnelles » dans l’objet, ou par courrier au siège de CDO Consulting.</li>
      <li>Précisez votre demande ainsi que l’adresse email ou le numéro utilisé pour nous contacter, afin que nous puissions retrouver vos données.</li>
      <li>En cas de doute raisonnable sur votre identité, nous pourrons vous demander une information complémentaire pour la vérifier.</li>
      <li>Nous vous répondons dans les meilleurs délais et, lorsque le RGPD s’applique, au plus tard dans un délai d’un mois, prolongeable dans les cas prévus par ce règlement.</li></ul>
      <p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir l’autorité de protection des données compétente : en Tunisie, l’Instance nationale de protection des données personnelles (INPDP) ; si vous résidez dans l’Union européenne, l’autorité de contrôle de votre pays (en France, la CNIL : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>).</p>`],
    ["Protection des mineurs", `<p>Le site et nos services s’adressent aux entreprises et aux professionnels. Ils ne sont pas destinés aux mineurs et nous ne recueillons pas sciemment de données les concernant. Si vous pensez qu’un mineur nous a transmis des données personnelles, contactez-nous à ${mail} : nous les supprimerons.</p>`],
    ["Modifications de cette politique", `<p>Nous pouvons modifier cette politique, notamment en cas d’évolution du site, de nos prestataires ou de la réglementation. Elle sera en particulier mise à jour avant toute activation d’un outil de mesure d’audience ou de publicité. La date de dernière mise à jour figure en haut de cette page.</p>`],
    ["Nous contacter", `<p>Pour toute question relative à cette politique ou à vos données personnelles :</p>
      <ul><li>CDO Consulting, ${E.addressFr}</li><li>Email : ${mail}</li><li>WhatsApp : ${wa}</li></ul>`],
  ] : [
    ["Introduction", `<p>CDO Consulting takes the protection of your personal data seriously. This policy explains, in plain language, what data we collect on this website, why we use it, who it is shared with, how long it is kept and how to exercise your rights.</p>
      <p>It describes how the website actually works: only the services and tools that are really used are mentioned.</p>`],
    ["Identity of the data controller", `<p>The controller of your data is:</p>
      <ul><li><strong>${E.nameEn}</strong></li><li>Legal form: ${E.formEn}</li><li>Share capital: ${E.capital}</li><li>Tax identification number (matricule fiscal): ${E.taxId}</li><li>Registered office: ${E.addressEn}</li></ul>
      <p>CDO Consulting is established in Tunisia and has no establishment in the European Union.</p>`],
    ["Contact information", `<ul><li>Email: ${mail}</li><li>WhatsApp: ${wa}</li><li>Post: CDO Consulting, ${E.addressEn}</li></ul>
      <p>For any question about your personal data, please preferably email us with “Personal data” in the subject line.</p>`],
    ["Scope of this policy", `<p>This policy applies to the consulting-cdo.com website, in French and English, and in particular to:</p>
      <ul><li>the contact form (Contact pages, in French and English);</li><li>the conversations you start with us by email or WhatsApp from the website;</li><li>the information the website stores in your browser.</li></ul>
      <p>It does not cover data that our clients entrust to us as part of an engagement (consulting, outsourcing), which is governed by the contract with each client, nor third-party websites and services the site links to (WhatsApp, Facebook, LinkedIn…), which apply their own policies.</p>`],
    ["Personal data collected", `<p><strong>Data you enter in the contact form:</strong></p>
      <ul><li><strong>Required:</strong> full name, company, business email address, company size, area(s) of interest and a description of your need.</li>
      <li><strong>Optional:</strong> phone number, job title, company type, detailed services, urgency and indicative budget.</li>
      <li><strong>Confirmation:</strong> a mandatory checkbox confirming that you have read this policy and agree to your request being processed. The form includes no newsletter subscription and no consent for advertising purposes.</li></ul>
      <p>We do not ask for any sensitive data (health, opinions, etc.) or for named data about your employees or customers. Please do not enter any in the free-text fields.</p>
      <p><strong>Information attached on sending:</strong> the page of the site the request comes from, the site language, and the date and time of sending.</p>
      <p><strong>Technical protection elements:</strong> the form also sends the time taken to complete it and an invisible field designed to detect bots. These are used only to protect the form: they are not included in the email sent to us and are not stored by the website.</p>
      <p><strong>Connection data:</strong> when you visit, our host processes technical data (IP address, browser type, pages requested, date and time) needed for the website to work and stay secure. The website itself does not record your IP address.</p>
      <p><strong>Email or WhatsApp conversations:</strong> if you contact us through these channels, we receive the content of your messages, your email address or phone number, and the name linked to your account.</p>
      <p><strong>Storage in your browser:</strong> see section 13.</p>${tsWarn}`],
    ["How data is collected", `<ul><li><strong>Directly from you</strong>, when you fill in the form, email us or contact us on WhatsApp.</li>
      <li><strong>Automatically</strong>, for connection data processed by the host and for information stored in your browser (cookie preferences).</li></ul>
      <p>Until you click “Send my request”, nothing is sent to us and nothing is stored. The website does not collect data about you from third parties and uses no advertising tool (section 14).</p>`],
    ["Purposes of processing", `<p>Your data is used to:</p>
      <ul><li>answer your request;</li><li>understand your company and your needs;</li><li>assess which services suit your situation;</li><li>prepare a commercial proposal;</li><li>contact you through the method you chose;</li><li>manage our exchanges and, where applicable, the business relationship that follows;</li><li>protect the form from abuse (bots, automated submissions, malicious requests);</li><li>keep the website working properly and securely.</li></ul>
      <p>Your data is not used for advertising, profiling or sending a newsletter.</p>`],
    ["Legal basis for processing", `<p><strong>Tunisian law.</strong> CDO Consulting, established in Tunisia, is subject to Organic Law No. 2004-63 of 27 July 2004 on the protection of personal data. Your consent to the processing of your request is collected through the mandatory checkbox on the form. When you contact us by email or WhatsApp, you provide your information yourself in order to receive an answer.</p>
      <p><strong>General Data Protection Regulation (GDPR).</strong> If you are located in the European Union, the GDPR may also apply, as CDO Consulting offers its services to companies established in France. The legal bases are then as follows:</p>
      ${tbl(["Processing", "Legal basis (GDPR)"], [
        ["Reviewing your request, preparing a proposal, contacting you", "Steps taken at your request prior to entering into a contract (Article 6(1)(b))"],
        ["Following up our exchanges and keeping requests not followed up for the period stated in section 15", "CDO Consulting’s legitimate interest in following up its exchanges and being able to act on them (Article 6(1)(f))"],
        ["Protecting the form and securing the website", "Legitimate interest in preventing abuse and keeping the website secure (Article 6(1)(f))"],
        ["Cookie preferences in your browser", "Strictly necessary storage, which does not require consent"],
      ])}
      <p>The form checkbox is therefore not, under the GDPR, the legal basis for all of this processing: it confirms that you have been informed. No processing based on advertising consent is currently carried out.</p>`],
    ["Form submission and processing", `<ol><li>While you fill in the form, your answers are checked in your browser. Nothing is stored or sent at this stage.</li>
      <li>When you click “Send my request”, your answers are sent over an encrypted connection (HTTPS) to the website’s server function, run by our host Cloudflare.</li>
      <li>The server checks the request (origin, format, size, anti-abuse protections), keeps only the fields the form provides for and checks every answer again.</li>
      <li>If the request is valid, it saves it in the website’s database, hosted by Cloudflare, and, when email sending is enabled, also sends it by email to CDO Consulting’s address.</li>
      <li>The website only confirms sending if your request has actually been saved in the database or accepted by the email service. Otherwise an error message is shown, your answers stay in the form and other contact options are offered.</li></ol>
      <p>Once sent, your request is kept in the website’s database, which CDO Consulting consults through an administration area protected by authentication. It may also exist as an email in CDO Consulting’s mailbox and in the providers’ technical logs (section 15). No confirmation email is sent to you automatically.</p>`],
    ["Email communication", `<ul><li>Requests sent from the form are delivered to ${mail}. The email contains all your answers, together with the page of origin, the site language and the date of sending.</li>
      <li>Your email address is set as the reply-to address so that we can answer you directly.</li>
      <li>If you write to us directly, your message is received in CDO Consulting’s business mailbox.</li>
      <li>We only use your email address to correspond with you about your request and any business relationship that follows.</li></ul>`],
    ["Third-party service providers", `<p>The website relies on a small number of providers, which process data only to deliver their service:</p>
      ${tbl(["Provider", "Role", "Data concerned"], [
        ["Cloudflare, Inc.", "Website hosting, running the function that processes the form, storing requests in the website’s database (Cloudflare D1 service), authentication for the administration area, sending the notification email for your request (Cloudflare’s email service), " + tsProvider + (config.cfAnalyticsToken ? "cookieless audience measurement (Cloudflare Web Analytics), " : "") + "infrastructure security", "Connection data; content of your request"],
        ["Microsoft Corporation (Microsoft 365, subscribed through GoDaddy)", "CDO Consulting’s business mailbox (@consulting-cdo.com addresses): receiving, sending and storing emails", "Emails received and exchanged"],
        ["Google LLC (Gmail)", "Receiving and storing the notification emails containing requests sent from the website", "Content of your request, email addresses"],
        ["WhatsApp (Meta)", "Messaging, only if you choose this channel (section 12)", "Your messages, your number and your account name"],
      ])}
      <p>These providers apply their own terms and data protection documentation. The website loads no fonts, maps, videos or other content hosted by third parties, and its images are hosted with the website.</p>`],
    ["WhatsApp communication", `<ul><li>WhatsApp is an optional contact method: you can always use the form or email instead.</li>
      <li>The website’s WhatsApp links open a conversation with ${c.phoneDisplay}. Nothing is sent until you send the message yourself in WhatsApp.</li>
      <li>WhatsApp is a Meta service: your messages are processed by WhatsApp under its own terms and privacy policy. CDO Consulting receives your message, your number and the name linked to your account.</li></ul>`],
    ["Cookies and browser storage", `<p>The website sets no cookies of its own. It uses a single, strictly necessary browser storage item:</p>
      ${tbl(["Name", "Type", "Purpose", "Duration"], [
        ["cdo-consent", "localStorage", "Remember your cookie preferences, if you save them", "182 days"],
      ])}
      <p>This information stays in your browser and is not sent to us. You can clear it at any time in your browser settings.</p>
      <p>As no advertising tracker is active, no consent banner is displayed. You can still view your preferences at any time: ${prefsBtn}. For more details, see our ${cookieLink}.</p>`],
    ["Analytics and advertising technologies", `<p>The only audience measurement tool in use is Cloudflare Web Analytics, which sets no cookie and creates no identifier (see the ${cookieLink}). No advertising tool is active: no Google Analytics, no Google Tag Manager, no Meta (Facebook / Instagram) pixel, no TikTok pixel, and no session recording or heatmap tool.</p>
      <p>The website is built so that Meta and TikTok pixels could be activated later. They would then only work after your explicit agreement, collected through a banner allowing you to accept or refuse, and this policy and the ${cookieLink} would be updated beforehand.</p>
      <p>Share buttons (LinkedIn, WhatsApp) are plain links: they load no third-party script until you click.</p>${pixelWarn}`],
    ["Data retention", `${tbl(["Data", "Where it is kept", "Duration"], [
        ["Cookie preferences", "Your browser (localStorage)", "182 days"],
        ["Requests sent through the website’s form", "Website database (Cloudflare D1)", "3 years from the last update of their follow-up, then deleted automatically"],
        ["Requests that did not lead to an engagement (form, email, WhatsApp)", "CDO Consulting’s mailbox", "3 years from the last contact"],
        ["Requests that led to an engagement", "CDO Consulting’s mailbox and files", "Duration of the contractual relationship, then the retention periods required by law"],
        ["Connection logs and technical copies of emails", "Cloudflare, Microsoft, Google (Gmail)", "According to these providers’ policies and configuration"],
        ["WhatsApp messages", "WhatsApp and CDO Consulting’s devices", "Periods stated above, subject to how WhatsApp itself operates"],
      ])}
      <p>The retention periods for requests are commitments made by CDO Consulting: when they expire, CDO Consulting deletes the data concerned. Requests saved in the website’s database are also deleted automatically when the stated period ends; they may be deleted earlier, in particular at your request.</p>
      <p>Retention by our technical providers and by WhatsApp is governed by their own policies and is outside CDO Consulting’s control.</p>`],
    ["Data security", `<p>The following measures are in place on the website:</p>
      <ul><li>encrypted connection (HTTPS) and security headers, including a Content Security Policy (CSP), applied by the hosting;</li>
      <li>server-side checking of every answer, in addition to the checks made in your browser;</li>
      <li>filtering of the data received: only the expected fields are accepted, and malformed or oversized requests are rejected;</li>
      <li>anti-abuse protection: an invisible field aimed at bots and a minimum time to complete the form;</li>
      <li>neutralisation of HTML code in the content of generated emails and in the administration area, to prevent injection;</li>
      <li>an administration area for requests that can only be reached after authentication (Cloudflare Access);</li>
      <li>generic error messages that reveal no technical information;</li>
      <li>access keys to services (email sending) kept on the server and never exposed in the browser.</li></ul>
      <p>As no security measure is infallible, we invite you to send only the information needed to review your request.</p>`],
    ["Data sharing and recipients", `<p>Your data is accessible only to:</p>
      <ul><li>the CDO Consulting staff responsible for handling your request;</li><li>the technical providers described in section 11, within the limits of their service;</li><li>WhatsApp (Meta), if you choose this channel;</li><li>administrative or judicial authorities, only where required by law.</li></ul>
      <p>CDO Consulting does not sell or rent your data and does not pass it to any partner for commercial or advertising purposes.</p>`],
    ["International data processing", `<p>CDO Consulting is established in Tunisia: your requests are received and handled from Tunisia. If you write to us from France or another country, your data is therefore sent to a company located outside the European Union.</p>
      <p>Our technical providers (Cloudflare, Microsoft, Google and, if you use it, WhatsApp) operate international infrastructure and may process data in other countries, including outside Tunisia and outside the European Union, under their own terms. Their data protection documentation describes the safeguards they apply.</p>
      <p>You can ask us for information about the safeguards applicable to these transfers by writing to ${mail}.</p>`],
    ["Your privacy rights", `<p>You have the following rights over your data:</p>
      <ul><li><strong>Access:</strong> find out whether we hold data about you and obtain a copy.</li>
      <li><strong>Rectification:</strong> have inaccurate or incomplete data corrected.</li>
      <li><strong>Deletion:</strong> ask for your data to be erased where the law allows, for example when it is no longer needed.</li>
      <li><strong>Objection:</strong> object to processing where the law provides for it, in particular when it is based on our legitimate interest.</li>
      <li><strong>Restriction:</strong> ask for the use of your data to be temporarily suspended, for example while its accuracy is checked, where applicable.</li>
      <li><strong>Portability:</strong> receive the data you provided to us in a commonly used format, where the GDPR applies and provides for it.</li>
      <li><strong>Withdrawal of consent:</strong> withdraw any consent you have given at any time, without affecting processing already carried out.</li></ul>
      <p>These rights are exercised under the conditions set by Tunisian law and, where it applies, the GDPR.</p>`],
    ["How to exercise your rights", `<ul><li>Write to ${mail} with “Personal data” in the subject line, or by post to CDO Consulting’s registered office.</li>
      <li>State your request and the email address or number you used to contact us, so that we can find your data.</li>
      <li>If we have reasonable doubts about your identity, we may ask for additional information to verify it.</li>
      <li>We answer as quickly as possible and, where the GDPR applies, within one month at the latest, which may be extended in the cases provided for by the regulation.</li></ul>
      <p>If you believe your rights have not been respected, you can contact the competent data protection authority: in Tunisia, the National Authority for the Protection of Personal Data (INPDP); if you live in the European Union, the supervisory authority of your country (in France, the CNIL: <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>).</p>`],
    ["Children’s privacy", `<p>The website and our services are intended for companies and professionals. They are not aimed at minors, and we do not knowingly collect data about them. If you believe a minor has sent us personal data, contact us at ${mail} and we will delete it.</p>`],
    ["Changes to this policy", `<p>We may update this policy, in particular when the website, our providers or the regulations change. It will in particular be updated before any audience measurement or advertising tool is activated. The date of the last update is shown at the top of this page.</p>`],
    ["Contact details", `<p>For any question about this policy or your personal data:</p>
      <ul><li>CDO Consulting, ${E.addressEn}</li><li>Email: ${mail}</li><li>WhatsApp: ${wa}</li></ul>`],
  ];
  return legalShell(lang, v, "privacy", fr ? "Politique de confidentialité" : "Privacy Policy",
    fr ? "Comment CDO Consulting traite vos données personnelles : données collectées, finalités, bases légales, prestataires, conservation, sécurité et droits." : "How CDO Consulting processes your personal data: data collected, purposes, legal bases, providers, retention, security and rights.",
    S, { updated: PRIVACY_UPDATED[lang], numbered: true });
}

export function cookiesPage(lang, v) {
  const fr = lang === "fr";
  const meta = !!config.tracking.metaPixelId, tiktok = !!config.tracking.tiktokPixelId, pixels = meta || tiktok;
  const ts = !!config.turnstileSiteKey;
  const cfa = !!config.cfAnalyticsToken;
  const row = (a, b, c, d) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td><td>${d}</td></tr>`;
  // Only list what is actually active (driven by src/config.mjs).
  const rows = fr ? [
    row("cdo-consent (localStorage)", "Mémoriser vos choix de cookies", "Nécessaire", "182 jours"),
    ts && row("Cloudflare Turnstile", "Protection anti-robots du formulaire", "Nécessaire", "Session"),
    meta && row("_fbp, _fbc (Meta Pixel)", "Mesure des visites et des demandes issues de nos publicités Facebook / Instagram", "Publicité — avec consentement", "Jusqu’à 90 jours"),
    tiktok && row("_ttp, ttclid (TikTok Pixel)", "Mesure des visites et des demandes issues de nos publicités TikTok", "Publicité — avec consentement", "Jusqu’à 13 mois"),
  ] : [
    row("cdo-consent (localStorage)", "Remember your cookie choices", "Necessary", "182 days"),
    ts && row("Cloudflare Turnstile", "Anti-bot protection for the form", "Necessary", "Session"),
    meta && row("_fbp, _fbc (Meta Pixel)", "Measuring visits and requests from our Facebook / Instagram ads", "Advertising — with consent", "Up to 90 days"),
    tiktok && row("_ttp, ttclid (TikTok Pixel)", "Measuring visits and requests from our TikTok ads", "Advertising — with consent", "Up to 13 months"),
  ];
  const table = `<div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">${fr ? "Nom" : "Name"}</th><th scope="col">${fr ? "Finalité" : "Purpose"}</th><th scope="col">${fr ? "Catégorie" : "Category"}</th><th scope="col">${fr ? "Durée" : "Duration"}</th></tr></thead><tbody>
      ${rows.filter(Boolean).join("\n      ")}
      </tbody></table></div>`;
  const after = fr
    ? (pixels
      ? `<p>Aucun traceur publicitaire n’est déposé tant que vous ne l’avez pas accepté : un bandeau vous permet de tout accepter, tout refuser ou personnaliser votre choix.</p>`
      : `<p>Le site utilise uniquement les éléments ci-dessus, strictement nécessaires : il ne dépose lui-même aucun cookie et n’utilise aucun outil ${cfa ? "" : "de mesure d’audience ni "}de publicité. C’est pourquoi aucun bandeau de consentement ne s’affiche. Si de tels outils étaient ajoutés, ils ne seraient activés qu’après votre accord, recueilli par un bandeau, et cette page serait mise à jour.</p>`)
      + (cfa ? `<p><strong>Mesure d’audience :</strong> le site utilise Cloudflare Web Analytics pour compter les pages vues et mesurer la vitesse du site. Cet outil ne dépose aucun cookie, n’utilise pas le stockage de votre navigateur et ne crée aucun identifiant permettant de vous suivre d’un site à l’autre ; les statistiques sont agrégées. Il ne nécessite donc pas votre consentement.</p>` : "")
      + `<p>Notre hébergeur, Cloudflare, peut déposer ponctuellement un cookie technique de sécurité (par exemple <code>__cf_bm</code>, durée 30 minutes) lorsqu’il doit distinguer un visiteur d’un robot. Ce cookie est strictement nécessaire à la protection du site et ne sert ni à la mesure d’audience ni à la publicité.</p>`
    : (pixels
      ? `<p>No advertising tracker is set until you have accepted it: a banner lets you accept all, reject all or customise your choice.</p>`
      : `<p>The site only uses the items above, which are strictly necessary: it sets no cookies of its own and uses no ${cfa ? "" : "audience measurement or "}advertising tool. That is why no consent banner is displayed. If such tools were added, they would only be activated after your agreement, collected through a banner, and this page would be updated.</p>`)
      + (cfa ? `<p><strong>Audience measurement:</strong> the site uses Cloudflare Web Analytics to count page views and measure site speed. This tool sets no cookie, does not use your browser’s storage and creates no identifier that could track you across sites; statistics are aggregated. It therefore does not require your consent.</p>` : "")
      + `<p>Our host, Cloudflare, may occasionally set a technical security cookie (for example <code>__cf_bm</code>, 30-minute duration) when it needs to tell a visitor apart from a bot. This cookie is strictly necessary to protect the site and is used neither for audience measurement nor for advertising.</p>`;
  const S = fr ? [
    ["Qu’est-ce qu’un cookie ?", `<p>Un cookie (ou traceur) est une information déposée ou lue sur votre terminal lors de la consultation d’un site. Certains sont nécessaires au fonctionnement du site ; les autres ne peuvent être utilisés qu’avec votre consentement.</p>`],
    ["Traceurs utilisés", table + after],
    ["Gérer vos choix", `<p>Vous pouvez consulter et modifier vos choix à tout moment : <button type="button" class="linklike" data-consent-open>ouvrir les préférences de cookies</button>. Votre choix est conservé 182 jours dans votre navigateur, puis vous sera redemandé.</p>`],
    ["Contenus tiers", `<p>Les boutons de partage (LinkedIn, WhatsApp) et les liens WhatsApp sont de simples liens : ils ne chargent aucun script tiers tant que vous ne cliquez pas. Le site n’utilise aucune police, carte ni vidéo hébergée par un tiers.</p>`],
  ] : [
    ["What is a cookie?", `<p>A cookie (or tracker) is information stored on or read from your device when you visit a website. Some are necessary for the site to work; others may only be used with your consent.</p>`],
    ["Trackers used", table + after],
    ["Managing your choices", `<p>You can view and change your choices at any time: <button type="button" class="linklike" data-consent-open>open cookie preferences</button>. Your choice is kept in your browser for 182 days and then asked again.</p>`],
    ["Third-party content", `<p>Share buttons (LinkedIn, WhatsApp) and WhatsApp links are plain links: they load no third-party script until you click. The site uses no fonts, maps or videos hosted by third parties.</p>`],
  ];
  return legalShell(lang, v, "cookies", fr ? "Politique de cookies" : "Cookie policy", fr ? "Cookies et traceurs utilisés sur consulting-cdo.com et gestion de votre consentement." : "Cookies and trackers used on consulting-cdo.com and how to manage your consent.", S, { updated: fr ? "16 décembre 2026" : "16 December 2026" });
}

// =============================================================================
// 404
// =============================================================================
export function notFound(v) {
  const body = `<section class="hero hero--page hero--404" aria-labelledby="page-title"><div class="hero__bg" aria-hidden="true"></div>
  <div class="container narrow center">
    <p class="eyebrow eyebrow--gold">Erreur 404 · Error 404</p>
    <h1 id="page-title">Page introuvable <span class="muted-light">· Page not found</span></h1>
    <p class="hero__lead">La page demandée n’existe pas ou a été déplacée. <span lang="en">The page you requested does not exist or has moved.</span></p>
    <div class="hero__actions hero__actions--center">
      <a class="btn btn--gold" href="/">Retour à l’accueil</a><a class="btn btn--ghost-light" href="/en/" lang="en">Back to home</a>
      <a class="btn btn--ghost-light" href="/expertises/">Nos expertises</a>
    </div>
  </div></section>`;
  return page("fr", { key: "404", v, path: "/404", navKey: "", noindex: true, title: "Page introuvable — CDO Consulting", description: "Page introuvable.", body });
}
