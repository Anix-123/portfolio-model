# portfolio-model

[![Licence : GPL-3.0](https://img.shields.io/badge/licence-GPL--3.0-blue)](LICENSE)
[![Langages : HTML, CSS, JS](https://img.shields.io/badge/langages-HTML%20%7C%20CSS%20%7C%20JS-orange)](#)
[![Site en ligne](https://img.shields.io/badge/site-en%20ligne-2ea44f)](https://anix-123.github.io/portfolio-model/)
[![Dernier commit](https://img.shields.io/github/last-commit/Anix-123/portfolio-model?label=mise%20%C3%A0%20jour)](https://github.com/Anix-123/portfolio-model/commits/main)

Un modele et un guide pour construire un portfolio personnel.
Le site montre les informations a mettre dans un portfolio, selon le type de profil.
Il aide les jeunes a passer d'une page vide a un portfolio publie.

Page : https://anix-123.github.io/portfolio-model/

## Contenu du site

1. **Types de portfolio** — etudiant, developpeur, creatif, professionnel.
   Chaque type donne la liste des informations a montrer et un exemple.
2. **Checklist** — 12 informations de base, avec une barre de progression.
3. **Conseils** — sept regles courtes pour un portfolio clair.
4. **Utiliser le modele** — copier le depot, changer le contenu, publier avec GitHub Pages.

## Structure

- `index.html` — la page.
- `assets/style.css` — les styles et la couleur principale (`--accent`).
- `assets/script.js` — les onglets des types et le compteur de la checklist.

Aucune dependance, aucun build. Un serveur local suffit.

## Voir le site en local

Ouvre `index.html` dans le navigateur, ou lance :

```bash
python -m http.server 8000
```

Puis ouvre http://127.0.0.1:8000.

## Publier ta propre version

1. Clique sur **Fork** en haut de la page GitHub.
2. Change le texte de `index.html`.
3. Dans `assets/style.css`, change la valeur de `--accent` pour ta couleur.
4. Va dans **Settings**, puis **Pages**.
5. Choisis **Deploy from a branch**, la branche `main` et le dossier `/ (root)`.
6. Clique sur **Save**. La page sera sur `https://TON-COMPTE.github.io/portfolio-model/`.

## Licence

GPL-3.0. Voir `LICENSE`.
