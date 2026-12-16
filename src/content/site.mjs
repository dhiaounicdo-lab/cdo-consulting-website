// Site-wide editorial content: method, value proposition, sectors, resources, glossary, FAQ.
// No invented facts: sectors describe typical financial issues, never references or clients.
import { L } from "./i18n.mjs";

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
  { t: L("Un regard financier et opérationnel", "A financial and operational perspective"), d: L("Nous analysons les chiffres et nous savons aussi faire tourner les processus qui les produisent. Les deux se nourrissent.", "We analyse the figures and we also know how to run the processes that produce them. Each informs the other.") },
  { t: L("Une méthode écrite", "A written method"), d: L("Périmètre, livrables, calendrier et responsabilités sont formalisés avant de commencer. Vous savez ce que vous recevez, et quand.", "Scope, deliverables, timetable and responsibilities are set out before we start. You know what you will receive, and when.") },
  { t: L("Des décisions appuyées sur les données", "Decisions grounded in data"), d: L("Nos recommandations s’appuient sur vos données, retraitées et vérifiées, pas sur des intuitions.", "Our recommendations rest on your data, adjusted and checked, not on hunches.") },
  { t: L("Un accompagnement à votre mesure", "Support sized to you"), d: L("Une mission ponctuelle, quelques jours par mois ou un renfort durable : le dispositif s’ajuste à vos besoins.", "A one-off engagement, a few days a month or ongoing support: the set-up adjusts to your needs.") },
  { t: L("Finance et opérations réunies", "Finance and operations together"), d: L("Le même cabinet peut diagnostiquer un processus, le reprendre en main et mesurer le résultat.", "The same firm can diagnose a process, take it in hand and measure the result.") },
];

// ------------------------------------------------------------------ pillars (positioning)
export const PILLARS = [
  { t: L("Expertise financière", "Financial expertise"), d: L("Analyse, diagnostic, modélisation et valorisation.", "Analysis, diagnostics, modelling and valuation.") },
  { t: L("Conseil stratégique", "Strategic advice"), d: L("Préparer les décisions qui engagent l’entreprise.", "Preparing decisions that commit the company.") },
  { t: L("Accompagnement opérationnel", "Operational support"), d: L("Budget, trésorerie, reporting, au rythme de votre activité.", "Budget, cash, reporting, at the pace of your business.") },
  { t: L("Externalisation", "Outsourcing"), d: L("Les fonctions support confiées à une équipe dédiée.", "Support functions handed to a dedicated team.") },
  { t: L("Digitalisation", "Digitalisation"), d: L("Des outils de pilotage fiables et automatisés.", "Reliable, automated steering tools.") },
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
// Editorial themes. Articles: add objects to ARTICLES with status "published" to put them online.
export const TOPICS = [
  { id: "finance-entreprise", t: L("Finance d’entreprise", "Corporate finance basics") },
  { id: "pme", t: L("Gestion financière des PME", "SME financial management") },
  { id: "controle-gestion", t: L("Contrôle de gestion", "Management control") },
  { id: "tresorerie", t: L("Trésorerie et BFR", "Cash and working capital") },
  { id: "performance", t: L("Performance financière", "Financial performance") },
  { id: "corporate", t: L("Corporate finance", "Corporate finance") },
  { id: "business-plan", t: L("Business planning", "Business planning") },
  { id: "bpo", t: L("Externalisation", "Outsourcing") },
  { id: "rh-paie", t: L("RH et paie", "HR and payroll") },
  { id: "digital", t: L("Digitalisation financière", "Digital finance") },
  { id: "excel-powerbi", t: L("Excel et Power BI", "Excel and Power BI") },
];
export const ARTICLES = []; // { slug: L(), topic, title: L(), desc: L(), date, body: L(html), status: "draft" | "published" }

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
  [L("Que fait CDO Consulting ?", "What does CDO Consulting do?"),
   L("CDO Consulting est un cabinet d’expertise financière et de conseil. Nous aidons les dirigeants à piloter leur performance (budget, trésorerie, contrôle de gestion), à analyser leur situation (diagnostics, contrôle interne), à financer et valoriser leurs projets (business plans, modélisation, valorisation) et à fiabiliser leurs outils (Power BI, automatisation). Nous prenons aussi en charge des fonctions support : administration financière, RH, relation client et achats.", "CDO Consulting is a financial expertise and consulting firm. We help leaders steer performance (budget, cash, management control), analyse their position (diagnostics, internal control), finance and value their projects (business plans, modelling, valuation) and make their tools reliable (Power BI, automation). We also take on support functions: finance administration, HR, customer service and purchasing.")],
  [L("Êtes-vous un cabinet d’expertise comptable ?", "Are you a chartered accounting firm?"),
   L("Non. CDO Consulting n’est pas inscrit à l’Ordre des experts-comptables. Nous réalisons les travaux comptables (saisie, préparation de la TVA et des états financiers), mais leur validation, leur signature et la responsabilité professionnelle restent à votre entreprise et à votre expert-comptable. Nous ne réalisons pas la certification des comptes.", "No. CDO Consulting is not registered with the French Ordre des experts-comptables. We carry out the accounting work (entries, VAT and financial statement preparation), but its validation, signature and professional responsibility stay with your company and your chartered accountant. We do not audit accounts.")],
  [L("Comment travaillez-vous avec une entreprise française depuis la Tunisie ?", "How do you work with a French company from Tunisia?"),
   L("Notre équipe est basée à La Nouvelle Soukra, près de Tunis. Elle travaille aux horaires français et en français. Les échanges passent par les canaux convenus (email, téléphone, visioconférence, espace de partage sécurisé), selon un calendrier fixé au démarrage. Selon la mission, Dhia Ouni peut se déplacer dans vos locaux.", "Our team is based in La Nouvelle Soukra, near Tunis. It works French hours and in French. We communicate through agreed channels (email, phone, video call, secure file sharing) on a timetable set at the start. Depending on the engagement, Dhia Ouni can visit your premises.")],
  [L("Peut-on confier une seule mission ?", "Can we start with a single engagement?"),
   L("Oui. Un diagnostic, un business plan, un tableau de bord ou un renfort ponctuel sont des points de départ fréquents. Le dispositif peut ensuite évoluer.", "Yes. A diagnostic, a business plan, a dashboard or short-term support are common starting points. The set-up can then evolve.")],
  [L("Comment sont fixés les honoraires ?", "How are fees set?"),
   L("Chaque proposition est établie après un premier échange : elle dépend du périmètre, du volume, de la complexité et de la durée. Aucun tarif automatique n’est affiché sur ce site.", "Each proposal follows a first discussion: it depends on scope, volume, complexity and duration. No automatic pricing is shown on this site.")],
  [L("Comment nos données sont-elles protégées ?", "How is our data protected?"),
   L("Accès nominatifs limités aux personnes affectées à la mission et retirés en fin de mission, canaux d’échange convenus, engagement de confidentialité, et accord de sous-traitance RGPD lorsque nous traitons des données personnelles pour votre compte. Le traitement depuis la Tunisie est expliqué dans notre politique de confidentialité.", "Named access limited to the people on the engagement and removed at the end, agreed exchange channels, a confidentiality commitment, and a GDPR data processing agreement when we process personal data on your behalf. Processing from Tunisia is explained in our privacy policy.")],
];
