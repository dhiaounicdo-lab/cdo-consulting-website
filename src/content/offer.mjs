// ---------------------------------------------------------------------------
// CDO Consulting — the offer: 4 areas of financial expertise + 4 outsourcing (BPO) lines.
// Every page answers the same questions: which problem, what we do, what you gain,
// what you receive, and (where relevant) what stays with you or with a regulated professional.
//
// Credibility rules for anyone editing this file:
//  • no client names, figures, years of experience, certifications or references;
//  • never present a regulated activity as ours (statutory audit, chartered accounting,
//    legal or employment-law advice, payroll filings in the client's name…).
// ---------------------------------------------------------------------------
import { L } from "./i18n.mjs";

// --------------------------------------------------------------- shared notes
const NOTE_REGULATED = L(
  "CDO Consulting est un cabinet de conseil et d’externalisation. Il n’est pas inscrit à l’Ordre des experts-comptables, n’exerce pas le commissariat aux comptes et ne délivre pas de conseil juridique. Les travaux comptables que nous réalisons (saisie, préparation de la TVA et des états financiers) sont validés par votre expert-comptable, qui en garde la responsabilité ; la certification des comptes et le conseil juridique restent à votre commissaire aux comptes et à votre avocat.",
  "CDO Consulting is a consulting and outsourcing firm. It is not registered with the French Ordre des experts-comptables, does not act as statutory auditor and does not give legal advice. The accounting work we do (entries, VAT and financial statement preparation) is validated by your chartered accountant, who keeps responsibility for it; statutory audit and legal advice stay with your auditor and your lawyer.",
);

// ===========================================================================
// 1. EXPERTISES
// ===========================================================================
export const EXPERTISES = [
  // -------------------------------------------------------------------------
  {
    id: "performance", group: "expertise", photo: "finance",
    slug: L("direction-financiere-performance", "finance-performance"),
    name: L("Direction financière & performance", "Finance leadership & performance"),
    short: L("DAF à temps partagé, contrôle de gestion, budget, trésorerie et tableaux de bord de direction.", "Part-time CFO, management control, budgeting, cash management and executive dashboards."),
    seoTitle: L("DAF externalisée et contrôle de gestion | CDO Consulting", "Outsourced CFO & management control | CDO Consulting"),
    seoDesc: L("DAF à temps partagé, contrôle de gestion externalisé, budget, prévisions de trésorerie et tableaux de bord pour PME et ETI françaises.", "Part-time CFO, outsourced management control, budgeting, cash forecasting and dashboards for French SMEs and mid-sized companies."),
    heroTitle: L("Piloter avec des chiffres que vous comprenez, au moment où vous en avez besoin", "Steer with figures you understand, when you need them"),
    heroLead: L("Une fonction financière de direction, sans recruter un DAF à plein temps : budget, trésorerie, marges, reporting et un interlocuteur qui prépare vos décisions avec vous.", "A senior finance function without hiring a full-time CFO: budget, cash, margins, reporting, and someone who prepares your decisions with you."),
    problem: [
      L("Beaucoup d’entreprises ont une comptabilité à jour et, pourtant, décident à l’aveugle. Les comptes disent ce qui s’est passé l’an dernier ; ils ne disent pas quelle activité gagne de l’argent aujourd’hui, combien de trésorerie il restera dans huit semaines, ni si l’année tient son budget.", "Many companies have up-to-date books and still decide in the dark. The accounts say what happened last year; they do not say which activity is making money today, how much cash will be left in eight weeks, or whether the year is on budget."),
      L("Recruter un directeur financier à temps plein n’est pas toujours justifié. Nous apportons ce regard de direction financière à la mesure de votre entreprise : quelques jours par mois, ou sur une période de transition.", "Hiring a full-time finance director is not always justified. We bring that senior finance perspective at the scale of your business: a few days a month, or for a transition period."),
    ],
    forWhom: [L("Dirigeants de PME et d’ETI", "Owners and executives of SMEs and mid-sized companies"), L("Entreprises sans DAF, ou entre deux recrutements", "Companies without a CFO, or between two hires"), L("Directions financières qui manquent de temps d’analyse", "Finance teams short on analysis time"), L("Groupes qui veulent un reporting homogène de leurs filiales", "Groups wanting consistent reporting from their subsidiaries")],
    offer: [
      { t: L("Direction financière externalisée", "Outsourced finance leadership"), items: [
        L("DAF à temps partagé : présence régulière, à distance et sur site selon les besoins", "Part-time CFO: regular involvement, remote and on site as needed"),
        L("Préparation des comités de direction et des échanges avec les associés", "Preparing management committees and discussions with shareholders"),
        L("Accompagnement à la prise de décision : investissement, recrutement, prix, financement", "Decision support: investment, hiring, pricing, financing"),
        L("Coordination avec votre expert-comptable, vos banques et vos conseils", "Coordination with your chartered accountant, banks and advisers"),
      ] },
      { t: L("Budget et prévisions", "Budget and forecasts"), items: [
        L("Élaboration budgétaire à partir de vos hypothèses, par activité ou par site", "Budget preparation from your assumptions, by activity or site"),
        L("Forecasts et révisions budgétaires en cours d’année", "In-year forecasts and budget revisions"),
        L("Analyse des écarts entre réel, budget et année précédente", "Variance analysis between actuals, budget and prior year"),
      ] },
      { t: L("Trésorerie et BFR", "Cash and working capital"), items: [
        L("Prévisionnel de trésorerie glissant, à la semaine ou au mois", "Rolling cash forecast, weekly or monthly"),
        L("Analyse du besoin en fonds de roulement : délais clients, fournisseurs, stocks", "Working capital analysis: customer and supplier terms, inventory"),
        L("Identification des tensions de trésorerie et des leviers disponibles", "Identifying cash pressure points and available levers"),
      ] },
      { t: L("Contrôle de gestion et performance", "Management control and performance"), items: [
        L("Analyse de rentabilité et des marges par activité, client, produit ou site", "Profitability and margin analysis by activity, customer, product or site"),
        L("Analyse des coûts et pistes d’optimisation", "Cost analysis and optimisation options"),
        L("Tableaux de bord de direction et indicateurs clés", "Executive dashboards and key indicators"),
        L("Reporting financier mensuel, livré à date fixe", "Monthly financial reporting, delivered on a fixed date"),
      ] },
    ],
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
    related: ["diagnostic", "data", "corporate"],
  },
  // -------------------------------------------------------------------------
  {
    id: "diagnostic", group: "expertise", photo: "quality",
    slug: L("audit-diagnostic-risques", "audit-diagnostic-risk"),
    name: L("Audit, diagnostic & risques", "Audit, diagnostics & risk advisory"),
    short: L("Diagnostic financier et organisationnel, revue des processus, contrôle interne et plans d’action.", "Financial and organisational diagnostics, process reviews, internal control and action plans."),
    seoTitle: L("Diagnostic financier et contrôle interne | CDO Consulting", "Financial diagnostics & internal control | CDO Consulting"),
    seoDesc: L("Diagnostic financier, diagnostic organisationnel, revue des procédures et du contrôle interne, analyse des risques et plans d’action pour PME.", "Financial and organisational diagnostics, procedure and internal control reviews, risk analysis and action plans for SMEs."),
    heroTitle: L("Comprendre ce qui ne tourne pas rond, avant que cela coûte cher", "Understand what isn’t working before it gets expensive"),
    heroLead: L("Un regard extérieur et structuré sur vos chiffres, vos processus et vos risques, avec des constats précis et un plan d’action que vous pouvez réellement mettre en œuvre.", "An outside, structured look at your figures, processes and risks, with precise findings and an action plan you can actually carry out."),
    problem: [
      L("Une marge qui s’érode sans explication, une trésorerie toujours tendue, des erreurs qui reviennent, des tâches faites deux fois ou pas du tout : ces signaux ont presque toujours une cause identifiable, dans les chiffres ou dans l’organisation.", "A margin eroding without explanation, cash always tight, recurring errors, tasks done twice or not at all: these signals almost always have an identifiable cause, in the figures or in the organisation."),
      L("Notre rôle est de la trouver, de la mesurer et de vous proposer des corrections réalistes. Nous travaillons à partir de vos données et d’entretiens avec vos équipes, sans jugement sur les personnes.", "Our job is to find it, measure it and propose realistic fixes. We work from your data and interviews with your teams, without judging individuals."),
    ],
    forWhom: [L("Dirigeants qui veulent un état des lieux objectif", "Leaders who want an objective assessment"), L("Entreprises en forte croissance ou en réorganisation", "Fast-growing or reorganising companies"), L("Repreneurs qui découvrent une entreprise", "Buyers getting to know a business"), L("Directions financières qui veulent renforcer leurs contrôles", "Finance teams wanting stronger controls")],
    offer: [
      { t: L("Diagnostic financier", "Financial diagnostics"), items: [
        L("Analyse des états financiers et des soldes intermédiaires de gestion", "Analysis of financial statements and intermediate management balances"),
        L("Structure des coûts, rentabilité, trésorerie et BFR", "Cost structure, profitability, cash and working capital"),
        L("Analyse par ratios et comparaison dans le temps", "Ratio analysis and comparison over time"),
      ] },
      { t: L("Diagnostic organisationnel et processus", "Organisational and process diagnostics"), items: [
        L("Cartographie et analyse des processus (achats, ventes, paie, trésorerie, clôture)", "Mapping and analysing processes (purchasing, sales, payroll, treasury, closing)"),
        L("Analyse des procédures internes et des circuits de validation", "Review of internal procedures and approval circuits"),
        L("Identification des dysfonctionnements, doublons et pertes de temps", "Identifying malfunctions, duplication and lost time"),
      ] },
      { t: L("Contrôle interne et risques", "Internal control and risk"), items: [
        L("Évaluation du contrôle interne : séparation des tâches, autorisations, traçabilité", "Internal control assessment: segregation of duties, authorisations, traceability"),
        L("Identification et hiérarchisation des risques financiers et opérationnels", "Identifying and prioritising financial and operational risks"),
        L("Audit opérationnel contractuel sur un périmètre défini", "Contractual operational review on a defined scope"),
      ] },
      { t: L("Plan d’action", "Action plan"), items: [
        L("Recommandations priorisées, chiffrées quand c’est possible", "Prioritised recommendations, quantified where possible"),
        L("Accompagnement à la mise en œuvre et suivi des actions", "Support with implementation and follow-up of actions"),
      ] },
    ],
    value: [
      { t: L("Des constats précis", "Precise findings"), d: L("Des causes identifiées et documentées, pas des impressions.", "Causes identified and documented, not impressions.") },
      { t: L("Des priorités claires", "Clear priorities"), d: L("Ce qu’il faut corriger d’abord, selon l’enjeu et l’effort.", "What to fix first, by stake and effort.") },
      { t: L("Moins de risques", "Lower risk"), d: L("Des contrôles adaptés à votre taille, ni trop lourds ni absents.", "Controls suited to your size, neither too heavy nor missing.") },
      { t: L("Un plan réaliste", "A realistic plan"), d: L("Des actions que vos équipes peuvent porter.", "Actions your teams can carry.") },
    ],
    deliverables: [
      { t: L("Rapport de diagnostic", "Diagnostic report"), d: L("Constats, analyses chiffrées, causes.", "Findings, quantified analysis, causes.") },
      { t: L("Cartographie des risques", "Risk map"), d: L("Risques hiérarchisés par probabilité et impact.", "Risks ranked by likelihood and impact.") },
      { t: L("Schémas de processus", "Process maps"), d: L("L’existant, et l’organisation cible proposée.", "Current state, and the proposed target organisation.") },
      { t: L("Plan d’action", "Action plan"), d: L("Responsables, échéances, indicateurs de suivi.", "Owners, deadlines, tracking indicators.") },
    ],
    faq: [
      [L("Faites-vous du commissariat aux comptes ?", "Do you act as statutory auditor?"), L("Non. Nos missions d’audit opérationnel et de diagnostic sont des missions de conseil, définies par contrat. Elles ne constituent pas une certification des comptes, qui relève exclusivement d’un commissaire aux comptes.", "No. Our operational reviews and diagnostics are consulting engagements defined by contract. They are not an audit opinion on the accounts, which only a statutory auditor can provide.")],
      [L("Combien de temps dure un diagnostic ?", "How long does a diagnostic take?"), L("Cela dépend du périmètre et de la disponibilité des informations. La durée et le calendrier sont précisés dans la proposition, après un premier échange.", "It depends on the scope and how readily information is available. Duration and timetable are set out in the proposal, after a first discussion.")],
    ],
    frame: { title: L("Conseil, pas certification", "Consulting, not certification"), text: L("Nos audits opérationnels, diagnostics et revues de contrôle interne sont des missions contractuelles de conseil. Ils ne se substituent ni à la certification des comptes par un commissaire aux comptes, ni aux missions réservées aux experts-comptables.", "Our operational reviews, diagnostics and internal control reviews are contractual consulting engagements. They replace neither an audit opinion by a statutory auditor nor engagements reserved to chartered accountants.") },
    related: ["performance", "corporate", "admin-fin"],
  },
  // -------------------------------------------------------------------------
  {
    id: "corporate", group: "expertise", photo: "consulting",
    slug: L("corporate-finance", "corporate-finance"),
    name: L("Corporate finance & ingénierie financière", "Corporate finance & financial engineering"),
    short: L("Business plans, études de faisabilité, modélisation, valorisation, financement et croissance externe.", "Business plans, feasibility studies, modelling, valuation, financing and acquisitions."),
    seoTitle: L("Business plan, valorisation et financement | CDO Consulting", "Business plans, valuation & financing | CDO Consulting"),
    seoDesc: L("Business plan, étude de faisabilité, modélisation financière, valorisation d’entreprise, plan de financement et due diligence financière.", "Business plans, feasibility studies, financial modelling, business valuation, financing plans and financial due diligence."),
    heroTitle: L("Des projets chiffrés avec rigueur, et défendables devant ceux qui financent", "Projects costed rigorously, and defensible in front of those who fund them"),
    heroLead: L("Création, investissement, acquisition, levée de fonds ou restructuration : nous construisons les modèles, testons les hypothèses et préparons les dossiers qui vous permettent de décider et de convaincre.", "Launch, investment, acquisition, fundraising or restructuring: we build the models, test the assumptions and prepare the files that help you decide and convince."),
    problem: [
      L("Un projet peut être excellent et mal présenté. Les banques, les investisseurs et les associés attendent des hypothèses justifiées, des scénarios, une capacité de remboursement démontrée. Un tableur construit dans l’urgence ne résiste pas à leurs questions.", "A project can be excellent and poorly presented. Banks, investors and partners expect justified assumptions, scenarios and a demonstrated ability to repay. A spreadsheet built in a rush does not survive their questions."),
      L("Nous vous aidons à structurer le raisonnement financier de votre projet, à en mesurer les risques et à le présenter avec des chiffres cohérents d’un bout à l’autre.", "We help you structure the financial logic of your project, measure its risks and present it with figures that are consistent from start to finish."),
    ],
    forWhom: [L("Créateurs et repreneurs d’entreprise", "Founders and business buyers"), L("PME qui investissent ou se développent", "SMEs investing or expanding"), L("Entreprises en recherche de financement", "Companies seeking financing"), L("Dirigeants qui préparent une cession ou une acquisition", "Leaders preparing a sale or acquisition")],
    offer: [
      { t: L("Business plan et faisabilité", "Business plan and feasibility"), items: [
        L("Business plan chiffré : compte de résultat, bilan et trésorerie prévisionnels", "Costed business plan: forecast P&L, balance sheet and cash flow"),
        L("Étude de faisabilité et de rentabilité d’un projet", "Feasibility and profitability study of a project"),
        L("Analyse du seuil de rentabilité", "Break-even analysis"),
      ] },
      { t: L("Modélisation et scénarios", "Modelling and scenarios"), items: [
        L("Modèle financier paramétrable, documenté et contrôlé", "Configurable financial model, documented and checked"),
        L("Scénarios et analyses de sensibilité sur les hypothèses clés", "Scenarios and sensitivity analysis on key assumptions"),
        L("Analyse de la rentabilité des investissements (VAN, TRI, délai de retour)", "Investment appraisal (NPV, IRR, payback)"),
      ] },
      { t: L("Valorisation et opérations", "Valuation and transactions"), items: [
        L("Valorisation d’entreprise par plusieurs méthodes, avec leurs limites", "Business valuation using several methods, with their limits"),
        L("Due diligence financière dans le cadre d’une acquisition", "Financial due diligence for an acquisition"),
        L("Accompagnement aux opérations de croissance externe, aux côtés de vos conseils juridiques", "Support on acquisitions, alongside your legal advisers"),
      ] },
      { t: L("Financement et restructuration", "Financing and restructuring"), items: [
        L("Plan de financement et analyse de la capacité d’endettement", "Financing plan and debt capacity analysis"),
        L("Préparation des dossiers pour les banques et les investisseurs", "Preparing files for banks and investors"),
        L("Restructuration financière : diagnostic, scénarios et plan de retournement chiffré", "Financial restructuring: diagnostics, scenarios and a costed turnaround plan"),
      ] },
    ],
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
    frame: { title: L("Le bon professionnel au bon endroit", "The right professional in the right place"), text: L("Nos travaux d’ingénierie financière sont des missions de conseil. Les actes juridiques (protocoles, garanties, statuts) relèvent de vos avocats ; les procédures collectives et amiables, des professionnels désignés par la loi. Nous travaillons à leurs côtés.", "Our financial engineering work is consulting. Legal documents (agreements, warranties, articles) are for your lawyers; insolvency and pre-insolvency procedures are for the professionals designated by law. We work alongside them.") },
    related: ["performance", "diagnostic", "data"],
  },
  // -------------------------------------------------------------------------
  {
    id: "data", group: "expertise", photo: "remote",
    slug: L("data-analytics-digitalisation", "data-analytics-digital-finance"),
    name: L("Data analytics & digitalisation financière", "Data analytics & digital finance"),
    short: L("Tableaux de bord Power BI, automatisation Excel et Power Query, fiabilisation des données financières.", "Power BI dashboards, Excel and Power Query automation, reliable financial data."),
    seoTitle: L("Tableaux de bord Power BI et reporting | CDO Consulting", "Power BI dashboards & finance reporting | CDO Consulting"),
    seoDesc: L("Tableaux de bord Power BI, automatisation du reporting financier avec Excel, Power Query et DAX, fiabilisation des données et digitalisation des processus.", "Power BI dashboards, finance reporting automation with Excel, Power Query and DAX, reliable data and digitised finance processes."),
    heroTitle: L("Moins de copier-coller, plus de temps pour analyser", "Less copy-paste, more time to analyse"),
    heroLead: L("Nous automatisons votre reporting et construisons des tableaux de bord fiables avec les outils que vous avez déjà : Excel, Power Query, Power BI.", "We automate your reporting and build reliable dashboards with the tools you already have: Excel, Power Query, Power BI."),
    problem: [
      L("Dans beaucoup de directions financières, le reporting mensuel prend des jours : extractions, retraitements à la main, fichiers qui se contredisent. Le temps passé à produire les chiffres est pris sur le temps passé à les comprendre.", "In many finance teams, monthly reporting takes days: exports, manual adjustments, files that contradict each other. Time spent producing the figures is taken from time spent understanding them."),
      L("Nous ne sommes pas un éditeur de logiciel. Nous sommes des financiers qui maîtrisent ces outils : nous partons de vos questions de gestion, puis nous construisons le circuit de données qui y répond automatiquement.", "We are not a software vendor. We are finance people who master these tools: we start from your management questions, then build the data flow that answers them automatically."),
    ],
    forWhom: [L("Directions financières qui passent trop de temps sur le reporting", "Finance teams spending too long on reporting"), L("Dirigeants qui veulent un tableau de bord fiable", "Leaders wanting a reliable dashboard"), L("Entreprises multi-sites ou multi-activités", "Multi-site or multi-activity companies"), L("Équipes qui veulent monter en compétence sur Excel et Power BI", "Teams wanting to build Excel and Power BI skills")],
    offer: [
      { t: L("Tableaux de bord", "Dashboards"), items: [
        L("Conception de tableaux de bord Power BI : indicateurs, axes d’analyse, navigation", "Designing Power BI dashboards: indicators, analysis axes, navigation"),
        L("Modèle de données et mesures DAX documentés", "Documented data model and DAX measures"),
        L("Tableaux de bord de direction, commerciaux, RH ou opérationnels", "Executive, sales, HR or operational dashboards"),
      ] },
      { t: L("Automatisation du reporting", "Reporting automation"), items: [
        L("Automatisation Excel et Power Query : imports, nettoyage, consolidation", "Excel and Power Query automation: imports, cleaning, consolidation"),
        L("Reporting mensuel produit en quelques actions au lieu de plusieurs jours", "Monthly reporting produced in a few steps instead of several days"),
        L("Modèles financiers et fichiers de pilotage robustes et contrôlés", "Robust, checked financial models and steering files"),
      ] },
      { t: L("Données et processus", "Data and processes"), items: [
        L("Fiabilisation des données : référentiels, contrôles de cohérence, rapprochements", "Data reliability: master data, consistency checks, reconciliations"),
        L("Analyse de données financières pour répondre à une question précise", "Financial data analysis to answer a specific question"),
        L("Digitalisation des processus financiers et amélioration des outils de pilotage", "Digitising finance processes and improving steering tools"),
      ] },
      { t: L("Transmission", "Knowledge transfer"), items: [
        L("Documentation des fichiers et des modèles livrés", "Documentation of delivered files and models"),
        L("Formation de vos équipes à Excel et Power BI, sur vos propres données", "Training your teams on Excel and Power BI, using your own data"),
      ] },
    ],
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
    related: ["performance", "admin-fin", "diagnostic"],
  },
];

// ===========================================================================
// 2. OUTSOURCING (BPO)
// ===========================================================================
export const BPO = [
  // -------------------------------------------------------------------------
  {
    id: "admin-fin", group: "bpo", photo: "compta",
    slug: L("finance-comptabilite-administration", "finance-accounting-admin"),
    name: L("Finance, comptabilité & gestion administrative", "Finance, accounting & administrative support"),
    short: L("Saisie comptable, rapprochements, préparation de la TVA et des états financiers, suivi clients et fournisseurs.", "Bookkeeping entries, reconciliations, VAT return and financial statement preparation, receivables and payables follow-up."),
    seoTitle: L("Externalisation administrative & financière | CDO Consulting", "Outsourced finance & admin support | CDO Consulting"),
    seoDesc: L("Production comptable externalisée : saisie, rapprochements, préparation de la TVA et des états financiers, validés par votre expert-comptable.", "Outsourced accounting production: entries, reconciliations, VAT and financial statement preparation, validated by your chartered accountant."),
    heroTitle: L("Un back-office financier tenu, sans alourdir votre équipe", "A well-run finance back office, without growing your team"),
    heroLead: L("Nous réalisons la production comptable et administrative, de la saisie à la préparation des états financiers. La validation reste à votre entreprise et à votre expert-comptable.", "We handle accounting and administrative production, from entries to preparing the financial statements. Validation stays with your company and your chartered accountant."),
    problem: [
      L("Les pièces arrivent en désordre, les relances clients prennent du retard, les rapprochements attendent la fin du mois et la clôture se prépare dans l’urgence. Ce ne sont pas des tâches compliquées, mais elles demandent de la régularité, et c’est souvent ce qui manque.", "Documents arrive in a mess, customer reminders fall behind, reconciliations wait for month-end and the close is prepared in a rush. These are not complicated tasks, but they need regularity, and that is often what is missing."),
      L("Nous assurons cette régularité : saisie au fil de l’eau, rapprochements, préparation de la TVA et des états financiers. Votre expert-comptable n’a plus qu’à revoir, valider et signer, sur des éléments complets et contrôlés.", "We provide that regularity: entries as documents arrive, reconciliations, VAT and financial statement preparation. Your chartered accountant reviews, validates and signs, working from complete and checked information."),
    ],
    forWhom: [L("PME dont l’équipe administrative est saturée", "SMEs whose admin team is overloaded"), L("Directions financières qui veulent se recentrer sur l’analyse", "Finance teams wanting to refocus on analysis"), L("Cabinets d’expertise comptable en période de forte activité", "Accounting firms in peak periods"), L("Filiales de groupes à organiser à distance", "Group subsidiaries to organise remotely")],
    offer: [
      { t: L("Comptabilité et fiscalité", "Accounting and tax"), items: [
        L("Saisie comptable des pièces : achats, ventes, banque", "Bookkeeping entries: purchases, sales, bank"),
        L("Préparation des déclarations de TVA", "Preparing VAT returns"),
        L("Préparation des états financiers et du dossier de clôture", "Preparing financial statements and the closing file"),
        L("Validation finale par votre entreprise et votre expert-comptable", "Final validation by your company and your chartered accountant"),
      ] },
      { t: L("Pièces et documents", "Documents"), items: [
        L("Réception, traitement et classement des pièces", "Receiving, processing and filing documents"),
        L("Gestion documentaire et archivage organisé", "Document management and organised archiving"),
        L("Contrôle de complétude et de cohérence des données", "Completeness and consistency checks on data"),
      ] },
      { t: L("Clients et fournisseurs", "Customers and suppliers"), items: [
        L("Suivi des comptes clients : échéances, relances, encaissements", "Customer account follow-up: due dates, reminders, receipts"),
        L("Suivi des comptes fournisseurs et des règlements", "Supplier account and payment follow-up"),
        L("Préparation et contrôle des rapprochements", "Preparing and checking reconciliations"),
      ] },
      { t: L("Échéances, clôture et reporting", "Deadlines, closing and reporting"), items: [
        L("Suivi des échéances administratives et financières", "Tracking administrative and financial deadlines"),
        L("Assistance aux travaux de clôture : listes, justificatifs, préparation des dossiers", "Closing support: lists, supporting documents, file preparation"),
        L("Préparation des éléments de reporting", "Preparing reporting data"),
        L("Support administratif aux équipes financières", "Administrative support to finance teams"),
      ] },
    ],
    value: [
      { t: L("Une équipe soulagée", "A relieved team"), d: L("Vos collaborateurs se concentrent sur ce qui demande leur jugement.", "Your staff focus on what needs their judgement.") },
      { t: L("Des encaissements plus rapides", "Faster collections"), d: L("Des relances régulières plutôt qu’en fin de trimestre.", "Regular reminders rather than at quarter-end.") },
      { t: L("Des clôtures préparées", "Prepared closings"), d: L("Les éléments sont prêts avant la date, pas après.", "Information is ready before the date, not after.") },
      { t: L("Une capacité ajustable", "Adjustable capacity"), d: L("Plus de renfort en période haute, moins le reste de l’année.", "More support in busy periods, less the rest of the year.") },
    ],
    deliverables: [
      { t: L("Comptabilité à jour", "Up-to-date books"), d: L("Saisie et rapprochements tenus au rythme convenu, prêts à être revus.", "Entries and reconciliations kept up to date, ready for review.") },
      { t: L("Déclarations de TVA préparées", "Prepared VAT returns"), d: L("Avec le détail du calcul, avant validation.", "With the calculation detail, before validation.") },
      { t: L("États financiers préparés", "Prepared financial statements"), d: L("Bilan, compte de résultat et dossier de clôture, pour revue et signature.", "Balance sheet, income statement and closing file, for review and signature.") },
      { t: L("Pièces classées et contrôlées", "Filed and checked documents"), d: L("Selon une arborescence convenue.", "In an agreed structure.") },
      { t: L("État des encours clients et fournisseurs", "Receivables and payables status"), d: L("Avec les actions en cours.", "With actions under way.") },
      { t: L("Rapprochements préparés", "Prepared reconciliations"), d: L("Écarts identifiés et documentés.", "Differences identified and documented.") },
      { t: L("Calendrier des échéances", "Deadline calendar"), d: L("Partagé et tenu à jour.", "Shared and kept up to date.") },
    ],
    faq: [
      [L("Tenez-vous notre comptabilité ?", "Do you keep our books?"), L("Nous réalisons l’ensemble des travaux : saisie comptable, rapprochements, préparation des déclarations de TVA et des états financiers. La validation, elle, ne nous appartient pas : CDO Consulting n’étant pas inscrit à l’Ordre des experts-comptables, ces travaux sont revus et validés par votre expert-comptable, qui en garde la responsabilité professionnelle, et les comptes sont arrêtés par votre direction. Aucune déclaration n’est transmise sans cette validation.", "We do all the work: bookkeeping entries, reconciliations, preparing VAT returns and financial statements. Validation is not ours: as CDO Consulting is not registered with the French Ordre des experts-comptables, this work is reviewed and validated by your chartered accountant, who keeps professional responsibility for it, and the accounts are approved by your management. No return is filed without that validation.")],
      [L("Et si nous n’avons pas d’expert-comptable ?", "What if we have no chartered accountant?"), L("La validation et la signature des comptes et des déclarations doivent rester à un expert-comptable inscrit. Si vous n’en avez pas, nous pouvons travailler avec celui que vous choisirez ; nous lui remettons des travaux prêts à être revus.", "Validation and signature of the accounts and returns must stay with a registered chartered accountant. If you do not have one, we can work with the one you choose; we hand them work that is ready for review.")],
      [L("Travaillez-vous dans nos outils ?", "Do you work in our tools?"), L("De préférence, oui, avec des accès nominatifs limités à la mission. L’organisation est fixée lors du démarrage.", "Preferably, yes, with named access limited to the engagement. The set-up is agreed at the start.")],
    ],
    frame: { title: L("Nous produisons, vous validez", "We produce, you validate"), text: L("Nous réalisons le travail comptable de bout en bout. La validation, la signature et la responsabilité professionnelle restent à votre entreprise et à votre expert-comptable, comme l’exige la réglementation française.", "We carry out the accounting work end to end. Validation, signature and professional responsibility stay with your company and your chartered accountant, as French regulations require."),
      we: [L("Saisie comptable et rapprochements bancaires", "Bookkeeping entries and bank reconciliations"), L("Préparation des déclarations de TVA", "Preparing VAT returns"), L("Préparation des états financiers et du dossier de clôture", "Preparing financial statements and the closing file"), L("Suivi clients, fournisseurs et échéances", "Customer, supplier and deadline follow-up")],
      them: [L("Revue et validation des travaux par votre expert-comptable", "Review and validation of the work by your chartered accountant"), L("Validation et transmission des déclarations de TVA", "Approving and filing VAT returns"), L("Arrêté des comptes annuels par votre direction", "Approval of the annual accounts by your management"), L("Validation des paiements, selon vos délégations", "Approving payments, under your delegations")] },
    related: ["performance", "achats", "data"],
  },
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
    related: ["admin-fin", "relation-client", "performance"],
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
    related: ["achats", "admin-fin", "rh"],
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
