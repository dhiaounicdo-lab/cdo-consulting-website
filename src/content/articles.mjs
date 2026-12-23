// Publications (Ressources → Publications). Practical guides written for business leaders.
// Rules: general, verifiable guidance only. No invented figures, clients, case studies,
// statistics or regulatory claims. Each article links to the matching service page.
import { L } from "./i18n.mjs";

export const ARTICLE_LIST = [
  {
    slug: L("daf-externalisee-pme", "part-time-cfo-sme"),
    topic: "pme",
    date: "2026-12-17",
    status: "published",
    title: L("DAF externalisée : quand une PME en a-t-elle vraiment besoin ?", "Part-time CFO: when does an SME really need one?"),
    seoTitle: L("DAF externalisée PME : quand y recourir ?", "Part-time CFO for SMEs: when to hire one"),
    desc: L("Les signes qui montrent qu’une PME a besoin d’un directeur financier à temps partagé, ce qu’il prend en charge et comment cadrer la mission.", "The signs that an SME needs a part-time finance director, what one takes on, and how to frame the engagement."),
    body: L(`
<p>Beaucoup de PME grandissent avec une comptabilité tenue à jour, mais sans personne pour transformer ces chiffres en décisions. Le dirigeant pilote alors « au solde bancaire ». Une direction administrative et financière (DAF) externalisée, ou à temps partagé, comble ce manque sans le coût d’un recrutement à temps plein.</p>

<h2>Cinq signes qu’il est temps</h2>
<ul>
  <li><strong>Vous découvrez vos résultats trop tard</strong> : les comptes arrivent plusieurs mois après la clôture, et vous ne savez pas en cours d’année si vous gagnez de l’argent.</li>
  <li><strong>La trésorerie vous surprend</strong> : des tensions apparaissent alors que l’activité progresse, souvent parce que le besoin en fonds de roulement (BFR) augmente avec les ventes.</li>
  <li><strong>Votre banquier vous demande un prévisionnel</strong> et personne en interne ne sait le construire ni le défendre.</li>
  <li><strong>Vous préparez une étape importante</strong> : investissement, ouverture d’un site, entrée d’un associé, rachat d’une société.</li>
  <li><strong>Vos marges sont floues</strong> : vous ne savez pas quels clients, produits ou chantiers sont réellement rentables.</li>
</ul>

<h2>Ce que prend en charge une DAF externalisée</h2>
<p>Le périmètre se fixe par écrit au démarrage. Il comprend en général :</p>
<ul>
  <li>un <strong>reporting mensuel</strong> court : chiffre d’affaires, marge, charges, trésorerie, avec des écarts expliqués ;</li>
  <li>un <strong>budget annuel</strong> et son suivi ;</li>
  <li>un <strong>prévisionnel de trésorerie</strong> glissant, pour anticiper plutôt que subir ;</li>
  <li>l’analyse de la <strong>rentabilité</strong> par activité, client ou produit ;</li>
  <li>la préparation des <strong>dossiers pour la banque</strong> ou les associés ;</li>
  <li>la coordination avec l’expert-comptable, qui reste responsable des comptes annuels et des déclarations.</li>
</ul>

<h2>Combien de temps faut-il ?</h2>
<p>Il n’y a pas de règle unique. Une PME stable peut se contenter de quelques jours par mois, centrés sur le reporting et le comité de pilotage. Une entreprise en forte croissance ou en restructuration demandera davantage au départ, le temps de fiabiliser les chiffres et de mettre en place les outils. Le bon dispositif est celui qui répond aux décisions que vous avez à prendre.</p>

<h2>Comment bien démarrer</h2>
<ol>
  <li><strong>Un diagnostic</strong> de vos chiffres, de vos outils et de vos processus.</li>
  <li><strong>Une liste écrite des livrables</strong> et de leur calendrier (par exemple : reporting le 10 du mois).</li>
  <li><strong>Des accès limités</strong> aux seules personnes affectées à la mission, et un engagement de confidentialité.</li>
  <li><strong>Un point régulier</strong> avec le dirigeant pour transformer les chiffres en décisions.</li>
</ol>

<p>CDO Consulting propose ce type d’accompagnement dans son service <a href="/expertises/direction-financiere-performance/">contrôle de gestion, FP&amp;A et DAF externalisée</a>, pour des entreprises en Tunisie et en France. Pour en parler, <a href="/contact/">présentez-nous votre besoin</a>.</p>
`, `
<p>Many SMEs grow with up-to-date bookkeeping but nobody to turn those figures into decisions. The owner ends up steering by the bank balance. A part-time (or outsourced) finance director fills that gap without the cost of a full-time hire.</p>

<h2>Five signs it is time</h2>
<ul>
  <li><strong>You learn your results too late</strong>: the accounts arrive months after year-end, and during the year you do not know whether you are making money.</li>
  <li><strong>Cash keeps surprising you</strong>: pressure builds even as sales grow, often because working capital rises with revenue.</li>
  <li><strong>Your bank asks for a forecast</strong> and nobody in-house can build or defend one.</li>
  <li><strong>You are preparing a major step</strong>: an investment, a new site, a new partner, an acquisition.</li>
  <li><strong>Your margins are unclear</strong>: you do not know which customers, products or projects are actually profitable.</li>
</ul>

<h2>What a part-time CFO takes on</h2>
<p>The scope is agreed in writing at the start. It usually covers:</p>
<ul>
  <li>a short <strong>monthly report</strong>: revenue, margin, costs and cash, with variances explained;</li>
  <li>an <strong>annual budget</strong> and its follow-up;</li>
  <li>a rolling <strong>cash forecast</strong>, to anticipate rather than react;</li>
  <li><strong>profitability analysis</strong> by business line, customer or product;</li>
  <li>preparing <strong>packs for the bank</strong> or shareholders;</li>
  <li>coordination with the chartered accountant, who remains responsible for the annual accounts and tax filings.</li>
</ul>

<h2>How much time does it take?</h2>
<p>There is no single rule. A stable SME may only need a few days a month, focused on reporting and the steering meeting. A fast-growing business or one in restructuring will need more at first, while the figures are made reliable and the tools are set up. The right set-up is the one that serves the decisions you have to make.</p>

<h2>How to start well</h2>
<ol>
  <li><strong>A diagnostic</strong> of your figures, tools and processes.</li>
  <li><strong>A written list of deliverables</strong> and their timing (for example: monthly report by the 10th).</li>
  <li><strong>Limited access</strong> for the people on the engagement only, and a confidentiality commitment.</li>
  <li><strong>A regular meeting</strong> with the owner to turn the figures into decisions.</li>
</ol>

<p>CDO Consulting offers this kind of support through its <a href="/en/expertise/finance-performance/">management control, FP&amp;A and part-time CFO</a> practice, for companies in Tunisia and France. To discuss it, <a href="/en/contact/">tell us what you need</a>.</p>
`),
  },
  {
    slug: L("business-plan-banque", "business-plan-bank"),
    topic: "business-plan",
    date: "2026-12-17",
    status: "published",
    title: L("Business plan : ce que votre banquier va vérifier", "Business plan: what your banker will check"),
    seoTitle: L("Business plan : ce que vérifie la banque", "Business plan: what the bank checks"),
    desc: L("Hypothèses, BFR, capacité de remboursement, apports : les points qu’un analyste crédit regarde en premier dans un business plan, et comment les préparer.", "Assumptions, working capital, debt capacity, equity: what a credit analyst looks at first in a business plan, and how to prepare it."),
    body: L(`
<p>Un business plan présenté à une banque n’est pas un document marketing. C’est une démonstration chiffrée que l’entreprise pourra rembourser. L’analyste qui le lit cherche d’abord les faiblesses. Voici les points qu’il examine presque toujours, et la manière de les préparer.</p>

<h2>1. Des hypothèses justifiées</h2>
<p>Chaque chiffre du prévisionnel repose sur une hypothèse : volumes, prix, taux de marge, recrutements. Une hypothèse doit pouvoir être expliquée en une phrase et rattachée à un élément concret : historique, devis, carnet de commandes, contrat signé, étude de marché. Une croissance forte sans justification est le premier signal d’alerte.</p>

<h2>2. Une marge cohérente avec le métier</h2>
<p>La banque compare votre marge à ce qu’elle observe dans votre secteur. Un écart important, dans un sens comme dans l’autre, doit être expliqué : positionnement, coûts d’achat, productivité.</p>

<h2>3. Le besoin en fonds de roulement</h2>
<p>C’est l’oubli le plus fréquent. Quand l’activité augmente, les créances clients et les stocks augmentent aussi, et ils consomment de la trésorerie avant d’en rapporter. Un plan qui ignore le BFR surestime la trésorerie disponible. Il faut le chiffrer à partir de délais réalistes : délais de paiement des clients, des fournisseurs, rotation des stocks.</p>

<h2>4. La capacité de remboursement</h2>
<p>La question centrale est simple : les flux générés par l’activité couvrent-ils les échéances de l’emprunt, avec une marge de sécurité ? L’analyste rapproche la capacité d’autofinancement des annuités prévues, année par année. Si la couverture est juste la première année, il faut le montrer et expliquer comment elle s’améliore.</p>

<h2>5. Le plan de financement et les apports</h2>
<p>Le tableau des emplois (investissements, BFR, frais de démarrage) et des ressources (apports, emprunts, subventions éventuelles) doit être équilibré. Le niveau d’apport des associés est un signe d’engagement que la banque regarde de près.</p>

<h2>6. Un scénario prudent</h2>
<p>Présenter un seul scénario optimiste affaiblit le dossier. Ajoutez une version prudente, avec des ventes plus faibles ou des délais de paiement plus longs, et montrez que l’entreprise tient. C’est souvent ce scénario qui convainc.</p>

<h2>7. Des chiffres qui se recoupent</h2>
<p>Compte de résultat, plan de trésorerie et bilan prévisionnels doivent être cohérents entre eux. Une incohérence, même minime, fait douter de l’ensemble.</p>

<p>CDO Consulting construit et revoit des business plans et des dossiers de financement dans son service <a href="/expertises/corporate-finance/">corporate finance et business plan</a>. Il s’agit de missions de conseil : la décision de financement appartient à la banque, et nous ne recherchons pas de financement pour votre compte. Pour en parler, <a href="/contact/">présentez-nous votre projet</a>.</p>
`, `
<p>A business plan presented to a bank is not a marketing document. It is a costed demonstration that the business will be able to repay. The analyst reading it looks for weaknesses first. These are the points they almost always examine, and how to prepare them.</p>

<h2>1. Justified assumptions</h2>
<p>Every figure in the forecast rests on an assumption: volumes, prices, margin rates, hires. Each assumption should be explainable in one sentence and tied to something concrete: track record, quotes, order book, signed contract, market study. Strong growth with no justification is the first red flag.</p>

<h2>2. A margin consistent with the trade</h2>
<p>The bank compares your margin with what it sees in your sector. A large gap, either way, needs an explanation: positioning, purchasing costs, productivity.</p>

<h2>3. Working capital</h2>
<p>This is the most common omission. As sales grow, receivables and inventory grow too, and they consume cash before they bring any in. A plan that ignores working capital overstates available cash. It should be costed from realistic terms: customer and supplier payment terms, stock turnover.</p>

<h2>4. Debt service capacity</h2>
<p>The central question is simple: does the cash generated by the business cover the loan repayments, with a safety margin? The analyst compares operating cash flow with planned repayments, year by year. If cover is tight in year one, show it and explain how it improves.</p>

<h2>5. The financing plan and equity</h2>
<p>The table of uses (investment, working capital, start-up costs) and sources (equity, loans, any grants) must balance. The level of shareholder equity is a sign of commitment the bank looks at closely.</p>

<h2>6. A prudent scenario</h2>
<p>A single optimistic scenario weakens the file. Add a prudent version, with lower sales or longer payment terms, and show that the business holds up. That scenario is often the one that convinces.</p>

<h2>7. Figures that reconcile</h2>
<p>The forecast income statement, cash plan and balance sheet must be consistent with each other. Even a small inconsistency casts doubt on the whole file.</p>

<p>CDO Consulting builds and reviews business plans and financing files through its <a href="/en/expertise/corporate-finance/">corporate finance and business plan</a> practice. These are consulting engagements: the lending decision belongs to the bank, and we do not source financing on your behalf. To discuss it, <a href="/en/contact/">tell us about your project</a>.</p>
`),
  },
  {
    slug: L("tableau-de-bord-financier-dirigeant", "financial-dashboard-business-owner"),
    topic: "controle-gestion",
    date: "2026-12-17",
    status: "published",
    title: L("Tableau de bord financier : les indicateurs essentiels d’un dirigeant de PME", "Financial dashboard: the key indicators for an SME owner"),
    seoTitle: L("Tableau de bord PME : indicateurs clés", "SME financial dashboard: the key indicators"),
    desc: L("Chiffre d’affaires, marge, EBE, trésorerie, BFR, point mort : les indicateurs à suivre chaque mois et comment construire un tableau de bord utile.", "Revenue, margin, EBITDA, cash, working capital, break-even: the indicators to track each month and how to build a useful dashboard."),
    body: L(`
<p>Un bon tableau de bord tient sur une page et se lit en cinq minutes. Il ne remplace pas la comptabilité : il en extrait ce qui sert à décider. Voici les indicateurs que nous recommandons de suivre chaque mois dans une PME, et quelques règles pour qu’ils soient utiles.</p>

<h2>Les indicateurs d’activité</h2>
<ul>
  <li><strong>Chiffre d’affaires</strong> du mois et cumulé, comparé au budget et à l’année précédente.</li>
  <li><strong>Carnet de commandes</strong> ou ventes signées non encore facturées, pour voir venir les prochains mois.</li>
</ul>

<h2>Les indicateurs de rentabilité</h2>
<ul>
  <li><strong>Marge brute</strong> (ventes moins coût direct de ce qui est vendu), en valeur et en pourcentage.</li>
  <li><strong>Excédent brut d’exploitation (EBE)</strong> : ce que dégage l’activité avant amortissements, frais financiers et impôts.</li>
  <li><strong>Point mort</strong> : le niveau de chiffre d’affaires à partir duquel l’entreprise couvre ses charges fixes.</li>
</ul>

<h2>Les indicateurs de trésorerie</h2>
<ul>
  <li><strong>Trésorerie disponible</strong> en fin de mois, et sa prévision sur les semaines à venir.</li>
  <li><strong>Délai de paiement clients</strong> (DSO) et <strong>délai fournisseurs</strong> (DPO), qui expliquent l’essentiel des tensions.</li>
  <li><strong>Stocks</strong>, en jours de consommation, si votre activité en porte.</li>
  <li><strong>Créances échues</strong> : les factures en retard, par client.</li>
</ul>

<h2>Cinq règles pour un tableau de bord utile</h2>
<ol>
  <li><strong>Peu d’indicateurs</strong> : huit à douze suffisent. Au-delà, personne ne les lit.</li>
  <li><strong>Toujours une comparaison</strong> : budget, mois précédent ou année précédente. Un chiffre seul ne dit rien.</li>
  <li><strong>Un commentaire sur les écarts</strong> : deux ou trois phrases qui expliquent ce qui a changé et pourquoi.</li>
  <li><strong>Une date fixe</strong> : le tableau de bord arrive à la même date chaque mois, sinon il perd sa valeur.</li>
  <li><strong>Une source fiable</strong> : les chiffres doivent se rapprocher de la comptabilité. Un outil comme Power BI peut automatiser la collecte, mais il ne corrige pas des données fausses.</li>
</ol>

<h2>Par où commencer ?</h2>
<p>Commencez par un fichier simple, alimenté à la main pendant deux ou trois mois. Vous verrez vite quels indicateurs vous servent vraiment. L’automatisation vient ensuite, sur une base stable.</p>

<p>CDO Consulting conçoit des tableaux de bord et des reportings dans ses services <a href="/expertises/direction-financiere-performance/">contrôle de gestion et FP&amp;A</a> et <a href="/expertises/data-analytics-digitalisation/">Power BI et digitalisation</a>. Pour en parler, <a href="/contact/">présentez-nous votre besoin</a>.</p>
`, `
<p>A good dashboard fits on one page and can be read in five minutes. It does not replace the accounts: it extracts what you need to decide. These are the indicators we recommend an SME tracks every month, and a few rules to make them useful.</p>

<h2>Activity indicators</h2>
<ul>
  <li><strong>Revenue</strong> for the month and year to date, compared with budget and the previous year.</li>
  <li><strong>Order book</strong> or signed sales not yet invoiced, to see the coming months.</li>
</ul>

<h2>Profitability indicators</h2>
<ul>
  <li><strong>Gross margin</strong> (sales minus the direct cost of what was sold), in value and as a percentage.</li>
  <li><strong>EBITDA</strong>: what the business generates before depreciation, interest and tax.</li>
  <li><strong>Break-even point</strong>: the revenue level at which the business covers its fixed costs.</li>
</ul>

<h2>Cash indicators</h2>
<ul>
  <li><strong>Available cash</strong> at month-end, and its forecast for the coming weeks.</li>
  <li><strong>Customer payment days</strong> (DSO) and <strong>supplier payment days</strong> (DPO), which explain most cash pressure.</li>
  <li><strong>Inventory</strong>, in days of consumption, if your business carries stock.</li>
  <li><strong>Overdue receivables</strong>: late invoices, by customer.</li>
</ul>

<h2>Five rules for a useful dashboard</h2>
<ol>
  <li><strong>Few indicators</strong>: eight to twelve are enough. Beyond that, nobody reads them.</li>
  <li><strong>Always a comparison</strong>: budget, previous month or previous year. A figure on its own says nothing.</li>
  <li><strong>A comment on variances</strong>: two or three sentences explaining what changed and why.</li>
  <li><strong>A fixed date</strong>: the dashboard arrives on the same date every month, or it loses its value.</li>
  <li><strong>A reliable source</strong>: the figures must reconcile with the accounts. A tool like Power BI can automate collection, but it does not fix wrong data.</li>
</ol>

<h2>Where to start?</h2>
<p>Start with a simple spreadsheet, filled in by hand for two or three months. You will quickly see which indicators you actually use. Automation comes next, on a stable base.</p>

<p>CDO Consulting designs dashboards and reporting through its <a href="/en/expertise/finance-performance/">management control and FP&amp;A</a> and <a href="/en/expertise/data-analytics-digital-finance/">Power BI and digital finance</a> practices. To discuss it, <a href="/en/contact/">tell us what you need</a>.</p>
`),
  },
];
