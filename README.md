# AURA Store — Boutique E-commerce Minimaliste (Style Apple Store)

![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3+-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Lucide Icons](https://img.shields.io/badge/Lucide_Icons-Latest-F56565?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

( website AURA Store)[https://aurastore-rabahdeveloper.netlify.app/]
**AURA Store** est un prototype de boutique e-commerce complet et ultra-épuré, inspiré des codes visuels et ergonomiques de l'**Apple Store**. Conçu comme projet de portfolio, il met l'accent sur la clarté de l'interface (UI/UX), la gestion d'état dynamique et la personnalisation produit en temps réel.

> **Démo en ligne :** *[Ajoute ici ton lien Vercel / Netlify]*

---

## ✨ Aperçu & Fonctionnalités

- **Design minimaliste façon Apple Store** : palette sobre (`#FFFFFF`, `#F5F5F7`, `#1D1D1F`, `#0071E3`), grands espaces blancs, navigation *sticky* avec effet de flou (`backdrop-blur-md`).
- **Catalogue interactif & filtrable** :
  - Filtrage instantané par catégorie (`Tout`, `Audio`, `Bureau`, `Accessoires`).
  - Barre de recherche en temps réel (par nom, catégorie ou description).
- **Configurateur produit en 2 colonnes** :
  - Visuel produit *sticky* à gauche dont la couleur change dynamiquement selon la finition choisie (**Titane naturel**, **Noir sidéral**, **Argent**, **Sable doux**).
  - Étapes de personnalisation numérotées à droite (Modèle/Édition, Finition, Protection **AuraCare+**).
  - Recalcul instantané du prix total TTC.
- **Illustrations vectorielles (SVG) dynamiques** : chaque produit (casque, écouteurs, clavier, enceinte, dock, support) est généré en SVG pur et s'adapte instantanément aux palettes de couleurs sélectionnées.
- **Panier latéral (Slide-over Drawer)** :
  - Ajout, suppression, incrémentation/décrémentation des quantités.
  - Persistance automatique dans le `localStorage` (`aura_cart_react`).
  - Badge de compteur mis à jour en temps réel dans la barre de navigation.
- **Tunnel de paiement simulé (Checkout)** :
  - Formulaire de livraison et de paiement pré-rempli avec la **carte de test Stripe (`4242 4242 4242 4242`)**.
  - Écran de confirmation avec génération d'un numéro de suivi (`AU-XXXXXX`).
- **Notifications Toast** : retour visuel discret à chaque ajout au panier.
- **100 % Responsive** : adapté aux mobiles, tablettes et grands écrans.

---

## 🛠️ Stack Technique

| Technologie | Rôle |
| :--- | :--- |
| **React** (`useState`, `useEffect`, `useMemo`) | Architecture par composants & gestion d'état |
| **Vite.js** | Bundler rapide et environnement de développement |
| **Tailwind CSS** | Stylisation utilitaire et design system minimaliste |
| **Lucide React** | Icônes vectorielles fines et cohérentes |
| **LocalStorage API** | Persistance du panier côté client |

---

## 📂 Structure du projet

```text
aura-store/
├── index.html          # Point d'entrée HTML (avec police Inter)
├── package.json        # Dépendances et scripts Vite
├── tailwind.config.js  # Configuration Tailwind CSS
└── src/
    ├── index.css       # Directives Tailwind (@tailwind base/components/utilities)
    ├── main.jsx        # Rendu de l'application React
    └── App.jsx         # Boutique complète (Navbar, Hero, Catalogue, Configurateur, Panier, Checkout)
```

---

## 🚀 Installation et lancement en local

### 1. Prérequis
- [Node.js](https://nodejs.org/) (version 18 ou supérieure recommandée)
- `npm` ou `pnpm`

### 2. Cloner le dépôt
```bash
git clone https://github.com/ton-pseudo/aura-store.git
cd aura-store
```

### 3. Installer les dépendances
```bash
npm install
```
*(Si tu crées le projet depuis zéro avec Vite, installe `lucide-react` : `npm install lucide-react`)*

### 4. Lancer le serveur de développement
```bash
npm run dev
```
L'application sera accessible sur `http://localhost:5173`.

### 5. Compiler pour la production
```bash
npm run build
npm run preview
```

---

## 🧪 Tester le paiement (Mode Démonstration)

Le processus de commande est entièrement simulé côté client (aucun débit réel). Pour le tester :
1. Ajoute un ou plusieurs produits configurés au panier.
2. Clique sur **« Passer la commande »**.
3. Utilise les coordonnées pré-remplies ou saisis :
   - **Numéro de carte** : `4242 4242 4242 4242`
   - **Expiration** : `12/28`
   - **CVC** : `424`

---

## 🗺️ Évolutions possibles (Roadmap)

- [ ] Intégration d'un backend (Node.js / Express ou Next.js App Router + Prisma / PostgreSQL).
- [ ] Authentification utilisateur (Clerk ou Auth.js) avec historique des commandes.
- [ ] Véritable intégration **Stripe Checkout** + Webhooks en mode test.
- [ ] Animations d'apparition au scroll avec **Framer Motion**.
- [ ] Tableau de bord administrateur (`/admin`) pour la gestion des produits et des stocks (CRUD).

---

## 👤 Auteur

**Ton Nom**
- Portfolio : rabahdeveloper
- GitHub : [@rabahdeveloper](https://github.com/rabahdeveloper)
- Demo : [aurastore](https://aurastore-rabahdeveloper.netlify.app/)
  

---

## 📄 Licence

Ce projet est distribué sous licence **MIT**. *AURA est une marque fictive créée uniquement à des fins de démonstration et de portfolio.*
