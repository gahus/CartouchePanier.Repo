
# Projet Cartouche Panier

## Objectif
Mettre en oeuvre un projet React d'un Cartouche Panier pour un site de vente en ligne.

## Notes du développeurs

### Commentaires

Le Cartouche Panier sera un composant React qui devra représenter:

- Des lignes articles
- Une entête avec Qté total et Mt total

Interactions exterieures :
- Un évènement de +/-
- Une récupération serveur du panier
- Emission d'un évènement de modif cartouche (+/-)


### Installation

**Pré-requis**
```bash
node --version
npm -v
```

**Commande d'installation et génération du template**
```bash
npm create vite@latest CartouchePanier -- --template react
```
*Explications* :

`npm create vite@latest` : Crée un nouveau projet avec la dernière version de Vite.
`CartouchePanier` : Le nom de ton projet (le dossier sera créé automatiquement).
`-- --template react` : Spécifie que tu veux utiliser le template React.

### Architecture 
Organisation des fichiers par fonctionnalités

### Repository GIT

[Lien repo GIT ici](https://github.com/gahus/CartouchePanier.Repo.git)
```
https://github.com/gahus/CartouchePanier.Repo.git
```








# React + Vite (initialisation template)

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler (initialisation template)

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration (initialisation template)

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
