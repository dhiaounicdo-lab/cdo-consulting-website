# Audit SEO — consulting-cdo.com (17 décembre 2026)

Légende : ✅ fait dans le code · 🟡 à faire par vous (accès ou décision requis) · 🔵 recommandation à moyen terme

## 1. SEO technique

| Point | Constat | Statut |
|---|---|---|
| HTTPS, HSTS | Actifs (HSTS 1 an) | ✅ déjà en place |
| http → https, www → sans www, /index.html → / | Redirections 301 | ✅ déjà en place |
| URL sans « / » final | Redirection 307 (temporaire) gérée par Cloudflare | 🔵 sans impact réel : tous les liens internes ont déjà le « / » |
| Page 404 | Vrai code 404, `noindex` | ✅ |
| robots.txt | Autorise tout sauf `/api/`, déclare le sitemap | ✅ |
| Sitemap XML | 44 URL, hreflang fr/en/x-default | ✅ (articles ajoutés automatiquement) |
| Canonical, hreflang | Présents et cohérents sur toutes les pages | ✅ |
| Vitesse | HTML ≈ 12 Ko compressé, TTFB ≈ 0,2 s, cache Cloudflare, images WebP responsives, image du hero en priorité, autres en lazy-load | ✅ |
| Mobile | Mise en page responsive, bouton d'action toujours visible | ✅ |
| Données structurées | ProfessionalService, WebSite, FAQPage, Service, BreadcrumbList, DefinedTermSet | ✅ enrichies (voir §6) |
| Google Search Console | Aucune vérification trouvée | 🟡 **priorité n°1** |
| Bing Webmaster Tools | Non configuré | 🟡 import possible depuis Search Console |

## 2. SEO on-page

| Point | Avant | Après |
|---|---|---|
| Titre de l'accueil | « Conseil financier et stratégique aux PME » | ✅ « Cabinet de conseil financier à Tunis » |
| H1 de l'accueil | Slogan seul, sans mot-clé | ✅ Ligne « Cabinet de conseil financier et stratégique · Tunis » intégrée au H1, le slogan reste identique à l'écran |
| Meta description de l'accueil | Sans localisation | ✅ Mentionne Tunis, Tunisie et France, et les services clés |
| Titres des pages de service | Sans mots-clés recherchés ni localisation | ✅ « DAF externalisée et contrôle de gestion en Tunisie », « Business plan et corporate finance en Tunisie », « Assistance comptable et financière aux PME », « Diagnostic financier et contrôle interne », « Tableaux de bord Power BI et digitalisation », « Externalisation des fonctions support en Tunisie » |
| Longueur des titres et descriptions | Contrôlée automatiquement (≤ 60 / ≤ 160 caractères) | ✅ |
| Images | Photos décoratives en `alt=""`, logo avec alt | ✅ conforme |
| Maillage interne | Bon entre accueil, pôles et services | ✅ renforcé : chaque article renvoie vers son service |

## 3. Stratégie de mots-clés

Deux marchés, deux intentions :

**Tunisie (clients locaux)** : « cabinet de conseil financier Tunis », « DAF externalisée Tunisie », « contrôle de gestion Tunisie », « business plan Tunisie », « étude de faisabilité / dossier bancaire Tunisie », « tableau de bord Power BI Tunisie », « expert financier Tunis ».

**France (clients nearshore)** : « externalisation comptable Tunisie », « externalisation back-office Tunisie », « contrôleur de gestion à temps partagé », « DAF à temps partagé PME », « offshore finance francophone ».

**Longue traîne (contenu)** : « comment faire un business plan pour la banque », « indicateurs tableau de bord PME », « calcul BFR », « prévisionnel de trésorerie 13 semaines », « quand recruter un DAF ».

Une page par intention principale : les pages de service portent les mots-clés commerciaux, les articles portent les questions.

## 4. SEO content

✅ La rubrique Publications était prévue mais vide. Trois guides ont été publiés, en français et en anglais :
- DAF externalisée : quand une PME en a-t-elle vraiment besoin ?
- Business plan : ce que votre banquier va vérifier
- Tableau de bord financier : les indicateurs essentiels d'un dirigeant de PME

Chaque article a un auteur visible (Dhia Ouni, expert financier), une date, un schéma Article, et un lien vers le service correspondant. Aucun chiffre, client ni cas inventé.

🔵 Calendrier proposé (2 articles par mois) :
1. Calculer et réduire son BFR
2. Prévisionnel de trésorerie sur 13 semaines : méthode
3. Externaliser sa comptabilité en Tunisie depuis la France : comment ça marche
4. Seuil de rentabilité : le calcul expliqué
5. Préparer un dossier de financement bancaire en Tunisie
6. Contrôle interne dans une PME : les 10 contrôles de base
7. Power BI pour la finance : par où commencer
8. Budget annuel : la méthode en 5 étapes

Chaque article doit répondre à une vraie question de client. Relisez-les vous-même avant publication.

## 5. SEO off-page

🟡 À faire :
- **Google Business Profile** (fiche Google Maps) : levier n°1 en local. Catégorie « Consultant en gestion d'entreprise » ou « Conseiller financier », même adresse que le site (La Nouvelle Soukra, Ariana), même téléphone, lien vers le site. Demandez des avis à de vrais clients satisfaits.
- **Annuaires sérieux** : annuaires d'entreprises tunisiens, Chambre de commerce (CCI), Chambre tuniso-française de commerce et d'industrie (CTFCI), pages Kompass, Europages. Toujours le même nom, la même adresse et le même téléphone.
- **LinkedIn** : la page entreprise et votre profil pointent déjà vers le site. Republiez chaque article avec un lien.
- **Partenariats** : articles invités ou interventions auprès d'associations de dirigeants, d'incubateurs ou d'écoles de commerce, avec un lien vers le site.
- À éviter : achat de liens et annuaires de faible qualité.

## 6. SEO local et international

- ✅ **Cohérence de l'adresse** : le site affichait « La Nouvelle Soukra, Tunis » dans le pied de page et les données structurées, et « Ariana » dans les mentions légales. Tout est maintenant aligné sur **La Nouvelle Soukra, Ariana, Tunisie**, comme sur LinkedIn.
- ✅ **Zone servie** : les données structurées n'indiquaient que la France. La Tunisie est maintenant ajoutée (organisation et chaque service).
- ✅ **Auteur** : le profil LinkedIn de Dhia Ouni est relié à la fiche « Person », ce qui renforce la crédibilité (E-E-A-T).
- ✅ **International** : la version anglaise et le hreflang étaient déjà corrects.
- 🔵 Ajoutez dans les mentions légales le code postal de La Nouvelle Soukra, s'il figure sur vos documents officiels, puis reportez-le dans la fiche Google.

## 7. Plan d'action

| Quand | Action | Qui |
|---|---|---|
| Cette semaine | Publier les corrections de ce rapport (push GitHub) | Claude, après votre accord |
| Cette semaine | Créer Google Search Console (domaine consulting-cdo.com, vérification DNS dans Cloudflare) et envoyer le sitemap | Vous, ou Claude avec votre accord pour l'enregistrement DNS |
| Cette semaine | Créer la fiche Google Business Profile | Vous (Google envoie un code de vérification) |
| Semaine 2 | Bing Webmaster Tools (import depuis Search Console) | Vous / Claude |
| Mois 1–3 | 2 articles par mois, partagés sur LinkedIn | Claude rédige, vous validez |
| Mois 1–3 | 5 à 10 inscriptions en annuaires sérieux | Vous |
| Mois 1–3 | Demander des avis Google à vos clients | Vous |
| Chaque mois | Suivre dans Search Console : impressions, clics, requêtes, pages indexées | Vous / Claude |
| Mois 3 | Revoir les titres des pages selon les requêtes réelles de Search Console | Claude |

**Indicateurs à suivre** : pages indexées, impressions et clics (Search Console), position sur « cabinet de conseil financier Tunis » et « DAF externalisée Tunisie », demandes reçues via le formulaire de contact.
