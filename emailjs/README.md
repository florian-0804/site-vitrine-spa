# EmailJS — un seul template pour tous les sites

Le site met lui-même en forme le contenu du formulaire, quel que soit le métier
(devis, rendez-vous, réservation…). Le template EmailJS est donc **unique** : on le crée
une fois et on n'y touche plus, même en ajoutant des champs ou des métiers.

## Créer le template (une seule fois)

Dans [EmailJS](https://dashboard.emailjs.com) → **Email Templates** → **Create New Template** :

| Réglage EmailJS | Valeur à saisir                                                |
| --------------- | -------------------------------------------------------------- |
| **Subject**     | `{{subject}}`                                                  |
| **Content**     | le contenu de [`template.html`](./template.html) (mode Code)   |
| **To Email**    | l'adresse qui reçoit les demandes (la tienne pour les démos)   |
| **From Name**   | `{{site_name}}`                                                |
| **Reply To**    | `{{reply_to}}`                                                 |

Bouton **Test it** : remplir `subject` et `summary_html` (ex. `<b>test</b>`) pour vérifier.
Une fois enregistré, reporter l'identifiant du template dans `.env` (`VITE_EMAILJS_TEMPLATE_ID`).

> Les triples accolades `{{{summary_html}}}` affichent le tableau mis en forme.
> Si le mail affiche du code HTML brut, remplacer par `{{summary_text}}` (version texte).

## Variables disponibles

| Variable           | Contenu                                                        |
| ------------------ | -------------------------------------------------------------- |
| `{{subject}}`      | « Nouvelle demande de devis — Entreprise X » (selon le métier) |
| `{{{summary_html}}}` | tableau de tous les champs remplis (libellé : valeur)        |
| `{{summary_text}}` | même chose en texte simple                                     |
| `{{from_name}}`    | nom du visiteur                                                |
| `{{reply_to}}`     | e-mail du visiteur (vide s'il ne l'a pas donné)                |
| `{{site_name}}`, `{{site_url}}`, `{{form_title}}`, `{{sent_at}}` | infos sur le site et l'envoi |
| `{{name}}`, `{{phone}}`, `{{message}}`… | chaque champ brut, sous son nom technique   |

L'objet du mail se règle par métier (`contact.emailSubject` dans le preset) ou par client
(`overrides: { contact: { emailSubject: "…" } }`).

## Démos et clients

- **Démos** : un seul compte EmailJS (le tien), un seul template, tout arrive dans ta boîte.
  Rien à changer quand tu passes d'un métier à l'autre.
- **Client en production** : idéalement un compte EmailJS au nom du client (son quota,
  sa boîte mail en *service*), avec ce même template, et ses 3 identifiants dans le `.env`
  de son site.
- Par sécurité, l'adresse destinataire (**To Email**) reste fixée dans EmailJS et n'est jamais
  envoyée par le site : personne ne peut détourner le formulaire pour écrire à d'autres adresses.
- Dans EmailJS → **Account** → **Security**, limiter l'envoi aux domaines des sites
  (*Allowed origins*) pour éviter les abus de la clé publique.
