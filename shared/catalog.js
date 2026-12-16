// ---------------------------------------------------------------------------
// Service catalogue — single source of truth for the list of services, used by:
//   • the service area pages   (src/content/offer.mjs → src/templates/site.mjs)
//   • the contact form         (shared/contact-schema.js, in the browser and on the server)
// Item ids are stored with each request: never reuse or rename an existing id.
// Wording: describe what is really done. Regulated work (statutory audit, keeping or certifying
// accounts, tax or legal advice…) is never listed as a service.
// ---------------------------------------------------------------------------
const i = (id, fr, en) => ({ v: id, fr, en });
const g = (id, fr, en, items, extra = {}) => ({ id, fr, en, items, ...extra });

export const CATALOG = {
  // ------------------------------------------------------------------ 1
  "admin-fin": [
    g("equipes", "Appui aux équipes financières", "Support for finance teams", [
      i("fin-appui", "Assistance aux directions financières et aux équipes comptables", "Support for finance departments and accounting teams"),
      i("fin-processus", "Organisation et optimisation des processus financiers", "Organising and improving finance processes"),
      i("fin-procedures", "Structuration des procédures administratives et financières", "Structuring administrative and finance procedures"),
    ]),
    g("analyse", "Analyse et fiabilité des données", "Data analysis and reliability", [
      i("fin-coherence", "Analyse et contrôle de cohérence des données financières", "Analysis and consistency checks on financial data"),
      i("fin-balances", "Analyse des balances générales et auxiliaires", "Analysis of general and subsidiary trial balances"),
      i("fin-tiers", "Analyse des comptes de tiers et des comptes financiers", "Analysis of third-party and financial accounts"),
      i("fin-fiabilite", "Amélioration de la fiabilité des données financières", "Improving the reliability of financial data"),
    ]),
    g("rapprochements", "Rapprochements et suivi", "Reconciliations and follow-up", [
      i("fin-rapprochements", "Assistance aux rapprochements clients, fournisseurs et bancaires", "Support with customer, supplier and bank reconciliations"),
      i("fin-ecarts", "Analyse des soldes non lettrés et des écarts", "Analysis of unmatched balances and differences"),
      i("fin-echeances", "Suivi des factures, des règlements et des échéances", "Tracking invoices, payments and due dates"),
    ]),
    g("cloture", "Préparation des clôtures", "Closing preparation", [
      i("fin-cloture-dossiers", "Préparation documentaire des dossiers de clôture", "Preparing the documents for closing files"),
      i("fin-cloture-orga", "Assistance à l’organisation des travaux de clôture", "Support with organising the closing process"),
    ]),
  ],
  // ------------------------------------------------------------------ 2
  corporate: [
    g("plan", "Business plan et modélisation", "Business plans and modelling", [
      i("cf-business-plan", "Élaboration de business plans", "Preparing business plans"),
      i("cf-modelisation", "Modélisation financière", "Financial modelling"),
      i("cf-trois-etats", "Modèles à trois états : compte de résultat, bilan et flux de trésorerie", "Three-statement models: income statement, balance sheet and cash flow"),
      i("cf-faisabilite", "Études de faisabilité financière et économique", "Financial and economic feasibility studies"),
      i("cf-sensibilite", "Seuil de rentabilité et analyses de sensibilité", "Break-even and sensitivity analysis"),
    ]),
    g("valeur", "Évaluation et investissements", "Valuation and investments", [
      i("cf-evaluation", "Évaluation financière des entreprises et des projets", "Financial valuation of companies and projects"),
      i("cf-rentabilite", "Analyse de rentabilité des investissements (VAN, TRI, délai de retour)", "Investment appraisal (NPV, IRR, payback)"),
      i("cf-roi", "Calcul et analyse du ROI", "ROI calculation and analysis"),
      i("cf-creation-valeur", "Analyse de la création de valeur", "Value creation analysis"),
    ]),
    g("financement", "Financement", "Financing", [
      i("cf-endettement", "Analyse de la capacité d’endettement", "Debt capacity analysis"),
      i("cf-besoins", "Étude des besoins de financement", "Assessing financing needs"),
      i("cf-financement", "Préparation financière des opérations de financement", "Financial preparation of financing operations"),
      i("cf-investisseurs", "Assistance à la préparation des dossiers investisseurs", "Support with preparing investor files"),
    ]),
    g("operations", "Acquisitions et restructuration", "Acquisitions and restructuring", [
      i("cf-ma", "Assistance financière aux opérations de fusion-acquisition", "Financial support for mergers and acquisitions"),
      i("cf-due-diligence", "Financial Due Diligence Advisory", "Financial due diligence advisory"),
      i("cf-preacquisition", "Analyse financière préalable aux acquisitions", "Pre-acquisition financial analysis"),
      i("cf-restructuration", "Accompagnement financier des opérations de restructuration", "Financial support for restructuring"),
    ]),
    g("croissance", "Croissance et développement", "Growth and development", [
      i("cf-scenarios", "Analyse des scénarios de croissance", "Growth scenario analysis"),
      i("cf-expansion", "Études de développement et d’expansion", "Development and expansion studies"),
    ]),
  ],
  // ------------------------------------------------------------------ 3
  performance: [
    g("daf", "Direction financière externalisée", "Outsourced finance leadership", [
      i("pf-daf", "DAF à temps partagé, à distance et sur site selon les besoins", "Part-time CFO, remote and on site as needed"),
      i("pf-comites", "Préparation des comités de direction et des échanges avec les associés", "Preparing management committees and shareholder discussions"),
      i("pf-directions", "Accompagnement des directions dans le pilotage de la performance", "Helping management steer performance"),
    ]),
    g("budget", "Budget, prévisions et FP&A", "Budgets, forecasts and FP&A", [
      i("pf-budget", "Élaboration des budgets annuels", "Preparing annual budgets"),
      i("pf-previsions", "Construction des prévisions financières", "Building financial forecasts"),
      i("pf-rolling", "Rolling Forecast : prévisions glissantes", "Rolling forecasts"),
      i("pf-fpa", "Financial Planning & Analysis (FP&A)", "Financial planning & analysis (FP&A)"),
      i("pf-ecarts", "Analyse des écarts entre réalisé et budget", "Variance analysis between actuals and budget"),
    ]),
    g("couts", "Coûts, marges et rentabilité", "Costs, margins and profitability", [
      i("pf-marges", "Analyse des coûts et des marges", "Cost and margin analysis"),
      i("pf-revient", "Calcul des coûts de revient", "Cost price calculation"),
      i("pf-rentabilite", "Rentabilité par produit, activité, client ou département", "Profitability by product, activity, customer or department"),
      i("pf-optimisation", "Optimisation des coûts", "Cost optimisation"),
    ]),
    g("reporting", "Tableaux de bord et reporting", "Dashboards and reporting", [
      i("pf-tableaux", "Élaboration des tableaux de bord de gestion", "Building management dashboards"),
      i("pf-kpi", "Définition et suivi des KPI financiers et opérationnels", "Defining and tracking financial and operational KPIs"),
      i("pf-reporting", "Reporting financier et managérial", "Financial and management reporting"),
      i("pf-systeme", "Mise en place de systèmes de reporting périodique", "Setting up periodic reporting systems"),
      i("pf-commercial", "Analyse de la performance commerciale", "Sales performance analysis"),
      i("pf-productivite", "Suivi des indicateurs de productivité", "Tracking productivity indicators"),
    ]),
  ],
  // ------------------------------------------------------------------ 4
  diagnostic: [
    g("risques", "Gestion des risques et contrôle interne", "Risk management & internal control", [
      i("rg-cartographie", "Cartographie des risques", "Risk mapping"),
      i("rg-risques-op", "Identification et évaluation des risques opérationnels", "Identifying and assessing operational risks"),
      i("rg-diagnostic-ci", "Diagnostic du dispositif de contrôle interne", "Internal control diagnostics"),
      i("rg-conception", "Conception et amélioration des dispositifs de contrôle", "Designing and improving controls"),
      i("rg-validation", "Analyse des processus et des circuits de validation", "Reviewing processes and approval circuits"),
      i("rg-separation", "Séparation des fonctions et des responsabilités", "Segregation of duties and responsibilities"),
      i("rg-procedures", "Élaboration des procédures internes", "Writing internal procedures"),
      i("rg-politiques", "Mise en place de politiques et référentiels de contrôle", "Setting up control policies and frameworks"),
      i("rg-anomalies", "Identification des anomalies et des zones de vulnérabilité", "Identifying anomalies and areas of vulnerability"),
      i("rg-fraude", "Prévention des risques de fraude", "Fraud risk prevention"),
      i("rg-gouvernance", "Amélioration de la gouvernance", "Improving governance"),
      i("rg-pca", "Accompagnement à la mise en place de plans de continuité d’activité", "Support with business continuity plans"),
    ], { introFr: "Des contrôles adaptés à votre taille, qui protègent l’entreprise sans la ralentir.", introEn: "Controls suited to your size, protecting the business without slowing it down.",
      noteFr: "Missions de conseil : elles ne constituent ni un audit légal, ni une certification.", noteEn: "Consulting engagements: they are neither a statutory audit nor a certification." }),
    g("tresorerie", "Trésorerie et besoin en fonds de roulement", "Treasury & working capital", [
      i("tr-previsions", "Élaboration des prévisions de trésorerie", "Preparing cash forecasts"),
      i("tr-flux", "Analyse des flux de trésorerie", "Cash flow analysis"),
      i("tr-bfr", "Analyse du besoin en fonds de roulement (BFR)", "Working capital requirement analysis"),
      i("tr-fr", "Analyse du fonds de roulement (FR)", "Analysis of net working capital"),
      i("tr-nette", "Analyse de la trésorerie nette", "Net cash position analysis"),
      i("tr-cycle", "Optimisation du cycle d’exploitation", "Improving the operating cycle"),
      i("tr-encaissements", "Suivi des encaissements et des décaissements", "Tracking receipts and payments"),
      i("tr-delais", "Analyse des délais clients et fournisseurs", "Analysing customer and supplier payment terms"),
      i("tr-conditions", "Optimisation des conditions de paiement", "Improving payment terms"),
      i("tr-court-terme", "Analyse des besoins de financement à court terme", "Assessing short-term financing needs"),
      i("tr-cash", "Amélioration de la gestion du cash", "Improving cash management"),
    ], { introFr: "Savoir combien il restera en caisse, et agir avant que la tension n’arrive.", introEn: "Know how much cash will be left, and act before pressure builds." }),
    g("strategie", "Stratégie et conseil en gestion d’entreprise", "Strategy & business consulting", [
      i("st-diagnostic", "Diagnostic stratégique et organisationnel", "Strategic and organisational diagnostics"),
      i("st-marche", "Études de marché et analyses sectorielles", "Market studies and sector analysis"),
      i("st-plan", "Élaboration de plans stratégiques", "Preparing strategic plans"),
      i("st-modele", "Optimisation des modèles économiques", "Improving business models"),
      i("st-creation", "Accompagnement à la création et au développement d’entreprise", "Support with starting and developing a business"),
      i("st-croissance", "Stratégie de croissance et d’expansion", "Growth and expansion strategy"),
      i("st-projets", "Analyse de la rentabilité des projets", "Project profitability analysis"),
      i("st-processus", "Réorganisation des processus", "Process reorganisation"),
      i("st-transformation", "Accompagnement à la transformation organisationnelle", "Support with organisational change"),
      i("st-management", "Conseil en management et en gestion", "Management consulting"),
    ], { introFr: "Choisir une direction, puis organiser l’entreprise pour la suivre.", introEn: "Choose a direction, then organise the company to follow it." }),
  ],
  // ------------------------------------------------------------------ 5
  data: [
    g("digital", "Transformation digitale et data analytics", "Digital transformation & data analytics", [
      i("dg-powerbi", "Création de tableaux de bord Power BI", "Building Power BI dashboards"),
      i("dg-reporting", "Automatisation du reporting", "Reporting automation"),
      i("dg-excel", "Développement d’outils Excel avancés", "Developing advanced Excel tools"),
      i("dg-vba", "Développement de solutions VBA", "Developing VBA solutions"),
      i("dg-visualisation", "Analyse et visualisation des données", "Data analysis and visualisation"),
      i("dg-processus", "Digitalisation des processus financiers et administratifs", "Digitising finance and administrative processes"),
      i("dg-erp", "Assistance fonctionnelle à l’implémentation des ERP", "Functional support for ERP implementation"),
      i("dg-structure", "Structuration des systèmes de reporting", "Structuring reporting systems"),
      i("dg-qualite", "Amélioration de la qualité des données", "Improving data quality"),
      i("dg-taches", "Automatisation des tâches répétitives", "Automating repetitive tasks"),
      i("dg-decision", "Développement de solutions d’aide à la décision", "Developing decision-support tools"),
      i("dg-formation", "Formation de vos équipes à Excel et Power BI", "Training your teams on Excel and Power BI"),
    ], { introFr: "Moins de copier-coller, plus de temps pour analyser, avec les outils que vous avez déjà.", introEn: "Less copy-paste, more time to analyse, with the tools you already have." }),
    g("operations", "Opérations, achats et supply chain", "Operations, procurement & supply chain", [
      i("op-diagnostic", "Diagnostic de la performance opérationnelle", "Operational performance diagnostics"),
      i("op-achats", "Optimisation des processus d’achat", "Improving purchasing processes"),
      i("op-couts-appro", "Analyse des coûts d’approvisionnement", "Supply cost analysis"),
      i("op-stocks", "Analyse et optimisation de la gestion des stocks", "Inventory analysis and improvement"),
      i("op-rotation", "Étude de la rotation des stocks", "Stock turnover studies"),
      i("op-appro", "Optimisation des approvisionnements", "Improving replenishment"),
      i("op-logistique", "Analyse des coûts logistiques", "Logistics cost analysis"),
      i("op-processus", "Optimisation des processus opérationnels", "Improving operational processes"),
      i("op-fournisseurs", "Évaluation de la performance fournisseurs", "Supplier performance assessment"),
      i("op-rentabilite", "Analyse de la rentabilité opérationnelle", "Operational profitability analysis"),
    ], { introFr: "Repérer où les stocks, les achats et la logistique immobilisent votre argent.", introEn: "See where inventory, purchasing and logistics tie up your money.", see: "achats" }),
    g("rh", "Capital humain et performance de la paie", "Human capital & payroll performance", [
      i("hr-couts", "Analyse des coûts du personnel", "Staff cost analysis"),
      i("hr-budgets", "Élaboration et suivi des budgets RH", "Preparing and tracking HR budgets"),
      i("hr-tableaux", "Création de tableaux de bord RH", "Building HR dashboards"),
      i("hr-departements", "Analyse des coûts par département", "Cost analysis by department"),
      i("hr-paie", "Contrôle de cohérence des données de paie", "Consistency checks on payroll data"),
      i("hr-productivite", "Analyse de la productivité et des effectifs", "Productivity and headcount analysis"),
      i("hr-processus", "Optimisation des processus administratifs RH", "Improving HR administrative processes"),
      i("hr-indicateurs", "Définition et suivi des indicateurs RH", "Defining and tracking HR indicators"),
    ], { introFr: "Comprendre et piloter votre masse salariale, avec des données fiables.", introEn: "Understand and steer your payroll costs, with reliable data.", see: "rh",
      noteFr: "L’établissement des bulletins, les déclarations sociales et le conseil en droit du travail relèvent des professionnels habilités.", noteEn: "Payslips, social security filings and employment law advice are for authorised professionals." }),
    g("fiscal", "Assistance administrative et documentaire fiscale", "Tax & administrative support", [
      i("tx-collecte", "Collecte et organisation des documents fiscaux", "Collecting and organising tax documents"),
      i("tx-pieces", "Organisation des pièces justificatives", "Organising supporting documents"),
      i("tx-coherence", "Contrôle de cohérence des informations réunies", "Consistency checks on the information gathered"),
      i("tx-tva", "Préparation documentaire des dossiers de TVA", "Preparing the documents for VAT files"),
      i("tx-echeances", "Suivi des échéances fiscales et administratives", "Tracking tax and administrative deadlines"),
      i("tx-elements", "Préparation des éléments nécessaires aux déclarations", "Gathering the information needed for tax returns"),
      i("tx-conformite", "Mise en place de tableaux de suivi de conformité", "Setting up compliance tracking tables"),
      i("tx-coordination", "Coordination avec les professionnels habilités", "Coordination with authorised professionals"),
    ], { introFr: "Des pièces complètes et classées, remises à temps à ceux qui établissent vos déclarations.", introEn: "Complete, organised documents, delivered on time to those who prepare your tax returns.",
      noteFr: "Assistance administrative, documentaire et organisationnelle uniquement. Le conseil fiscal et l’établissement des déclarations relèvent de votre expert-comptable ou de votre avocat.", noteEn: "Administrative, documentary and organisational support only. Tax advice and tax returns are for your chartered accountant or lawyer." }),
    g("esg", "ESG et durabilité", "ESG & sustainability", [
      i("es-maturite", "Diagnostic de maturité ESG", "ESG maturity diagnostics"),
      i("es-indicateurs", "Définition des indicateurs de performance extra-financière", "Defining non-financial performance indicators"),
      i("es-reporting", "Structuration du reporting non financier", "Structuring non-financial reporting"),
      i("es-risques", "Analyse des risques environnementaux et sociaux", "Environmental and social risk analysis"),
      i("es-energie", "Mise en place d’indicateurs énergétiques", "Setting up energy indicators"),
      i("es-rse", "Accompagnement dans la définition d’une stratégie RSE", "Support with defining a CSR strategy"),
      i("es-tableaux", "Tableaux de bord de développement durable", "Sustainability dashboards"),
    ], { introFr: "Mesurer ce qui compte au-delà des comptes, avec des indicateurs que vous pourrez tenir.", introEn: "Measure what matters beyond the accounts, with indicators you can maintain.",
      noteFr: "Missions de conseil et de structuration : elles ne constituent ni une vérification, ni une certification des informations publiées.", noteEn: "Advisory and structuring work: it is neither verification nor certification of published information." }),
  ],
};

// Flat list of every service: { v, fr, en, pole }
export const ITEMS = Object.entries(CATALOG).flatMap(([pole, groups]) => groups.flatMap(gr => gr.items.map(it => ({ ...it, pole }))));
