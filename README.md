# 🖥️ DSU Desktop — Application de gestion (ERP)

Application desktop de gestion développée en TypeScript dans le cadre de **DSU**, un projet d'ERP multi-plateforme réalisé en équipe pendant ma formation **Concepteur Développeur d'Applications (CDA)** chez Simplon.

DSU est composé de trois briques :

| Repo | Rôle |
| --- | --- |
| **DSU-Desktop** (ce repo) | Application de gestion pour poste de travail |
| [DSU-Mobile](https://github.com/SakouDev/DSU-Mobile) | Application mobile complémentaire (React Native) |
| [DSU-Back](https://github.com/SakouDev/DSU-Back) | API commune (Node.js, Express, TypeScript) |

<!-- Ajoute une capture d'écran de l'application ici :
![Aperçu de DSU Desktop](./assets/preview.png)
-->

## Mon rôle

J'ai principalement développé les interfaces **desktop** et **mobile**, et j'ai participé à la résolution des problèmes côté back-end et à l'intégration entre les différentes briques.

## Stack

| Partie | Technologies |
| --- | --- |
| Application | Electron, React, TypeScript |
| Base du projet | Electron React Boilerplate |
| Données | API DSU-Back (Node.js, Express) |

## Lancer le projet en local

Prérequis : Node.js et npm, et l'API [DSU-Back](https://github.com/SakouDev/DSU-Back) lancée.

```bash
git clone https://github.com/SakouDev/DSU-Desktop.git
cd DSU-Desktop
npm install
npm start
```

## Générer l'exécutable

```bash
npm run package
```

L'application packagée est générée dans le dossier `release/`.

## Ce que ce projet m'a appris

- Le développement d'une application desktop avec Electron et React
- Le travail en équipe sur un projet découpé en plusieurs applications
- La consommation d'une API commune par plusieurs clients (desktop et mobile)
- L'intégration entre front-end et back-end

---

Développé par **Luc Vigneron** dans le cadre d'un projet d'équipe Simplon.
