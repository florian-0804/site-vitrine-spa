# Site vitrine — template multi-métiers

Site vitrine one-page (React + Vite + Tailwind) conçu pour être livré rapidement à
des artisans, coiffeurs, restaurants, psychologues… **Tout se configure dans un seul fichier.**

## Démarrage

```bash
npm install
cp .env.example .env     # puis renseigner les clés EmailJS
npm run dev              # http://localhost:5173
```

Voir une démo d'un métier sans rien modifier (fonctionne sous Windows, Mac et Linux) :

```bash
npm run dev:artisan
npm run dev:coiffeur
npm run dev:restaurant
npm run dev:psychologue
```

## Livrer un nouveau client en 7 étapes

1. **Métier** — dans `src/config/client.js`, choisir `preset` : `artisan`, `coiffeur`, `restaurant`
   ou `psychologue`.
2. **Identité** — renseigner nom, téléphone, e-mail, adresse, coordonnées GPS, réseaux sociaux,
   et **`siteUrl`** (adresse définitive du site, indispensable pour Google).
3. **Logo** — sans logo fourni, un logo est généré automatiquement (pastille aux couleurs du site
   avec le symbole du métier : outils, ciseaux, couverts, Ψ), ainsi que le favicon assorti.
   Pour utiliser le logo du client : le déposer dans `src/images/` et renseigner `logo` dans
   `client.js`. Pour changer le symbole : `overrides: { logoMark: { text: "CM" } }`.
4. **Couleur** — chaque métier a sa couleur par défaut (bleu, prune, terracotta, vert sauge).
   Pour la changer : `theme.primary` (ex. `"#16a34a"`). Choisir une couleur assez foncée pour que
   le texte blanc des boutons reste lisible.
   **Ambiance du fond** (`theme.background`), teintée automatiquement avec la couleur :
   `"doux"` (teinte légère uniforme), `"aurora"` (+ halos de couleur), `"papier"` (+ grain).
5. **Images** — déposer les photos dans `src/images/`, lancer **`npm run images`** (redimensionne et
   compresse, supprime les données GPS des photos de téléphone), puis les référencer dans `overrides`
   (les presets fournissent des photos de démo Unsplash, voir `src/images/CREDITS.md`).
6. **Référencement** — personnaliser `seo.title` et `seo.description` dans `overrides`
   (voir section Référencement ci-dessous).
7. **Mentions légales** — compléter `legal` (SIRET, forme, capital, directeur de publication, hébergeur).

Tout le reste (textes, services, tarifs, horaires, FAQ, champs du formulaire, sections affichées et
leur ordre) a une valeur par défaut dans le preset et peut être remplacé via `overrides` :

```js
overrides: {
  hero: { title: ["Votre plombier", "à Lyon"] },       // les objets sont fusionnés
  faq: { items: [ /* … */ ] },                          // les listes sont remplacées
  booking: { url: "https://www.planity.com/…" },        // réservation en ligne externe
}
```

## Métiers disponibles

| Preset        | Couleur / ambiance      | Points forts                                                   |
| ------------- | ----------------------- | -------------------------------------------------------------- |
| `artisan`     | Bleu, doux              | Devis gratuit, zone d'intervention (rayon), réalisations, garanties       |
| `coiffeur`    | Prune, aurora           | Tarifs, horaires « ouvert maintenant », galerie, prise de RDV             |
| `restaurant`  | Terracotta, papier      | La carte avec prix, horaires midi/soir, réservation, itinéraire           |
| `psychologue` | Vert sauge, aurora      | Ton à la 1re personne, tarifs et remboursement, FAQ, urgences, RDV        |

### Spécificités du preset `psychologue`

- **Pas d'avis patients** (section désactivée) : secret professionnel et code de déontologie.
- **Aucune donnée de santé via le formulaire** : un message invite à ne pas décrire sa situation, et
  la politique de confidentialité le précise.
- **Numéros d'urgence** affichés au-dessus du formulaire (3114, 15, 112).
- **Mentions légales** : bloc « profession réglementée » (titre protégé, n° ADELI / RPPS).
- À renseigner dans `client.js` : `practitioner.name` (nom du ou de la psychologue, utilisé dans
  les textes) et `legal.registrationNumber` (n° ADELI / RPPS).
- Prise de rendez-vous Doctolib : `overrides: { booking: { url: "https://www.doctolib.fr/…" } }`.

## Sections disponibles

| id             | Contenu                                   | Clé de config  |
| -------------- | ----------------------------------------- | -------------- |
| `hero`         | Bandeau d'accueil + boutons d'action      | `hero`         |
| `about`        | Présentation (+ liste de diplômes)        | `about`        |
| `services`     | Cartes de services                        | `services`     |
| `pricing`      | Grille de tarifs / carte du restaurant    | `pricing`      |
| `portfolio`    | Carrousel photos                          | `portfolio`    |
| `guarantees`   | Engagements                               | `guarantees`   |
| `testimonials` | Avis clients (avec étoiles)               | `testimonials` |
| `hours`        | Horaires + badge « Ouvert en ce moment »  | `hours`        |
| `zone`         | Carte : rayon d'intervention ou adresse   | `zone`         |
| `faq`          | Questions fréquentes                      | `faq`          |
| `contact`      | Formulaire (EmailJS, RGPD, anti-spam)     | `contact`      |

L'ordre et l'activation se règlent dans `sections` (`enabled: false` pour masquer).

## Formulaire de contact (EmailJS)

**Un seul template EmailJS pour tous les métiers** : le site met en forme le contenu du
formulaire avant l'envoi. Mise en place (une fois) et variables disponibles :
[`emailjs/README.md`](./emailjs/README.md). Ensuite, reporter les 3 identifiants dans `.env`
(jamais commité).

## Référencement (SEO)

Au `npm run build`, chaque page est **pré-générée en HTML** : Google et les réseaux sociaux lisent
tout le contenu sans exécuter de JavaScript. Le build produit automatiquement :

- `<title>`, meta description et URL canonique pour chaque page ;
- les aperçus de partage (Facebook, WhatsApp, LinkedIn…) avec l'image du hero ;
- le favicon (logo) et la couleur de la barre du navigateur mobile ;
- les **données structurées `LocalBusiness`** (nom, adresse, téléphone, horaires, zone
  d'intervention…) utilisées par Google pour la fiche entreprise ;
- `sitemap.xml` et `robots.txt`.

Le plus important pour le client : un **titre** et une **description** qui contiennent
le métier et la ville.

```js
overrides: {
  seo: {
    title: "Plombier à Lyon 7e — Dépannage 7j/7 | Martin Plomberie",
    description: "Plombier à Lyon : dépannage rapide, installation et rénovation de salle de bain. Devis gratuit.",
    schemaType: "Plumber",   // Electrician, HairSalon, BeautySalon, Restaurant, Bakery…
    image: photoFacade,      // image des aperçus de partage (sinon celle du hero)
  },
}
```

Après la mise en ligne : déclarer le site dans
[Google Search Console](https://search.google.com/search-console) (envoyer `sitemap.xml`)
et ajouter l'URL sur la fiche **Google Business Profile** du client.

## Démo en ligne pour un prospect (Netlify, gratuit)

Pour envoyer au prospect une adresse du type `https://cabinet-dupont-demo.netlify.app`.

1. **Créer une branche de démo** à partir de `main` et y personnaliser `src/config/client.js`
   (nom, ville, couleur…) :

   ```bash
   git checkout main
   git pull
   git checkout -b demo/psy-dupont
   # … modifier client.js …
   git commit -am "Démo cabinet Dupont"
   git push -u origin demo/psy-dupont
   ```

2. Sur [netlify.com](https://www.netlify.com) : **Sign up with GitHub**, puis
   **Add new site → Import an existing project → GitHub** → `site-vitrine-spa`,
   et choisir la branche **`demo/psy-dupont`** comme *Branch to deploy*.
   Les réglages de build sont lus dans `netlify.toml` (rien à saisir).
3. **Site configuration → Environment variables** :
   - `VITE_PRESET` = `psychologue` (ou `artisan`, `coiffeur`, `restaurant`) — facultatif si
     `preset` est déjà le bon dans `client.js` ;
   - `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`
     (les mêmes que dans `.env`) pour que le formulaire fonctionne.
4. **Deploys → Trigger deploy** (nécessaire après avoir ajouté les variables), puis
   **Site configuration → Change site name** pour une adresse lisible.

Ensuite, chaque `git push` sur la branche met la démo à jour automatiquement.

Ce que fait le **mode démo** (activé par `VITE_DEMO = "true"` dans `netlify.toml`) :

- toutes les pages sont marquées `noindex` → la démo **n'apparaît pas dans Google** ;
- pas de `sitemap.xml` ;
- l'adresse Netlify remplace automatiquement `siteUrl` (liens canoniques, aperçus WhatsApp…).

### Panneau « Personnaliser » (démos uniquement)

Sur une démo (et en local avec `npm run dev`), un bouton **🎨 Personnaliser** en bas à gauche permet
au prospect d'essayer **12 couleurs** (ou n'importe quelle autre) et les **3 ambiances de fond**,
en direct. Le bouton **« Copier le lien avec mes choix »** produit une adresse du type
`…netlify.app/?couleur=4F7F6B&ambiance=papier` : le prospect vous l'envoie, vous l'ouvrez et vous
voyez exactement son choix. Dans le panneau, **« Code pour client.js »** donne la ligne `theme`
à recopier.

Le panneau n'existe pas sur le site final d'un client : il n'est ni affiché ni téléchargé.

> Les messages du formulaire de démo arrivent dans **votre** boîte (votre compte EmailJS).
> Dans EmailJS (Account → Security), vous pouvez limiter l'envoi à votre domaine `.netlify.app`.
>
> Si un vrai client est un jour hébergé sur Netlify : supprimer la ligne `VITE_DEMO` de `netlify.toml`.

## Mise en ligne

```bash
npm run build     # génère le dossier dist/
```

Envoyer le **contenu** de `dist/` à la racine de l'hébergement.
Le fichier `.htaccess` inclus (hébergeurs Apache : OVH, o2switch, Hostinger…) gère les URL propres,
le cache navigateur et la compression. Une règle pour forcer le HTTPS est prête à décommenter.

> `npm run build:spa` produit une version sans pré-rendu (déconseillé pour la production).

## Structure

```
src/
  config/
    client.js          ← LE fichier à modifier pour chaque client
    presets/           ← valeurs par défaut par métier (+ base commune)
    site.config.js     ← fusion base + preset + client (ne pas modifier)
    sectionsConfig.jsx ← association id de section → composant
  seo/head.js          ← balises <head> et données structurées générées au build
  entry-server.jsx     ← point d'entrée du pré-rendu
  sections/            ← une section = un composant
  components/          ← header, footer, cartes, carrousel…
  pages/               ← accueil, mentions légales, confidentialité
netlify.toml           ← réglages de la démo en ligne (Netlify)
scripts/
  prerender.js         ← génère le HTML de chaque page + sitemap.xml
  optimize-images.js   ← npm run images
```
