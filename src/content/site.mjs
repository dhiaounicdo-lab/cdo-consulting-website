// Site-wide editorial content: method, value proposition, sectors, resources, glossary, FAQ.
// No invented facts: sectors describe typical financial issues, never references or clients.
import { L } from "./i18n.mjs";
import { ARTICLE_LIST } from "./articles.mjs";

// ------------------------------------------------------------------ method
export const METHOD = [
  { t: L("Comprendre", "Understand"), d: L("Votre activité, votre organisation, vos outils et ce que vous attendez vraiment de nous.", "Your business, organisation, tools and what you really expect from us.") },
  { t: L("Diagnostiquer", "Diagnose"), d: L("Les chiffres et les processus, pour situer précisément les enjeux et les priorités.", "Figures and processes, to pinpoint stakes and priorities.") },
  { t: L("Structurer", "Structure"), d: L("Un périmètre écrit, des livrables, un calendrier et des responsabilités claires.", "A written scope, deliverables, a timetable and clear responsibilities.") },
  { t: L("Accompagner", "Support"), d: L("La mission au quotidien, avec un interlocuteur désigné et un contrôle de chaque livrable.", "Day-to-day work, with a named contact and a check on every deliverable.") },
  { t: L("Mesurer", "Measure"), d: L("Des indicateurs suivis avec vous, et des ajustements quand la réalité change.", "Indicators tracked with you, and adjustments when reality changes.") },
];

// ------------------------------------------------------------------ why CDO
export const WHY = [
  { t: L("Les chiffres et le terrain", "Figures and day-to-day work"), d: L("Nous analysons vos chiffres et nous savons aussi faire tourner les tâches qui les produisent. Le même cabinet peut repérer un problème, le reprendre en main et mesurer le résultat.", "We analyse your figures and we also know how to run the tasks that produce them. The same firm can spot a problem, take it in hand and measure the result.") },
  { t: L("Tout est écrit avant de commencer", "Everything is in writing first"), d: L("Vous savez ce que vous recevez, quand, et qui fait quoi.", "You know what you will receive, when, and who does what.") },
  { t: L("Vos données, pas des intuitions", "Your data, not hunches"), d: L("Nos recommandations s’appuient sur vos chiffres, retraités et vérifiés.", "Our recommendations rest on your figures, adjusted and checked.") },
];

// ------------------------------------------------------------------ when to call us (advice services)
export const WHEN = {
  performance: L("Vous avancez sans visibilité sur vos marges ou votre budget.", "You are moving forward without a clear view of margins or budget."),
  corporate: L("Vous préparez un projet, un prêt ou une acquisition.", "You are preparing a project, a loan or an acquisition."),
  diagnostic: L("La trésorerie est tendue, ou quelque chose tourne mal sans que vous sachiez quoi.", "Cash is tight, or something is going wrong and you cannot tell what."),
  data: L("Vos équipes passent trop de temps sur des fichiers et des reportings manuels.", "Your teams spend too long on files and manual reporting."),
};

// ------------------------------------------------------------------ who we work for / how we work
export const CLIENTS = [
  [L("Dirigeants de PME", "SME owners"), L("Un appui de direction financière à votre mesure.", "Senior finance support at your scale.")],
  [L("ETI et directions financières", "Mid-sized companies and finance departments"), L("Une capacité d’analyse et de projet supplémentaire.", "Extra analysis and project capacity.")],
  [L("Groupes et filiales", "Groups and subsidiaries"), L("Un reporting homogène et des contrôles partagés.", "Consistent reporting and shared controls.")],
  [L("Investisseurs et repreneurs", "Investors and business buyers"), L("Une lecture financière claire avant de vous engager.", "A clear financial reading before you commit.")],
];
export const MODES = [
  [L("Une mission ponctuelle", "A one-off engagement"), L("Un diagnostic, un business plan, une étude.", "A diagnostic, a business plan, a study.")],
  [L("Chaque mois", "Every month"), L("Une tâche que nous prenons en charge en continu.", "A task we take on continuously.")],
  [L("À temps partagé", "Part-time"), L("Quelques jours par mois à vos côtés.", "A few days a month at your side.")],
  [L("En renfort", "As back-up"), L("Pour un pic d’activité, un remplacement ou une transition.", "For a busy period, a replacement or a transition.")],
  [L("Sur un projet", "On a project"), L("Reprise d’historique, réorganisation ou migration, du cadrage à la mise en œuvre.", "Backlog clean-up, reorganisation or migration, from scoping to implementation.")],
];

// ------------------------------------------------------------------ sectors
// Typical issues per sector, written from general financial knowledge: no claimed references.
export const SECTORS = [
  { id: "industrie", t: L("Industrie", "Manufacturing"), d: L("Coûts de revient, marges par produit, poids des stocks et des investissements.", "Cost of goods, margins by product, weight of inventory and capital expenditure."), s: ["performance", "corporate", "achats"] },
  { id: "commerce", t: L("Commerce et distribution", "Retail and distribution"), d: L("Marge commerciale, rotation des stocks, conditions fournisseurs, trésorerie saisonnière.", "Gross margin, stock turnover, supplier terms, seasonal cash needs."), s: ["performance", "achats", "relation-client"] },
  { id: "services", t: L("Services", "Services"), d: L("Rentabilité par client ou par mission, taux d’occupation, délais de paiement.", "Profitability by client or engagement, utilisation, payment terms."), s: ["performance", "data", "admin-fin"] },
  { id: "transport", t: L("Transport et logistique", "Transport and logistics"), d: L("Coût par trajet ou par flux, carburant, flotte, marges serrées et volumes de factures.", "Cost per route or flow, fuel, fleet, tight margins and invoice volumes."), s: ["performance", "admin-fin", "data"] },
  { id: "ecommerce", t: L("E-commerce", "E-commerce"), d: L("Coût d’acquisition, marge après logistique et retours, service client à fort volume.", "Acquisition cost, margin after logistics and returns, high-volume customer service."), s: ["data", "relation-client", "performance"] },
  { id: "btp", t: L("BTP et construction", "Construction"), d: L("Suivi de chantier, avancement et facturation, BFR, retenues de garantie.", "Project tracking, progress billing, working capital, retentions."), s: ["performance", "achats", "admin-fin"] },
  { id: "import-export", t: L("Import-export", "Import-export"), d: L("Change, délais de transport, coûts complets à l’import, crédit documentaire.", "Currency, shipping lead times, landed costs, documentary credit."), s: ["performance", "achats", "corporate"] },
  { id: "groupes", t: L("Groupes et filiales", "Groups and subsidiaries"), d: L("Reporting homogène, flux intragroupe, pilotage à distance des filiales.", "Consistent reporting, intercompany flows, remote steering of subsidiaries."), s: ["performance", "data", "diagnostic"] },
];

// ------------------------------------------------------------------ resources
// Articles: add objects to ARTICLES with status "published" to put them online.
export const ARTICLES = ARTICLE_LIST; // { slug: L(), topic, title: L(), desc: L(), date, body: L(html), status: "draft" | "published" }

// Short, factual definitions (general financial knowledge).
export const GLOSSARY = [
  ["BFR", L("Besoin en fonds de roulement : l’argent immobilisé par le cycle d’exploitation (stocks et créances clients, moins les dettes fournisseurs).", "Working capital requirement: cash tied up in the operating cycle (inventory and receivables, minus payables).")],
  ["SIG", L("Soldes intermédiaires de gestion : marge commerciale, valeur ajoutée, EBE, résultat d’exploitation… Ils décomposent la formation du résultat.", "Intermediate management balances (French SIG): gross trading margin, value added, EBITDA, operating profit… They break down how profit is built.")],
  ["EBE", L("Excédent brut d’exploitation : la ressource dégagée par l’activité courante, avant amortissements, frais financiers et impôt. Proche de l’EBITDA.", "Gross operating surplus: the resource generated by operations before depreciation, interest and tax. Close to EBITDA.")],
  ["CAF", L("Capacité d’autofinancement : ce que l’entreprise génère pour rembourser ses emprunts, investir ou distribuer.", "Self-financing capacity: what the company generates to repay loans, invest or distribute.")],
  [L("Seuil de rentabilité", "Break-even point"), L("Le chiffre d’affaires à partir duquel les marges couvrent l’ensemble des charges fixes.", "The revenue at which margins cover all fixed costs.")],
  [L("Prévisionnel de trésorerie", "Cash forecast"), L("Projection des encaissements et décaissements à venir, semaine par semaine ou mois par mois.", "Projection of future receipts and payments, week by week or month by month.")],
  ["Forecast", L("Révision en cours d’année de l’atterrissage attendu, à partir du réel connu et des nouvelles hypothèses.", "In-year revision of the expected outcome, from known actuals and updated assumptions.")],
  [L("Analyse des écarts", "Variance analysis"), L("Comparaison du réel avec le budget ou l’année précédente, et explication des différences significatives.", "Comparing actuals with budget or the prior year, and explaining significant differences.")],
  [L("VAN et TRI", "NPV and IRR"), L("Valeur actuelle nette et taux de rendement interne : deux mesures de la rentabilité d’un investissement, qui tiennent compte du temps.", "Net present value and internal rate of return: two measures of investment profitability that account for time.")],
  [L("Capacité d’endettement", "Debt capacity"), L("Le niveau de dette que l’entreprise peut supporter au regard de ses flux et de ses fonds propres.", "The level of debt a company can carry given its cash flows and equity.")],
  [L("Contrôle interne", "Internal control"), L("L’ensemble des règles et vérifications qui sécurisent les opérations : séparation des tâches, autorisations, rapprochements.", "The rules and checks that secure operations: segregation of duties, authorisations, reconciliations.")],
  [L("DAF à temps partagé", "Part-time CFO"), L("Directeur administratif et financier qui intervient quelques jours par mois, au lieu d’un poste à temps plein.", "A finance director who works a few days a month instead of in a full-time role.")],
  ["Power Query", L("Outil d’Excel et de Power BI qui automatise l’import, le nettoyage et l’assemblage des données.", "An Excel and Power BI tool that automates importing, cleaning and combining data.")],
  ["DAX", L("Langage de calcul de Power BI, utilisé pour définir les indicateurs d’un tableau de bord.", "Power BI’s formula language, used to define dashboard measures.")],
  ["BPO", L("Business Process Outsourcing : externalisation de fonctions support (administration, relation client, achats…) auprès d’un prestataire.", "Business Process Outsourcing: handing support functions (administration, customer service, purchasing…) to a provider.")],
];

// ------------------------------------------------------------------ home FAQ
export const HOME_FAQ = [
  [L("Peut-on confier une seule mission ?", "Can we start with a single engagement?"),
   L("Oui. Un diagnostic, un business plan, un tableau de bord ou un renfort ponctuel sont des points de départ fréquents. Le dispositif peut ensuite évoluer.", "Yes. A diagnostic, a business plan, a dashboard or short-term support are common starting points. The set-up can then evolve.")],
  [L("Comment sont fixés les honoraires ?", "How are fees set?"),
   L("Chaque proposition est établie après un premier échange : elle dépend du périmètre, du volume, de la complexité et de la durée. Aucun tarif automatique n’est affiché sur ce site.", "Each proposal follows a first discussion: it depends on scope, volume, complexity and duration. No automatic pricing is shown on this site.")],
  [L("Comment nos données sont-elles protégées ?", "How is our data protected?"),
   L("Accès nominatifs limités aux personnes affectées à la mission et retirés en fin de mission, canaux d’échange convenus, engagement de confidentialité, et accord de sous-traitance RGPD lorsque nous traitons des données personnelles pour votre compte. Le traitement depuis la Tunisie est expliqué dans notre politique de confidentialité.", "Named access limited to the people on the engagement and removed at the end, agreed exchange channels, a confidentiality commitment, and a GDPR data processing agreement when we process personal data on your behalf. Processing from Tunisia is explained in our privacy policy.")],
  [L("Quelles missions ne réalisez-vous pas ?", "What work do you not do?"),
   L("Les travaux réservés aux professions réglementées : tenue et certification des comptes, audit légal, expertise judiciaire, conseil juridique ou fiscal. Pour ces sujets, nous travaillons en lien avec vos professionnels habilités.", "Work reserved to regulated professions: keeping and certifying accounts, statutory audits, court expert work, legal or tax advice. On these matters, we work alongside your authorised professionals.")],
];
