# AGENTS.md — site des projets

Consignes pour les agents IA. Dépôt **public**. Le [README](README.md) fait référence : le lire avant d'écrire.

## Ce qui publie

- **Fusionner sur `main` publie** : GitHub Pages reconstruit aussitôt axellum.github.io.
- auxfilsdesidees.fr ne change qu'avec `./deploy.sh`.
- Les deux demandent **l'accord de l'auteur, à chaque fois**, après sa relecture des textes en français. Sans lui, la PR reste ouverte.

## Écrire une page

```
python construire.py               # écrit les pages à partir de contenu/
python construire.py --verifier    # ce que contrôle la CI
```

1. Modifier `contenu/fr/` **et** `contenu/en/`, jamais les pages écrites (`index.html`, `vigie/`, `en/`…). Seule exception : `vigie/surf-plage/index.html`, posée à la main.
2. Mettre `maj` à la date du jour quand un fait change. Titre : 60 caractères au plus ; description : 155.
3. Regarder la page à 320, 390, 761, 901 et 1240 px de large, dans les deux langues, et au clavier.

## Règles

1. **Un fait se vérifie à sa source** (release, README du projet, mesure) avant d'être écrit. Sinon, ne pas l'écrire.
2. **Ton modeste** : un projet personnel, fait avec l'aide de l'IA, partagé au cas où. Aucune promesse.
3. **Rien de privé** : ni secret, ni adresse de serveur ou de réseau, ni lieu exact. L'historique est public lui aussi.
4. Pas de donnée structurée `Product` sans vraie offre ni vrai avis.
5. Ne pas retirer une entrée de `REDIRECTIONS`, ni le fichier `google….html`.
6. Aucun dossier ne porte le nom d'un autre dépôt publié par GitHub Pages.
7. **Git** : une branche par sujet, fichiers ajoutés un par un, PR vers `main`, contrôle `verifier` vert.
