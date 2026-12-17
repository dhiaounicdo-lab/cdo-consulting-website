// ---------------------------------------------------------------------------
// CDO Consulting — the offer: 5 consulting service areas + 3 outsourcing (BPO) lines.
// The detailed services of the 5 areas live in shared/catalog.js (also used by the contact form).
// Every page answers the same questions: which problem, what we do, what you gain,
// what you receive, and (where relevant) what stays with you or with a regulated professional.
//
// Credibility rules for anyone editing this file:
//  • no client names, figures, years of experience, certifications or references;
//  • never present a regulated activity as ours (statutory audit, chartered accounting,
//    legal or employment-law advice, payroll filings in the client's name…).
// ---------------------------------------------------------------------------
import { L } from "./i18n.mjs";
import { CATALOG } from "../../shared/catalog.js";

// Service groups of an area, in the shape the templates expect.
const serviceGroups = id => CATALOG[id].map(g => ({
  id: g.id, t: L(g.fr, g.en), see: g.see || null,
  intro: g.introFr ? L(g.introFr, g.introEn) : null, note: g.noteFr ? L(g.noteFr, g.noteEn) : null,
  items: g.items.map(x => ({ v: x.v, ...L(x.fr, x.en) })),
}));

// --------------------------------------------------------------- shared notes
const NOTE_REGULATED = L(
  "Nous travaillons en lien avec vos partenaires habituels : expert-comptable, commissaire aux comptes, avocat. Nos missions relèvent du conseil et de l’assistance ; les travaux réservés aux professions réglementées leur restent confiés.",
  "We work alongside your usual advisers: chartered accountant, auditor, lawyer. Our work is advice and support; work reserved to regulated professions stays with them.",
);

// ===========================================================================
// 1. EXPERTISES
// ===========================================================================
export const EXPERTISES = [
  // -------------------------------------------------------------------------
  {
    id: "admin-fin", group: "expertise", photo: "compta",
    tag: L("Pôle 1 · Finance & Accounting Support", "Service area 1"),
    slug: L("assistance-financiere-comptable", "finance-accounting-support"),
    name: L("Assistance financière & fonctions comptables", "Finance & accounting support"),
    short: L("Cohérence des données, analyse des comptes, rapprochements, échéances et préparation des clôtures.", "Data consistency, account analysis, reconciliations, due dates and closing preparation."),
    seoTitle: L("Assistance comptable et financière aux PME | CDO Consulting", "Finance & accounting team support | CDO Consulting"),
    seoDesc: L("Assistance aux directions financières : contrôle de cohérence, analyse des balances et des comptes de tiers, rapprochements, échéances et dossiers de clôture.", "Support for finance departments: consistency checks, trial balance and third-party account analysis, reconciliations, due dates and closing files."),
    heroTitle: L("Des données financières fiables, sans épuiser vos équipes", "Reliable financial data, without exhausting your teams"),
    heroLead: L("Nous épaulons votre direction financière et vos équipes comptables : analyse des comptes, contrôles de cohérence, suivi des échéances et préparation des clôtures.", "We back up your finance department and accounting teams: account analysis, consistency checks, due date tracking and closing preparation."),
    problem: [
      L("Des soldes que personne n’explique, des rapprochements repoussés à la fin du mois, une clôture préparée dans l’urgence : ces retards coûtent du temps, et surtout de la confiance dans les chiffres.", "Balances nobody can explain, reconciliations pushed to month-end, a close prepared in a rush: these delays cost time and, above all, confidence in the figures."),
      L("Nous apportons à vos équipes de la méthode et de la régularité. Les écarts sont repérés, documentés et expliqués, et votre expert-comptable reçoit des dossiers complets.", "We bring your teams method and regularity. Differences are found, documented and explained, and your chartered accountant receives complete files."),
    ],
    forWhom: [L("Directions financières et équipes comptables en surcharge", "Overloaded finance departments and accounting teams"), L("PME et ETI qui veulent fiabiliser leurs chiffres", "SMEs and mid-sized companies wanting more reliable figures"), L("Filiales de groupes à organiser à distance", "Group subsidiaries to organise remotely"), L("Entreprises qui préparent une clôture ou un changement d’outil", "Companies preparing a close or a change of system")],
    offer: serviceGroups("admin-fin"),
    value: [
      { t: L("Des chiffres auxquels se fier", "Figures you can rely on"), d: L("Les incohérences sont repérées avant de fausser une décision.", "Inconsistencies are found before they distort a decision.") },
      { t: L("Une équipe soulagée", "A relieved team"), d: L("Vos collaborateurs se concentrent sur ce qui demande leur jugement.", "Your staff focus on what needs their judgement.") },
      { t: L("Des clôtures préparées", "Prepared closings"), d: L("Les éléments sont réunis avant la date, pas après.", "Information is gathered before the date, not after.") },
      { t: L("Des procédures qui restent", "Procedures that last"), d: L("L’organisation est écrite et peut être reprise par vos équipes.", "The organisation is written down and your teams can take it over.") },
    ],
    deliverables: [
      { t: L("Analyse des comptes", "Account analysis"), d: L("Balances, comptes de tiers, soldes non lettrés, avec commentaires.", "Trial balances, third-party accounts and unmatched balances, with comments.") },
      { t: L("Liste des écarts", "List of differences"), d: L("Origine, montant et correction proposée à votre équipe comptable.", "Origin, amount and correction suggested to your accounting team.") },
      { t: L("Suivi des échéances", "Due date tracker"), d: L("Factures, règlements et relances, tenu à jour.", "Invoices, payments and reminders, kept up to date.") },
      { t: L("Dossier de clôture documenté", "Documented closing file"), d: L("Pièces réunies et classées, prêtes à être revues.", "Documents gathered and filed, ready for review.") },
      { t: L("Procédures écrites", "Written procedures"), d: L("Qui fait quoi, quand, et avec quel contrôle.", "Who does what, when, and with which check.") },
    ],
    faq: [
      [L("Tenez-vous la comptabilité de vos clients ?", "Do you keep your clients’ accounts?"), L("Non. Nous assistons votre équipe : analyse, contrôles de cohérence, préparation documentaire. La tenue des comptes, les comptes annuels et les déclarations restent assurés par votre entreprise ou par votre expert-comptable.", "No. We assist your team with analysis, consistency checks and document preparation. Keeping the books, the annual accounts and tax returns remain with your company or your chartered accountant.")],
      [L("Travaillez-vous dans nos outils ?", "Do you work in our tools?"), L("De préférence, oui, avec des accès nominatifs limités à la mission. L’organisation est fixée lors du démarrage.", "Preferably, yes, with named access limited to the engagement. The set-up is agreed at the start.")],
    ],
    frame: { title: L("Un appui à vos équipes", "Back-up for your teams"), text: L("Nous intervenons aux côtés de votre direction financière, sur un périmètre écrit. Notre rôle est d’analyser, de contrôler la cohérence et de préparer ; les comptes restent sous la responsabilité de votre entreprise et de ses professionnels habilités.", "We work alongside your finance department, on a written scope. Our role is to analyse, check consistency and prepare; the accounts remain the responsibility of your company and its authorised professionals."),
      we: [L("Analyse et contrôle de cohérence des données", "Analysing data and checking consistency"), L("Assistance aux rapprochements et suivi des échéances", "Support with reconciliations and due date tracking"), L("Préparation documentaire des clôtures", "Preparing closing documents"), L("Organisation et procédures", "Organisation and procedures")],
      them: [L("Tenue des comptes et comptes annuels", "Keeping the books and annual accounts"), L("Déclarations fiscales et sociales", "Tax and social security filings"), L("Attestation et certification des comptes", "Attesting and certifying the accounts"), L("Décisions et validation des paiements", "Decisions and payment approvals")] },
    related: ["performance", "diagnostic", "data"],
  },
  // -------------------------------------------------------------------------
  {
    id: "corporate", group: "expertise", photo: "consulting",
    tag: L("Pôle 2 · Corporate Finance & Strategy", "Service area 2"),
    slug: L("corporate-finance", "corporate-finance"),
    cta: L("Demander une étude", "Request a study"),
    name: L("Corporate finance & stratégie", "Corporate finance & strategy"),
    short: L("Business plans, modélisation, évaluation, financement, acquisitions et scénarios de croissance.", "Business plans, modelling, valuation, financing, acquisitions and growth scenarios."),
    seoTitle: L("Business plan et corporate finance en Tunisie | CDO", "Corporate finance & business plans | CDO Consulting"),
    seoDesc: L("Business plan, modélisation financière à trois états, évaluation financière, dossiers de financement, due diligence et scénarios de croissance.", "Business plans, three-statement financial models, valuation, financing files, financial due diligence and growth scenarios."),
    heroTitle: L("Des projets chiffrés avec rigueur, et défendables devant ceux qui financent", "Projects costed rigorously, and defensible in front of those who fund them"),
    heroLead: L("Création, investissement, acquisition, levée de fonds ou restructuration : nous construisons les modèles, testons les hypothèses et préparons les dossiers qui vous permettent de décider et de convaincre.", "Launch, investment, acquisition, fundraising or restructuring: we build the models, test the assumptions and prepare the files that help you decide and convince."),
    problem: [
      L("Un projet peut être excellent et mal présenté. Les banques, les investisseurs et les associés attendent des hypothèses justifiées, des scénarios, une capacité de remboursement démontrée. Un tableur construit dans l’urgence ne résiste pas à leurs questions.", "A project can be excellent and poorly presented. Banks, investors and partners expect justified assumptions, scenarios and a demonstrated ability to repay. A spreadsheet built in a rush does not survive their questions."),
      L("Nous vous aidons à structurer le raisonnement financier de votre projet, à en mesurer les risques et à le présenter avec des chiffres cohérents d’un bout à l’autre.", "We help you structure the financial logic of your project, measure its risks and present it with figures that are consistent from start to finish."),
    ],
    forWhom: [L("Créateurs et repreneurs d’entreprise", "Founders and business buyers"), L("PME qui investissent ou se développent", "SMEs investing or expanding"), L("Entreprises en recherche de financement", "Companies seeking financing"), L("Dirigeants qui préparent une cession ou une acquisition", "Leaders preparing a sale or acquisition")],
    offer: serviceGroups("corporate"),
    value: [
      { t: L("Un dossier crédible", "A credible file"), d: L("Des hypothèses sourcées et des chiffres cohérents entre eux.", "Sourced assumptions and internally consistent figures.") },
      { t: L("Des risques mesurés", "Measured risks"), d: L("Vous savez ce qui se passe si les ventes arrivent plus tard que prévu.", "You know what happens if sales arrive later than planned.") },
      { t: L("Une négociation mieux préparée", "Better-prepared negotiations"), d: L("Face à un banquier, un investisseur ou un vendeur.", "With a banker, an investor or a seller.") },
      { t: L("Un outil qui reste", "A tool that stays"), d: L("Le modèle vous est remis et peut être mis à jour.", "The model is handed over and can be updated.") },
    ],
    deliverables: [
      { t: L("Business plan", "Business plan"), d: L("États prévisionnels et note d’hypothèses.", "Forecast statements and an assumptions note.") },
      { t: L("Modèle financier", "Financial model"), d: L("Paramétrable, avec scénarios.", "Configurable, with scenarios.") },
      { t: L("Rapport de valorisation", "Valuation report"), d: L("Méthodes, fourchette de valeur, sensibilités.", "Methods, value range, sensitivities.") },
      { t: L("Rapport de due diligence", "Due diligence report"), d: L("Points d’attention et retraitements.", "Key issues and adjustments.") },
      { t: L("Dossier de financement", "Financing file"), d: L("Prêt à présenter à vos partenaires financiers.", "Ready to present to your financial partners.") },
    ],
    faq: [
      [L("Pouvez-vous lever des fonds pour nous ?", "Can you raise funds for us?"), L("Nous préparons le dossier financier, le modèle et les éléments chiffrés, et nous vous aidons à répondre aux questions des financeurs. La relation avec les investisseurs et la négociation restent les vôtres ; les aspects juridiques relèvent de vos avocats.", "We prepare the financial file, the model and the figures, and help you answer funders’ questions. The relationship with investors and the negotiation remain yours; legal matters are for your lawyers.")],
      [L("Une valorisation donne-t-elle un prix ?", "Does a valuation give a price?"), L("Elle donne une fourchette de valeur argumentée, selon plusieurs méthodes. Le prix résulte ensuite de la négociation entre les parties.", "It gives a reasoned value range using several methods. The price then results from negotiation between the parties.")],
    ],
    frame: { title: L("Le bon professionnel au bon endroit", "The right professional in the right place"), text: L("Nos travaux de corporate finance sont des missions de conseil : nous ne recherchons pas de financements pour votre compte, nous ne plaçons pas de titres et nous ne donnons pas de conseil en investissement financier. Les actes juridiques (protocoles, garanties, statuts) relèvent de vos avocats ; les procédures collectives et amiables, des professionnels désignés par la loi. Nous travaillons à leurs côtés.", "Our corporate finance work is consulting: we do not source financing on your behalf, place securities or give investment advice. Legal documents (agreements, warranties, articles) are for your lawyers; insolvency and pre-insolvency procedures are for the professionals designated by law. We work alongside them.") },
    related: ["performance", "diagnostic", "data"],
  },
  // -------------------------------------------------------------------------
  {
    id: "performance", group: "expertise", photo: "finance",
    tag: L("Pôle 3 · Performance & Business Management", "Service area 3"),
    slug: L("direction-financiere-performance", "finance-performance"),
    name: L("Performance & pilotage de gestion", "Performance & business management"),
    short: L("Budgets, prévisions, FP&A, coûts et marges, KPI, tableaux de bord et DAF à temps partagé.", "Budgets, forecasts, FP&A, costs and margins, KPIs, dashboards and part-time CFO."),
    seoTitle: L("DAF externalisée et contrôle de gestion en Tunisie | CDO", "Part-time CFO & management control, Tunisia | CDO Consulting"),
    seoDesc: L("Pilotage de la performance : budgets, rolling forecast, FP&A, contrôle de gestion, coûts de revient, marges, KPI et reporting pour PME et ETI.", "Performance management: budgets, rolling forecasts, FP&A, management control, costing, margins, KPIs and reporting for SMEs and mid-sized companies."),
    heroTitle: L("Piloter avec des chiffres que vous comprenez, au moment où vous en avez besoin", "Steer with figures you understand, when you need them"),
    heroLead: L("Une fonction financière de direction, sans recruter un DAF à plein temps : budget, trésorerie, marges, reporting et un interlocuteur qui prépare vos décisions avec vous.", "A senior finance function without hiring a full-time CFO: budget, cash, margins, reporting, and someone who prepares your decisions with you."),
    problem: [
      L("Beaucoup d’entreprises ont une comptabilité à jour et, pourtant, décident à l’aveugle. Les comptes disent ce qui s’est passé l’an dernier ; ils ne disent pas quelle activité gagne de l’argent aujourd’hui, combien de trésorerie il restera dans huit semaines, ni si l’année tient son budget.", "Many companies have up-to-date books and still decide in the dark. The accounts say what happened last year; they do not say which activity is making money today, how much cash will be left in eight weeks, or whether the year is on budget."),
      L("Recruter un directeur financier à temps plein n’est pas toujours justifié. Nous apportons ce regard de direction financière à la mesure de votre entreprise : quelques jours par mois, ou sur une période de transition.", "Hiring a full-time finance director is not always justified. We bring that senior finance perspective at the scale of your business: a few days a month, or for a transition period."),
    ],
    forWhom: [L("Dirigeants de PME et d’ETI", "Owners and executives of SMEs and mid-sized companies"), L("Entreprises sans DAF, ou entre deux recrutements", "Companies without a CFO, or between two hires"), L("Directions financières qui manquent de temps d’analyse", "Finance teams short on analysis time"), L("Groupes qui veulent un reporting homogène de leurs filiales", "Groups wanting consistent reporting from their subsidiaries")],
    offer: serviceGroups("performance"),
    value: [
      { t: L("Décider plus tôt", "Decide earlier"), d: L("Les tensions de trésorerie et les dérives de marge apparaissent quand il est encore temps d’agir.", "Cash pressure and margin slippage show up while there is still time to act.") },
      { t: L("Savoir où se crée la valeur", "Know where value is created"), d: L("Chaque activité, chaque site, chaque client important a sa rentabilité lisible.", "Every activity, site and key customer has a readable profitability.") },
      { t: L("Un budget qui sert", "A budget that is used"), d: L("Comparé au réel chaque mois, révisé quand la réalité change.", "Compared with actuals every month, revised when reality changes.") },
      { t: L("Un coût maîtrisé", "A controlled cost"), d: L("Une compétence de direction financière ajustée à votre taille, sans recrutement.", "Senior finance skills scaled to your size, without a hire.") },
    ],
    deliverables: [
      { t: L("Tableau de bord mensuel", "Monthly dashboard"), d: L("Les indicateurs qui comptent pour vous, commentés.", "The indicators that matter to you, with commentary.") },
      { t: L("Budget annuel et forecasts", "Annual budget and forecasts"), d: L("Construits sur vos hypothèses, documentés.", "Built on your assumptions, documented.") },
      { t: L("Prévisionnel de trésorerie", "Cash forecast"), d: L("Mis à jour au rythme convenu.", "Updated at the agreed pace.") },
      { t: L("Analyse des marges", "Margin analysis"), d: L("Par activité, client, produit ou site.", "By activity, customer, product or site.") },
      { t: L("Note de synthèse pour la direction", "Management summary"), d: L("Ce qui a changé, ce qui inquiète, ce qu’il faut décider.", "What changed, what is worrying, what needs deciding.") },
    ],
    faq: [
      [L("Qu’est-ce qu’un DAF à temps partagé ?", "What is a part-time CFO?"), L("C’est un directeur financier qui intervient quelques jours par mois dans votre entreprise, au lieu d’un poste à temps plein. Il pilote le budget, la trésorerie, le reporting et prépare les décisions avec la direction. Le rythme est fixé ensemble et peut évoluer.", "A finance director who works with your company a few days a month instead of in a full-time role. They run the budget, cash and reporting and prepare decisions with management. The pace is agreed together and can change.")],
      [L("Travaillez-vous avec notre expert-comptable ?", "Do you work with our chartered accountant?"), L("Oui. Nous travaillons avec lui : il conserve la validation et la responsabilité des comptes annuels et des déclarations.", "Yes. We work alongside them: they keep validation of, and responsibility for, the annual accounts and tax filings.")],
    ],
    frame: null,
    related: ["corporate", "diagnostic", "data"],
  },
  // -------------------------------------------------------------------------
  {
    id: "diagnostic", group: "expertise", photo: "quality",
    tag: L("Pôle 4 · Risk, Governance & Transformation", "Service area 4"),
    slug: L("audit-diagnostic-risques", "audit-diagnostic-risk"),
    cta: L("Demander une étude", "Request a study"),
    name: L("Risques, gouvernance & transformation", "Risk, governance & transformation"),
    short: L("Contrôle interne, cartographie des risques, trésorerie et BFR, stratégie et organisation.", "Internal control, risk mapping, cash and working capital, strategy and organisation."),
    seoTitle: L("Diagnostic financier et contrôle interne | CDO Consulting", "Internal control, risk, cash & strategy | CDO Consulting"),
    seoDesc: L("Risk management, contrôle interne, gestion de trésorerie, optimisation du BFR, conseil stratégique et transformation organisationnelle pour PME et ETI.", "Risk management, internal control, cash management, working capital, strategic advice and organisational change for SMEs and mid-sized companies."),
    heroTitle: L("Comprendre ce qui ne tourne pas rond, avant que cela coûte cher", "Understand what isn’t working before it gets expensive"),
    heroLead: L("Risk management et contrôle interne, gestion de trésorerie et BFR, conseil stratégique : un regard extérieur et structuré sur vos risques, votre trésorerie et votre organisation, avec des constats précis et un plan d’action que vos équipes peuvent réellement mettre en œuvre.", "An outside, structured look at your risks, cash and organisation, with precise findings and an action plan your teams can actually carry out."),
    problem: [
      L("Une marge qui s’érode sans explication, une trésorerie toujours tendue, des erreurs qui reviennent, des tâches faites deux fois ou pas du tout : ces signaux ont presque toujours une cause identifiable, dans les chiffres ou dans l’organisation.", "A margin eroding without explanation, cash always tight, recurring errors, tasks done twice or not at all: these signals almost always have an identifiable cause, in the figures or in the organisation."),
      L("Notre rôle est de la trouver, de la mesurer et de vous proposer des corrections réalistes. Nous travaillons à partir de vos données et d’entretiens avec vos équipes, sans jugement sur les personnes.", "Our job is to find it, measure it and propose realistic fixes. We work from your data and interviews with your teams, without judging individuals."),
    ],
    forWhom: [L("Dirigeants qui veulent un état des lieux objectif", "Leaders who want an objective assessment"), L("Entreprises en forte croissance ou en réorganisation", "Fast-growing or reorganising companies"), L("Repreneurs qui découvrent une entreprise", "Buyers getting to know a business"), L("Directions financières qui veulent renforcer leurs contrôles", "Finance teams wanting stronger controls")],
    offer: serviceGroups("diagnostic"),
    value: [
      { t: L("Des constats précis", "Precise findings"), d: L("Des causes identifiées et documentées, pas des impressions.", "Causes identified and documented, not impressions.") },
      { t: L("Des priorités claires", "Clear priorities"), d: L("Ce qu’il faut corriger d’abord, selon l’enjeu et l’effort.", "What to fix first, by stake and effort.") },
      { t: L("Moins de risques", "Lower risk"), d: L("Des contrôles adaptés à votre taille, ni trop lourds ni absents.", "Controls suited to your size, neither too heavy nor missing.") },
      { t: L("Un plan réaliste", "A realistic plan"), d: L("Des actions que vos équipes peuvent porter.", "Actions your teams can carry.") },
    ],
    deliverables: [
      { t: L("Prévisionnel de trésorerie", "Cash forecast"), d: L("Avec l’analyse du BFR et les leviers disponibles.", "With working capital analysis and available levers.") },
      { t: L("Rapport de diagnostic", "Diagnostic report"), d: L("Constats, analyses chiffrées, causes.", "Findings, quantified analysis, causes.") },
      { t: L("Cartographie des risques", "Risk map"), d: L("Risques hiérarchisés par probabilité et impact.", "Risks ranked by likelihood and impact.") },
      { t: L("Schémas de processus", "Process maps"), d: L("L’existant, et l’organisation cible proposée.", "Current state, and the proposed target organisation.") },
      { t: L("Plan d’action", "Action plan"), d: L("Responsables, échéances, indicateurs de suivi.", "Owners, deadlines, tracking indicators.") },
    ],
    faq: [
      [L("Faites-vous du commissariat aux comptes ?", "Do you act as statutory auditor?"), L("Non. Nos revues opérationnelles et nos diagnostics sont des missions de conseil, définies par contrat. Elles ne constituent pas une certification des comptes, qui relève exclusivement d’un commissaire aux comptes.", "No. Our operational reviews and diagnostics are consulting engagements defined by contract. They are not an audit opinion on the accounts, which only a statutory auditor can provide.")],
      [L("Combien de temps dure un diagnostic ?", "How long does a diagnostic take?"), L("Cela dépend du périmètre et de la disponibilité des informations. La durée et le calendrier sont précisés dans la proposition, après un premier échange.", "It depends on the scope and how readily information is available. Duration and timetable are set out in the proposal, after a first discussion.")],
    ],
    frame: { title: L("Conseil, pas certification", "Consulting, not certification"), text: L("Nos revues opérationnelles, diagnostics et revues de contrôle interne sont des missions contractuelles de conseil. Ils ne se substituent ni à la certification des comptes par un commissaire aux comptes, ni aux missions réservées aux experts-comptables.", "Our operational reviews, diagnostics and internal control reviews are contractual consulting engagements. They replace neither an audit opinion by a statutory auditor nor engagements reserved to chartered accountants.") },
    related: ["performance", "corporate", "admin-fin"],
  },
  // -------------------------------------------------------------------------
  {
    id: "data", group: "expertise", photo: "remote",
    tag: L("Pôle 5 · Digital, Operations & Sustainability", "Service area 5"),
    slug: L("data-analytics-digitalisation", "data-analytics-digital-finance"),
    name: L("Digital, opérations & durabilité", "Digital, operations & sustainability"),
    short: L("Power BI et automatisation, achats et stocks, pilotage RH, assistance documentaire fiscale, ESG.", "Power BI and automation, purchasing and inventory, HR steering, tax paperwork support, ESG."),
    seoTitle: L("Tableaux de bord Power BI et digitalisation | CDO Consulting", "Power BI dashboards & digital finance | CDO Consulting"),
    seoDesc: L("Transformation digitale, tableaux de bord Power BI, performance opérationnelle, achats et stocks, pilotage RH, assistance documentaire et ESG.", "Digital transformation, Power BI dashboards, operational performance, purchasing and inventory, HR steering, documentary support and ESG."),
    heroTitle: L("Des outils et des opérations au service de votre performance", "Tools and operations that serve your performance"),
    heroLead: L("Nous automatisons vos reportings, analysons vos opérations et construisons les indicateurs qui vous manquent, de la gestion des stocks à la masse salariale et à l’ESG.", "We automate your reporting, analyse your operations and build the indicators you are missing, from inventory to payroll costs and ESG."),
    problem: [
      L("Dans beaucoup de directions financières, le reporting mensuel prend des jours : extractions, retraitements à la main, fichiers qui se contredisent. Le temps passé à produire les chiffres est pris sur le temps passé à les comprendre.", "In many finance teams, monthly reporting takes days: exports, manual adjustments, files that contradict each other. Time spent producing the figures is taken from time spent understanding them."),
      L("La même logique vaut pour les achats, les stocks, les effectifs ou l’ESG : sans données fiables, pas de décision solide. Nous ne sommes pas un éditeur de logiciel. Nous sommes des financiers qui maîtrisent ces outils : nous partons de vos questions de gestion, puis nous construisons le circuit de données qui y répond automatiquement.", "The same applies to purchasing, inventory, staffing or ESG: without reliable data, no sound decision. We are not a software vendor. We are finance people who master these tools: we start from your management questions, then build the data flow that answers them automatically."),
    ],
    forWhom: [L("Directions financières qui passent trop de temps sur le reporting", "Finance teams spending too long on reporting"), L("Dirigeants qui veulent un tableau de bord fiable", "Leaders wanting a reliable dashboard"), L("Entreprises multi-sites ou multi-activités", "Multi-site or multi-activity companies"), L("Équipes qui veulent monter en compétence sur Excel et Power BI", "Teams wanting to build Excel and Power BI skills")],
    offer: serviceGroups("data"),
    value: [
      { t: L("Du temps récupéré", "Time won back"), d: L("Les tâches répétitives de reporting sont automatisées.", "Repetitive reporting tasks are automated.") },
      { t: L("Une seule version des chiffres", "One version of the figures"), d: L("Les mêmes sources, les mêmes règles de calcul pour tous.", "The same sources and calculation rules for everyone.") },
      { t: L("Moins d’erreurs", "Fewer errors"), d: L("Des contrôles intégrés plutôt que des ressaisies.", "Built-in checks instead of re-keying.") },
      { t: L("Autonomie", "Autonomy"), d: L("Des outils documentés, que vos équipes savent faire vivre.", "Documented tools your teams can maintain.") },
    ],
    deliverables: [
      { t: L("Tableau de bord Power BI", "Power BI dashboard"), d: L("Publié dans votre environnement.", "Published in your environment.") },
      { t: L("Requêtes et modèles automatisés", "Automated queries and models"), d: L("Excel, Power Query, DAX.", "Excel, Power Query, DAX.") },
      { t: L("Dictionnaire des indicateurs", "Indicator dictionary"), d: L("Définition et règle de calcul de chaque chiffre.", "Definition and calculation rule for each figure.") },
      { t: L("Documentation et formation", "Documentation and training"), d: L("Pour que l’outil vive après notre intervention.", "So the tool lives on after we leave.") },
    ],
    faq: [
      [L("Faut-il acheter un nouveau logiciel ?", "Do we need to buy new software?"), L("Pas nécessairement. Nous partons de vos outils existants. Lorsqu’une licence est nécessaire (Power BI par exemple), nous vous l’indiquons avant de commencer ; l’abonnement reste à votre nom.", "Not necessarily. We start from your existing tools. Where a licence is needed (Power BI, for example), we tell you before starting; the subscription stays in your name.")],
      [L("Qui a accès à nos données ?", "Who has access to our data?"), L("Uniquement les personnes affectées à la mission, avec des accès nominatifs et limités, retirés en fin de mission. Les données restent dans votre environnement lorsque c’est possible.", "Only people assigned to the engagement, with named, limited access removed at the end. Data stays in your environment wherever possible.")],
    ],
    frame: null,
    related: ["performance", "achats", "rh"],
  },
];

// ===========================================================================
// 2. OUTSOURCING (BPO)
// ===========================================================================
export const BPO = [
  // -------------------------------------------------------------------------
  {
    id: "rh", group: "bpo", photo: "paie",
    slug: L("rh-paie", "hr-payroll"),
    name: L("RH & paie", "HR & payroll support"),
    short: L("Préparation des variables de paie, administration du personnel, absences et congés, assistance au recrutement.", "Payroll input preparation, HR administration, absence and leave tracking, recruitment support."),
    seoTitle: L("Externalisation RH et préparation paie | CDO Consulting", "Outsourced HR admin & payroll prep | CDO Consulting"),
    seoDesc: L("Assistance administrative RH : préparation des variables de paie, dossiers salariés, absences et congés, sourcing et préqualification de candidats.", "HR administrative support: payroll input preparation, employee files, absence and leave tracking, candidate sourcing and screening."),
    heroTitle: L("Des éléments de paie justes, et une administration RH à jour", "Accurate payroll input, and HR admin kept up to date"),
    heroLead: L("Nous préparons et contrôlons tout ce dont votre paie a besoin, nous tenons vos dossiers du personnel et nous vous aidons à recruter, dans le respect des règles françaises.", "We prepare and check everything your payroll needs, keep your employee files and help you recruit, in line with French rules."),
    problem: [
      L("Une erreur de paie commence presque toujours avant la paie : une absence non transmise, une prime oubliée, un avenant qui n’est pas arrivé. Et le temps passé à courir après ces informations, à tenir les dossiers et à trier des candidatures n’est pas passé avec les équipes.", "A payroll error almost always starts before payroll: an absence not reported, a bonus forgotten, an amendment that never arrived. And time spent chasing this information, keeping files and sorting applications is not spent with people."),
      L("Nous structurons ces flux, nous les contrôlons, et nous remettons à votre gestionnaire de paie ou à votre expert-comptable des éléments complets.", "We structure these flows, check them, and hand complete information to your payroll administrator or chartered accountant."),
    ],
    forWhom: [L("PME sans service RH dédié", "SMEs without a dedicated HR department"), L("Responsables RH qui manquent de bras", "HR managers short of hands"), L("Entreprises multi-sites", "Multi-site companies"), L("Entreprises en phase de recrutement", "Companies in a hiring phase")],
    offer: [
      { t: L("Préparation de la paie", "Payroll preparation"), items: [
        L("Collecte et contrôle des variables : absences, heures, primes, entrées et sorties", "Collecting and checking variables: absences, hours, bonuses, hires and leavers"),
        L("Préparation des éléments nécessaires à la paie et contrôle de cohérence", "Preparing payroll input and consistency checks"),
        L("Suivi des absences et des congés", "Absence and leave tracking"),
      ] },
      { t: L("Administration du personnel", "HR administration"), items: [
        L("Gestion administrative du personnel et mise à jour des dossiers salariés", "Employee administration and keeping employee files up to date"),
        L("Suivi administratif des entrées et des sorties", "Administrative follow-up of hires and leavers"),
        L("Suivi des échéances : périodes d’essai, visites médicales, fins de contrat", "Tracking deadlines: probation periods, medical visits, contract ends"),
        L("Support administratif RH courant", "Day-to-day HR administrative support"),
      ] },
      { t: L("Assistance au recrutement", "Recruitment support"), items: [
        L("Rédaction et diffusion des annonces", "Writing and posting job ads"),
        L("Sourcing de candidats", "Candidate sourcing"),
        L("Préqualification des candidatures selon des critères objectifs liés au poste", "Screening applications against objective, job-related criteria"),
        L("Organisation des entretiens", "Scheduling interviews"),
      ] },
    ],
    value: [
      { t: L("Moins d’erreurs de paie", "Fewer payroll errors"), d: L("Les variables sont complètes et vérifiées avant le traitement.", "Variables are complete and checked before processing.") },
      { t: L("Des dossiers en ordre", "Files in order"), d: L("Chaque document salarié est à jour et retrouvable.", "Every employee document is current and easy to find.") },
      { t: L("Des recrutements plus rapides", "Faster hiring"), d: L("Vous ne recevez que des candidatures qualifiées.", "You only receive qualified applications.") },
      { t: L("La confidentialité respectée", "Confidentiality respected"), d: L("Accès limités, données minimisées, cadre contractuel RGPD.", "Limited access, minimised data, GDPR contractual framework.") },
    ],
    deliverables: [
      { t: L("Fichier de variables contrôlé", "Checked variables file"), d: L("Transmis à votre gestionnaire de paie.", "Sent to your payroll administrator.") },
      { t: L("Suivi des absences et congés", "Absence and leave tracker"), d: L("À jour chaque mois.", "Updated every month.") },
      { t: L("Dossiers salariés organisés", "Organised employee files"), d: L("Selon une arborescence convenue.", "In an agreed structure.") },
      { t: L("Sélection de candidats", "Candidate shortlist"), d: L("Avec une synthèse par profil.", "With a summary per profile.") },
    ],
    faq: [
      [L("Établissez-vous les bulletins de paie et la DSN ?", "Do you produce payslips and the DSN?"), L("Nous préparons et contrôlons les éléments de paie. L’établissement des bulletins et des déclarations sociales est assuré par votre gestionnaire de paie, votre expert-comptable ou le prestataire de paie que vous avez retenu, et reste sous votre responsabilité d’employeur.", "We prepare and check payroll input. Payslips and social filings are produced by your payroll administrator, chartered accountant or chosen payroll provider, and remain your responsibility as employer.")],
      [L("Donnez-vous du conseil en droit du travail ?", "Do you give employment law advice?"), L("Non. Les questions de droit du travail relèvent d’un avocat ou d’un professionnel habilité. Nous vous signalons les points qui méritent leur avis.", "No. Employment law questions are for a lawyer or authorised professional. We flag the points that deserve their opinion.")],
    ],
    frame: { title: L("Un cadre clair", "A clear framework"), text: L("Nous intervenons en assistance administrative. Les décisions RH, le choix des candidats, l’établissement des bulletins et des déclarations sociales, ainsi que le conseil juridique, restent de votre ressort ou de celui des professionnels habilités. Lorsque nous traitons des données personnelles pour votre compte, un accord de sous-traitance (article 28 du RGPD) encadre nos obligations.", "We provide administrative support. HR decisions, candidate selection, payslips and social filings, and legal advice remain with you or the authorised professionals. When we process personal data on your behalf, a data processing agreement (Article 28 GDPR) sets out our obligations."),
      we: [L("Collecte et contrôle des variables de paie", "Collecting and checking payroll variables"), L("Tenue des dossiers du personnel", "Keeping employee files"), L("Suivi des absences, congés et échéances", "Tracking absences, leave and deadlines"), L("Sourcing et préqualification des candidats", "Sourcing and screening candidates")],
      them: [L("Établissement des bulletins et de la DSN", "Producing payslips and the DSN"), L("Décisions RH et choix des candidats", "HR decisions and candidate selection"), L("Conseil en droit du travail", "Employment law advice"), L("Responsabilité d’employeur", "Responsibility as employer")] },
    related: ["relation-client", "data", "performance"],
  },
  // -------------------------------------------------------------------------
  {
    id: "relation-client", group: "bpo", photo: "contact",
    slug: L("relation-client-adv", "customer-service-sales-admin"),
    name: L("Relation client & administration des ventes", "Customer service & sales administration"),
    short: L("Appels et emails entrants, suivi des demandes et des commandes, réclamations, ADV et mise à jour du CRM.", "Inbound calls and emails, request and order follow-up, complaints, sales administration and CRM updates."),
    seoTitle: L("Externalisation relation client et ADV | CDO Consulting", "Outsourced customer service & sales admin | CDO Consulting"),
    seoDesc: L("Relation client externalisée en français : appels et emails entrants, suivi des commandes, réclamations, administration des ventes et mise à jour du CRM.", "Outsourced French-language customer service: inbound calls and emails, order follow-up, complaints, sales administration and CRM updates."),
    heroTitle: L("Vos clients reçoivent une réponse, et vos commerciaux retrouvent du temps", "Your customers get an answer, and your sales team gets time back"),
    heroLead: L("Un service client et une administration des ventes en français, tenus avec méthode : chaque demande est tracée, suivie et close.", "French-language customer service and sales administration, run with method: every request is logged, followed up and closed."),
    problem: [
      L("Un email sans réponse, une commande dont personne ne connaît le statut, une réclamation qui traîne : c’est souvent là qu’un client décide d’aller voir ailleurs. Et ce sont souvent vos commerciaux qui comblent les trous, au lieu de vendre.", "An unanswered email, an order nobody can track, a complaint that drags on: that is often where a customer decides to look elsewhere. And it is often your sales team filling the gaps instead of selling."),
      L("Nous prenons en charge ces échanges selon vos règles, avec votre ton, et nous vous rendons compte de l’activité.", "We handle these exchanges under your rules, in your tone, and report back on activity."),
    ],
    forWhom: [L("PME et ETI dont le service client est débordé", "SMEs and mid-sized companies with an overloaded customer service"), L("Équipes commerciales qui font trop d’administratif", "Sales teams doing too much admin"), L("E-commerçants et distributeurs", "E-retailers and distributors"), L("Entreprises qui veulent couvrir des horaires plus larges", "Companies wanting to cover longer hours")],
    offer: [
      { t: L("Relation client", "Customer service"), items: [
        L("Gestion des appels entrants", "Handling inbound calls"),
        L("Traitement des emails et des demandes écrites", "Handling emails and written requests"),
        L("Suivi des demandes clients jusqu’à leur clôture", "Following customer requests through to closure"),
        L("Gestion des réclamations selon vos procédures", "Handling complaints under your procedures"),
      ] },
      { t: L("Administration des ventes", "Sales administration"), items: [
        L("Saisie et suivi des commandes", "Order entry and follow-up"),
        L("Assistance ADV : confirmations, délais, documents commerciaux", "Sales admin support: confirmations, lead times, sales documents"),
        L("Mise à jour du CRM", "CRM updates"),
        L("Support administratif aux équipes commerciales", "Administrative support to sales teams"),
      ] },
      { t: L("Pilotage", "Monitoring"), items: [
        L("Reporting de l’activité : volumes, délais de réponse, motifs de contact", "Activity reporting: volumes, response times, contact reasons"),
        L("Remontée des irritants clients et propositions d’amélioration", "Reporting customer pain points and suggesting improvements"),
      ] },
    ],
    value: [
      { t: L("Des clients mieux servis", "Better-served customers"), d: L("Des réponses rapides, en français, dans votre ton.", "Quick answers, in French, in your tone.") },
      { t: L("Des commerciaux disponibles", "Available salespeople"), d: L("L’administratif ne leur prend plus leurs journées.", "Admin no longer eats up their days.") },
      { t: L("Rien ne se perd", "Nothing gets lost"), d: L("Chaque demande est tracée jusqu’à sa clôture.", "Every request is tracked to closure.") },
      { t: L("Une activité mesurée", "Measured activity"), d: L("Vous savez pourquoi vos clients vous contactent.", "You know why customers contact you.") },
    ],
    deliverables: [
      { t: L("Procédures de traitement", "Handling procedures"), d: L("Écrites avec vous au démarrage.", "Written with you at the start.") },
      { t: L("CRM à jour", "Up-to-date CRM"), d: L("Historique complet de chaque client.", "Full history for every customer.") },
      { t: L("Reporting d’activité", "Activity report"), d: L("Hebdomadaire ou mensuel.", "Weekly or monthly.") },
      { t: L("Synthèse des réclamations", "Complaints summary"), d: L("Causes et actions proposées.", "Causes and suggested actions.") },
    ],
    faq: [
      [L("Vos équipes parlent-elles français ?", "Does your team speak French?"), L("Oui. Les échanges avec vos clients se font en français, à l’écrit comme à l’oral, selon les règles de ton et les modèles de réponse convenus avec vous. L’anglais est possible si besoin.", "Yes. Exchanges with your customers are in French, written and spoken, following the tone rules and reply templates agreed with you. English is possible if needed.")],
      [L("Qui décide d’un geste commercial ?", "Who decides on a goodwill gesture?"), L("Vous. Nous appliquons les règles que vous fixez ; au-delà, la décision vous est remontée.", "You do. We apply the rules you set; beyond them, the decision is escalated to you.")],
    ],
    frame: null,
    related: ["achats", "rh", "performance"],
  },
  // -------------------------------------------------------------------------
  {
    id: "achats", group: "bpo", photo: "firm",
    slug: L("achats-approvisionnement", "procurement-supply"),
    name: L("Achats & approvisionnement", "Procurement & supply support"),
    short: L("Sourcing fournisseurs, demandes de devis, comparaison des offres, suivi des commandes, livraisons et factures.", "Supplier sourcing, requests for quotes, bid comparison, order, delivery and invoice follow-up."),
    seoTitle: L("Externalisation des achats et du sourcing | CDO Consulting", "Outsourced procurement & sourcing | CDO Consulting"),
    seoDesc: L("Assistance achats externalisée : recherche de fournisseurs, demandes de devis, comparaison des offres, suivi des commandes, livraisons, factures et reporting.", "Outsourced procurement support: supplier search, requests for quotes, bid comparison, order, delivery and invoice follow-up, and reporting."),
    heroTitle: L("Acheter mieux, sans y passer vos journées", "Buy better, without spending your days on it"),
    heroLead: L("Nous menons le travail de recherche, de consultation et de suivi ; vous gardez les décisions d’achat et les validations, selon vos délégations.", "We do the research, consultation and follow-up; you keep purchasing decisions and approvals, under your delegations."),
    problem: [
      L("Faute de temps, on recommande au même fournisseur, sans comparer. Les devis s’empilent sans tableau de comparaison, les livraisons ne sont suivies que lorsqu’elles manquent, et les écarts entre commande, livraison et facture se découvrent trop tard.", "For lack of time, people reorder from the same supplier without comparing. Quotes pile up without a comparison table, deliveries are only tracked when they go missing, and gaps between order, delivery and invoice are found too late."),
      L("Nous apportons la méthode et le temps nécessaires pour consulter, comparer et suivre, avec des comptes rendus clairs pour décider.", "We bring the method and time needed to consult, compare and follow up, with clear summaries to decide."),
    ],
    forWhom: [L("PME sans acheteur dédié", "SMEs without a dedicated buyer"), L("Directions qui veulent mettre leurs fournisseurs en concurrence", "Management wanting to put suppliers in competition"), L("Entreprises industrielles, de distribution ou de BTP", "Industrial, distribution or construction companies"), L("Services achats en surcharge", "Overloaded purchasing teams")],
    offer: [
      { t: L("Sourcing et consultation", "Sourcing and consultation"), items: [
        L("Recherche et qualification de fournisseurs", "Searching for and qualifying suppliers"),
        L("Demandes de devis et consultations fournisseurs", "Requests for quotes and supplier consultations"),
        L("Comparaison des offres et analyse des propositions", "Comparing bids and analysing proposals"),
      ] },
      { t: L("Suivi des commandes", "Order follow-up"), items: [
        L("Suivi administratif des commandes", "Administrative order follow-up"),
        L("Suivi des livraisons et relance des retards", "Tracking deliveries and chasing delays"),
        L("Suivi des factures fournisseurs et rapprochement commande, livraison, facture", "Supplier invoice follow-up and order-delivery-invoice matching"),
      ] },
      { t: L("Pilotage", "Monitoring"), items: [
        L("Reporting achats : volumes, fournisseurs, délais, écarts", "Purchasing reports: volumes, suppliers, lead times, gaps"),
        L("Assistance à la gestion des approvisionnements", "Support with supply management"),
      ] },
    ],
    value: [
      { t: L("Des achats comparés", "Compared purchases"), d: L("Chaque achat important s’appuie sur plusieurs offres.", "Every significant purchase is based on several bids.") },
      { t: L("Moins de ruptures", "Fewer stock-outs"), d: L("Les retards sont relancés avant de bloquer l’activité.", "Delays are chased before they stop operations.") },
      { t: L("Des factures justes", "Correct invoices"), d: L("Les écarts sont repérés avant le paiement.", "Gaps are caught before payment.") },
      { t: L("Des décisions éclairées", "Informed decisions"), d: L("Une synthèse claire au moment de choisir.", "A clear summary when it is time to choose.") },
    ],
    deliverables: [
      { t: L("Tableau comparatif des offres", "Bid comparison table"), d: L("Prix, délais, conditions, points d’attention.", "Price, lead time, terms, points of attention.") },
      { t: L("Fichier fournisseurs qualifié", "Qualified supplier file"), d: L("Coordonnées, conditions, historique.", "Contacts, terms, history.") },
      { t: L("Suivi des commandes et livraisons", "Order and delivery tracker"), d: L("Mis à jour en continu.", "Updated continuously.") },
      { t: L("Reporting achats", "Purchasing report"), d: L("Mensuel, avec les écarts relevés.", "Monthly, with gaps noted.") },
    ],
    faq: [
      [L("Pouvez-vous passer commande à notre place ?", "Can you place orders for us?"), L("Nous pouvons préparer et transmettre les commandes que vous avez validées. Les engagements financiers, les validations d’achat et les autorisations de paiement restent soumis à vos délégations de pouvoir et à vos procédures internes.", "We can prepare and send orders you have approved. Financial commitments, purchase approvals and payment authorisations remain subject to your delegations of authority and internal procedures.")],
    ],
    frame: { title: L("Vos délégations s’appliquent", "Your delegations apply"), text: L("Les validations d’achat, les engagements financiers et les autorisations de paiement restent soumis à vos délégations de pouvoir et à vos procédures internes. Nous préparons, comparons et suivons ; vous décidez.", "Purchase approvals, financial commitments and payment authorisations remain subject to your delegations of authority and internal procedures. We prepare, compare and follow up; you decide."),
      we: [L("Recherche et consultation des fournisseurs", "Supplier search and consultation"), L("Comparaison et analyse des offres", "Bid comparison and analysis"), L("Suivi des commandes, livraisons et factures", "Order, delivery and invoice follow-up"), L("Reporting achats", "Purchasing reports")],
      them: [L("Choix du fournisseur", "Choosing the supplier"), L("Validation des commandes et engagements", "Approving orders and commitments"), L("Autorisation des paiements", "Authorising payments"), L("Négociation finale, si vous le souhaitez", "Final negotiation, if you wish")] },
    related: ["admin-fin", "relation-client", "diagnostic"],
  },
];

export const OFFER = [...EXPERTISES, ...BPO];
export const offerById = Object.fromEntries(OFFER.map(s => [s.id, s]));
export { NOTE_REGULATED };
