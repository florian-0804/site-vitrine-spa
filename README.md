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

## Un dossier par client (`src/clients/`)

Tous les clients vivent sur la branche **`main`**, chacun dans son dossier :

```
src/clients/
  emma/       client.js + ses photos
  florian/    votre vitrine
  martin/     …
```

```bash
npm run client                     # liste des clients
npm run client nouveau martin      # crée src/clients/martin/client.js à partir du modèle
npm run client martin              # aperçu en local
npm run client martin build        # construire le site (dossier dist)
npm run images martin              # optimiser les photos du dossier de Martin
```

- Une amélioration poussée sur `main` part **chez tous les clients** à la fois : Netlify reconstruit
  chaque site automatiquement. Plus de branche par client, plus de `git pull origin main` à répéter.
- Chaque site n'embarque **que** son client : aucune donnée ni photo des autres clients.
- Un push qui ne touche que le dossier d'un client ne reconstruit pas les autres sites
  (`scripts/netlify-ignore.mjs`) : les minutes de build gratuites de Netlify sont épargnées.
- Revers de la médaille : un bug sur `main` touche tout le monde. Vérifiez avant de pousser
  (`npm run lint`, `npm run build`, aperçu de un ou deux clients).
- `src/config/client.js` reste le **modèle** : il sert aux démos des métiers et de base aux nouveaux clients.

**Mettre un client en ligne sur Netlify** : *Add new project → Import → `site-vitrine-spa`*,
branche **`main`**, puis dans *Site configuration → Environment variables* :
`VITE_CLIENT` = `martin` et les 3 clés EmailJS. Tant que son `client.js` ne contient pas
`demo: false`, le site reste une démo invisible sur Google.

## Livrer un nouveau client en 7 étapes

1. **Métier** — créer le client (`npm run client nouveau martin`), puis dans
   `src/clients/martin/client.js`, choisir `preset` : `artisan`, `coiffeur`, `restaurant`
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
   **Ambiance** (`theme.background`), teintée automatiquement avec la couleur. Elle change le fond,
   les cartes, les séparations entre sections et parfois la typographie :

   | Ambiance      | Rendu                                                              | Pour qui                                   |
   | ------------- | ------------------------------------------------------------------ | ------------------------------------------ |
   | `"epure"`     | **Valeur sûre.** Sections alternées blanc / teinte, cartes à liseré | Client sans idée précise, psy, cabinet     |
   | `"ludique"`   | **Effet whaou.** Vagues entre sections, motif de points, formes arrondies | Artisan, coiffeur : montre un site moderne |
   | `"contraste"` | Sections sombres teintées en alternance, plus imposant             | Fort caractère, barbier, garage            |
   | `"aurora"`    | Dégradés de 3 teintes, cartes en verre dépoli                      | Clients plus excentriques                  |
   | `"atelier"`   | Papier crème avec grain, traits d'encre, titres à empattements     | Restaurant, boulangerie, esprit rétro      |

   Les anciens noms restent acceptés : `"doux"` → Épuré, `"papier"` → Atelier.
   Les styles sont dans `src/ambiances.css`.
5. **Images** — déposer les photos dans le dossier du client (`src/clients/martin/`), lancer
   **`npm run images martin`** (redimensionne et compresse, supprime les données GPS des photos de
   téléphone), puis les importer dans son `client.js` (`import facade from "./facade.jpg";`) et les
   référencer dans `overrides` (les presets fournissent des photos de démo Unsplash, voir
   `src/images/CREDITS.md`).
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
| `artisan`     | Bleu, ludique           | Devis gratuit, zone d'intervention (rayon), réalisations, garanties       |
| `coiffeur`    | Prune, ludique          | Tarifs, horaires « ouvert maintenant », galerie, prise de RDV             |
| `restaurant`  | Terracotta, atelier     | La carte avec prix, horaires midi/soir, réservation, itinéraire           |
| `psychologue` | Vert sauge, épuré       | Ton à la 1re personne, tarifs et remboursement, FAQ, urgences, RDV        |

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

## Mesure d'audience (option, sans cookies)

Statistiques de visite **sans bandeau cookies** : aucun cookie, aucune donnée personnelle.
Deux outils au choix, à activer **par client** en ajoutant une ligne dans `client.js` :

```js
analytics: { provider: "plausible" },                      // Plausible (payant, très simple)
analytics: { provider: "umami", websiteId: "xxxxxxxx-…" }, // Umami (offre gratuite)
```

1. Créer le site dans l'outil :
   - **Plausible** : ajouter le domaine du site (le même que `siteUrl`, sans `www.`) ;
   - **Umami** : ajouter le site et copier son **Website ID** dans `websiteId`.
2. Ajouter la ligne `analytics` dans `client.js`, commiter, pousser.

Ce que fait le template :

- ajoute le script de l'outil au build (rien en développement, **rien sur les démos**) ;
- compte automatiquement les actions importantes : **Appel**, **E-mail**, **Formulaire de contact**,
  **Réservation** (lien de réservation en ligne), **Itinéraire**, **Questionnaire envoyé** et **Démo**
  (clic sur une démo de la vitrine) ;
- ajoute la section « Mesure d'audience » et l'outil dans les sous-traitants de la politique de
  confidentialité.

> **Plausible** : pour voir ces actions, créez dans le tableau de bord des « Goals » de type
> *Custom event* portant exactement ces noms (`Appel`, `Formulaire de contact`…).
> **Umami** : les événements apparaissent tout seuls.
>
> Option avancée : `scriptUrl` (outil auto-hébergé) et `domain` (Plausible, si différent de `siteUrl`).

## Pages par service (artisan)

Pour le métier **artisan**, chaque service a sa propre page (`/services/depannage-plomberie`, `/services/renovation-salle-de-bain`, `/services/chauffage-climatisation`). Le site reste une page unique : ces pages s'ajoutent en complément, pour le référencement local (« plombier à Montauban », « rénovation salle de bain Montauban »…).

- Sur l'accueil, chaque carte de service reçoit un lien « En savoir plus → ».
- Chaque page contient : intro, prestations, déroulé, tarifs indicatifs, FAQ, autres services, appel à l'action. Elle est pré-rendue, avec un titre, une description et des données structurées (Service + fil d'Ariane) qui lui sont propres. Elle est aussi ajoutée au sitemap.
- Le contenu se trouve dans `src/config/presets/artisan.js`, dans le champ `page` de chaque service. **Les prix sont des exemples, à adapter avec le client.** Si un service n'a pas de `page`, il n'a pas de page dédiée.

**Désactiver** (pour un client qui veut un site simple), dans `client.js` :

```js
overrides: { servicePages: { enabled: false } },
```

Les pages, les liens « En savoir plus » et les entrées du sitemap disparaissent.

Pour l'activer sur un autre métier, ajoutez `servicePages: { enabled: true }` et un champ `page` aux services de son preset.

## Démo en ligne pour un prospect (Netlify, gratuit)

Pour envoyer au prospect une adresse du type `https://cabinet-dupont-demo.netlify.app`.

1. **Créer le client** et personnaliser son `client.js` (nom, ville, couleur…) :

   ```bash
   npm run client nouveau psy-dupont
   # … modifier src/clients/psy-dupont/client.js …
   npm run client psy-dupont          # vérifier l'aperçu
   git add src/clients/psy-dupont
   git commit -m "Démo cabinet Dupont"
   git push
   ```

2. Sur [netlify.com](https://www.netlify.com) : **Add new project → Import an existing project →
   GitHub** → `site-vitrine-spa`, branche **`main`**. Les réglages de build sont lus dans
   `netlify.toml` (rien à saisir).
3. **Site configuration → Environment variables** :
   - `VITE_CLIENT` = `psy-dupont` ;
   - `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`
     (les mêmes que dans `.env`) pour que le formulaire fonctionne.
4. **Deploys → Trigger deploy** (nécessaire après avoir ajouté les variables), puis
   **Site configuration → Change site name** pour une adresse lisible.

Ensuite, chaque `git push` sur `main` met la démo à jour automatiquement. Quand le prospect signe :
`demo: false` dans son `client.js`, et le même site Netlify devient son vrai site.

Ce que fait le **mode démo** (activé par `VITE_DEMO = "true"` dans `netlify.toml`) :

- toutes les pages sont marquées `noindex` → la démo **n'apparaît pas dans Google** ;
- pas de `sitemap.xml` ;
- l'adresse Netlify remplace automatiquement `siteUrl` (liens canoniques, aperçus WhatsApp…).

### Panneau « Personnaliser » (démos uniquement)

Sur une démo (et en local avec `npm run dev`), un bouton **🎨 Personnaliser** en bas à gauche permet
au prospect d'essayer **12 couleurs** (ou n'importe quelle autre) et les **5 ambiances** (Épuré et Ludique mis en avant),
en direct. Le bouton **« Copier le lien avec mes choix »** produit une adresse du type
`…netlify.app/?couleur=4F7F6B&ambiance=ludique` : le prospect vous l'envoie, vous l'ouvrez et vous
voyez exactement son choix. Dans le panneau, **« Code pour client.js »** donne la ligne `theme`
à recopier.

Le panneau n'existe pas sur le site final d'un client : il n'est ni affiché ni téléchargé.

> Les messages du formulaire de démo arrivent dans **votre** boîte (votre compte EmailJS).
> Dans EmailJS (Account → Security), vous pouvez limiter l'envoi à votre domaine `.netlify.app`.
>
> Un vrai client hébergé sur Netlify : `demo: false` dans son `client.js` (prioritaire sur `netlify.toml`).

## Votre propre vitrine (preset `web`)

Votre site commercial est construit avec ce même template (« mon site est fait avec la même
solution que le vôtre »). C'est un client comme les autres : **`src/clients/florian/`**.

- son `client.js` contient votre identité, `preset: "web"` et **`demo: false`** (indispensable :
  sinon `netlify.toml` cacherait votre site de Google) ;
- sections propres : **Démos** (liens vers les 4 démos publiques), **Méthode** (étapes),
  **Offre** (« à partir de 690 € »), plus le bouton **Questionnaire** dans le menu ;
- aperçu en local : `npm run client florian` (ou `npm run dev:web` avec l'identité de démo) ;
- sur Netlify : branche `main`, variable `VITE_CLIENT` = `florian`.

### Questionnaire client (`/questionnaire`)

Page en 6 étapes (métier, identité, activité, style, photos, infos légales) activée seulement par
le preset `web` (`questionnaire.enabled`). Les questions s'adaptent au métier choisi ; les réponses
sont enregistrées dans le navigateur du client pendant qu'il remplit (il peut reprendre plus tard).

À l'envoi, vous recevez un mail (même template EmailJS que le formulaire de contact) avec toutes
les réponses classées par étape **et un bloc prêt à coller dans `client.js`** pour créer sa démo.
Les questions se modifient dans `src/config/questionnaire.js`.

### Démos publiques (liens de la section « Démos »)

4 sites Netlify gratuits, tous depuis la branche **`main`**, avec une identité fictive par métier
(`src/config/demo-profiles.js` : « Martin Plomberie », « Atelier Lila Coiffure »…).
Pour chacun : **Add new project → Import → `site-vitrine-spa`**, branche `main`, puis ces variables :

| Site Netlify (nom)       | `VITE_PRESET` | `VITE_DEMO_PROFIL` |
| ------------------------ | ------------- | ------------------ |
| `fl-demo-artisan`        | `artisan`     | `true`             |
| `fl-demo-coiffeur`       | `coiffeur`    | `true`             |
| `fl-demo-restaurant`     | `restaurant`  | `true`             |
| `fl-demo-psychologue`    | `psychologue` | `true`             |

+ les 3 clés EmailJS si vous voulez que le formulaire des démos fonctionne.
Si un nom est déjà pris sur Netlify, choisissez-en un autre et mettez l'adresse à jour dans
`src/config/presets/web.js` (`demos.items[].url`).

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
