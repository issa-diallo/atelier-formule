# Atelier Formule

Prototype de calcul de coûts cosmétiques en français, HTML + JavaScript + Tailwind CSS compilé. Aucun serveur applicatif ni dépendance réseau à l’exécution.

## Utilisation

Ouvrir `dist/index.html` dans un navigateur. Choisir les fournisseurs, modifier les pourcentages et compléter les frais. Le total de la recette doit être 100 %. Le bouton de téléchargement produit une copie HTML autonome avec la recette courante, transmissible à un proche. L’import/export JSON conserve prix, proportions et frais. Les recettes restent dans le stockage local du navigateur ; elles ne sont pas synchronisées.

## Développement

- `npm ci`
- `npm run build`
- `npm test`

Sources : `src/data.js` (catalogue, calculs), `src/app.js` (interface), `src/template.html`, `src/input.css`.

## Hypothèses

Prix publics relevés le 4 décembre 2026 dans la recherche préalable, avec liens vers les fournisseurs. Les prix TTC sont repris tels qu’affichés ; les seuls montants HT reçoivent la TVA saisie (20 % par défaut). Le karité Gribouille est marqué « À confirmer » pour la TVA et repris au montant affiché, sans conversion. Les prix ne sont pas actualisés automatiquement.

Les recettes sont calculées en masse. Pour les huiles vendues en volume, densité par défaut 0,92 g/ml ; avocat raffiné Mi Cosmética Casera 0,918 g/ml (fiche fournisseur) ; parfums 0,95 g/ml indicative, sauf Bee Happy à 0,95 annoncée par le fournisseur. Les densités sont modifiables.

Coût ingrédients = somme(pourcentage / 100 × prix au kg) × poids net / 1000. Frais unitaires = pot + étiquette + fabrication + livraison du lot / nombre de pots. Budget d’achat : conditionnements arrondis à l’entier supérieur, sans stock initial et hors transport. Ces calculs excluent les coûts non renseignés, pertes de fabrication, tests, conformité, commercialisation, marge et impôts.

La composition initiale 50/10/10/10/10/10/0 est uniquement un exemple de chiffrage, pas une formulation validée ni une recommandation de dosage du parfum. Monoï Aromat’easy est référencé au catalogue à partir de 2,99 €, sans calcul automatique faute de conditionnement confirmé.

## Atelier visuel (v2)

Alpine.js 3.15.8 pilote l’aperçu animé du pot et la personnalisation de l’étiquette. Le calcul reste en JavaScript natif et la mise en page utilise Tailwind CSS compilé. Aucun React, Next.js, serveur applicatif ou compte n’est nécessaire. Alpine et le CSS sont inclus dans le HTML final : l’export fonctionne aussi hors connexion.

- Identité visuelle : vert forêt, or, terre cuite et bleu, en écho à la Guinée, au Mali et à la France.
- Aperçu illustratif avec niveau lié au total des proportions, animation, couvercle ouvrant, nom de marque, étiquette et poids net.
- Catalogue de cinq fournisseurs, pays d’implantation sourcé, description et choix direct d’une offre pour la recette.
- Prix ramenés à 100 g et 200 g, avec conversion par densité pour les offres en volume. Ces montants correspondent à la matière consommée, pas au minimum à commander.
- Les pays d’implantation des vendeurs ne doivent pas être confondus avec l’origine agricole des ingrédients.
- Les animations respectent la préférence de réduction des mouvements.

### Références de direction artistique

La présentation de la crème Butta Drop de Fenty Skin et de la crème karité de L’Occitane ont servi de références de mise en scène produit. Le dessin du pot et l’identité de cet atelier sont originaux ; aucun logo ni visuel de ces marques n’est repris.

### Sources des pays fournisseurs

- Gribouille Import : https://gribouilleimport.com/en/brand/4-gribouille-import
- Cameleon Essentiel : https://www.cameleon-essentiel.com/conditions-d-utilisation
- Aroma-Zone : https://www.aroma-zone.com/content/mentions-legales
- Ellemental : https://www.ellemental.fr/contact
- Mi Cosmética Casera : https://micosmeticacasera.com/en/terminos-condiciones

Les frais d’emballage sont saisis manuellement : changer la couleur de l’aperçu ne modifie pas le prix du contenant. L’aspect du pot est une projection créative, pas une prédiction de texture ni de stabilité cosmétique.

## Comparaison de compositions (v3)

L’onglet Comparer contient six références : Les Secrets de Loly, Kalia Nature, Karethic, Fenty Skin, L’Occitane et SheaMoisture. Chaque fiche conserve le produit exact, la version/le marché, la liste INCI publique et son lien source, relevés le 4 décembre 2026.

La comparaison porte sur les sept catégories de matières premières de l’atelier. L’identité INCI est rapprochée par une liste explicite d’équivalences : les dérivés d’olive ne sont pas assimilés à l’huile d’olive. Un ingrédient à 0 % n’est pas compté comme commun. Les pourcentages concurrents sont inconnus sauf information établie (25 % de karité annoncé par L’Occitane ; Karethic est un karité pur mono-ingrédient). Le rang INCI n’est pas converti en concentration. Le parfum représente une famille de mélanges, pas une identité chimique équivalente.

Les coûts de fabrication ne sont pas des prix de vente, et les ml ne sont pas transformés en g sans densité. Pour Kalia Nature le prix est affiché avec un format non confirmé. Pour SheaMoisture, la composition est celle du site australien et aucun prix français n’est affiché. Aucun score de sécurité, d’efficacité ou de qualité n’est calculé.

Le concurrent choisi est conservé dans la recette locale et dans son export. Les tests couvrent les équivalences INCI, les dérivés non équivalents, les ingrédients à 0 %, les valeurs invalides et les pourcentages non publiés.

## GitHub Pages

Le site statique prêt à publier est dans `docs/index.html`. Dans **Settings → Pages**, sélectionner **Deploy from a branch**, puis **main** et **/docs**, et enregistrer. L’entrée `.nojekyll` désactive le traitement Jekyll.

Après modification des sources, lancer `npm run build`, puis versionner les sources et le dossier `docs/`. Le script génère à la fois `dist/index.html` (aperçu local) et `docs/index.html` (publication). Aucun secret ni fichier de configuration serveur n’est nécessaire.

Un dépôt privé nécessite un abonnement GitHub compatible avec Pages. Le fait que le dépôt soit privé ne rend pas automatiquement le site Pages privé.
