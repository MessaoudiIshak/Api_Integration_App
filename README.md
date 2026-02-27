# Chronos Luxe — TimeTravel Agency

Application web interactive monopage (SPA) pour une agence fictive de voyage temporel de luxe. Développée avec **React 19**, **TypeScript**, **Tailwind CSS** et **Framer Motion**, intégrant un chatbot IA concierge, un système de recommandation personnalisée, une vérification de disponibilité en temps réel et un parcours de réservation complet.

![React](https://img.shields.io/badge/React-19-blue?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript) ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss) ![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite)

🔗 **Démo en ligne** : [https://api-integration-app-delta.vercel.app](https://api-integration-app-delta.vercel.app)

---

## Aperçu

Chronos Luxe permet aux utilisateurs d'explorer trois destinations temporelles — **Paris 1889** (Belle Époque), **Crétacé** (65 millions d'années), et **Florence 1504** (Haute Renaissance). L'application intègre un chatbot IA qui joue le rôle de concierge voyage, un moteur de quiz qui recommande des destinations selon les préférences utilisateur, et un pipeline de réservation complet avec vérification de disponibilité.

---

## Stack Technique

| Couche | Technologie |
|--------|-----------|
| **Framework** | React 19 + TypeScript |
| **Styling** | Tailwind CSS 4 (thème sombre personnalisé — palette zinc/amber) |
| **Animations** | Framer Motion (`motion/react`) — révélations au scroll, transitions de pages, effets de particules |
| **Routing** | React Router 7 — SPA avec navigation par ancres |
| **IA / LLM** | API Groq (`llama-3.3-70b-versatile`) avec fallback local par mots-clés |
| **Icônes** | Lucide React |
| **Composants UI** | Radix UI / shadcn/ui |
| **Build** | Vite 6 |

---

## Fonctionnalités

### Chatbot IA — Concierge « Chronos »
- Widget flottant (bas à droite) avec animation d'ouverture/fermeture
- Alimenté par l'**API Groq** (llama-3.3-70b) avec un system prompt riche définissant personnalité, base de connaissances et règles comportementales
- Bilingue : répond automatiquement en français ou en anglais selon la langue de l'utilisateur
- Historique de conversation contextuel — mémorise les messages précédents dans la session
- Boutons d'actions rapides pour les requêtes courantes (destinations, tarifs, recommandations)
- Dégradation gracieuse : bascule sur un matching par mots-clés complet si l'API est indisponible

### Quiz de Recommandation Personnalisée
- Quiz interactif de 4 questions avec transitions animées
- Algorithme de scoring pondéré sur les trois destinations
- Page de résultat avec image de la destination, explication personnalisée, statistiques clés (prix, durée, difficulté, note de sécurité)
- Liens directs pour explorer la destination recommandée ou refaire le quiz

### Vérification de Disponibilité & Système de Réservation
- Vérification de disponibilité avec sélecteur de destination et plage de dates
- Réponse API mockée avec état de chargement simulé
- « Réserver maintenant » pré-remplit automatiquement le formulaire avec la destination et les dates sélectionnées
- Formulaire de réservation complet : destination, dates départ/retour, nombre de voyageurs, coordonnées, demandes spéciales
- Page de confirmation avec récapitulatif de réservation

### Sections de la Page d'Accueil
- **Hero** — image plein écran avec 20 particules flottantes ambiantes (mémorisées, adaptatives au redimensionnement)
- **Notre Histoire** — présentation de l'agence avec statistiques animées (500+ voyages, 15+ destinations, 100% sécurité)
- **Atouts** — 4 cartes de proposition de valeur avec effets au survol
- **Galerie des Destinations** — cartes interactives avec prix, durée, difficulté, notes de sécurité
- **FAQ** — 8 éléments avec accordéon animé fluide
- **CTA** — appel à l'action final avec statistiques

### Pages de Détail des Destinations
- Routes dynamiques (`/destination/:id`) avec images hero pleine page
- Contexte historique, points forts du voyage, activités, liste d'équipements
- Sidebar sticky avec prix et bouton de réservation

### Navigation & UX
- Header fixe avec navigation SPA en smooth-scroll (fonctionne entre les routes)
- Menu hamburger mobile avec animation `AnimatePresence` d'ouverture/fermeture
- Scroll automatique en haut de page au changement de route
- Footer avec liens de section, informations de contact, icônes réseaux sociaux

### Performance
- `loading="lazy"` sur toutes les images
- Entièrement responsive : mobile → tablette → desktop (breakpoints Tailwind `sm`, `md`, `lg`)
- Système de particules utilise `useMemo` + listener de redimensionnement pour éviter les re-rendus inutiles
- `viewport: { once: true }` sur les animations au scroll pour empêcher le re-déclenchement

---

## Démarrage

```bash
# Cloner le dépôt
git clone <repo-url>
cd vibecodedapp

# Configurer les variables d'environnement
cp .env.example .env
# Puis éditer .env et ajouter votre clé API Groq :
# VITE_GROQ_API_KEY=gsk_votre_cle_ici
# (Obtenez une clé gratuite sur https://console.groq.com)

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build
```

Le serveur de développement tourne sur `http://localhost:5173` par défaut.

---

## Structure du Projet

```
src/
├── main.tsx                        # Point d'entrée de l'application
├── styles/
│   ├── index.css                   # Styles globaux
│   ├── tailwind.css                # Directives Tailwind
│   ├── theme.css                   # Variables de thème personnalisées
│   └── fonts.css                   # Imports de polices
└── app/
    ├── App.tsx                     # Provider du routeur
    ├── routes.ts                   # Définition des routes
    ├── data/
    │   └── destinations.ts         # Données des destinations (3 époques)
    └── components/
        ├── Root.tsx                # Shell de layout (Header + Outlet + Footer + ChatBot)
        ├── Home.tsx                # Page d'accueil — compose toutes les sections
        ├── HeroSection.tsx         # Hero plein écran avec animation de particules
        ├── OurStory.tsx            # Histoire de l'agence + statistiques
        ├── FeaturesSection.tsx     # 4 cartes de fonctionnalités
        ├── DestinationsGallery.tsx # Grille de cartes destinations
        ├── Quiz.tsx                # Quiz de recommandation personnalisée
        ├── FAQ.tsx                 # Section FAQ en accordéon
        ├── CTASection.tsx          # CTA final avec statistiques
        ├── DestinationDetail.tsx   # Page dynamique de destination
        ├── Booking.tsx             # Vérification de disponibilité + formulaire de réservation
        ├── ChatBot.tsx             # Chatbot IA (intégration LLM Groq)
        ├── Header.tsx              # Navigation fixe + menu mobile
        └── Footer.tsx              # Pied de page
```

---

## Détails de l'Intégration IA

### Architecture du Chatbot

Le chatbot utilise un pattern **principal + fallback** :

1. **Principal** — API Groq (`llama-3.3-70b-versatile`) : inférence rapide, réponses conversationnelles riches
2. **Fallback** — Matching local par mots-clés : réponses complètes couvrant toutes les destinations, tarifs, sécurité, réservation et recommandations

Le system prompt définit « Chronos » comme un persona de concierge nommé avec :
- Connaissance détaillée des 3 destinations (points forts, tarifs, conseils d'initiés)
- Comportement bilingue (détection automatique français/anglais)
- Garde-fous (reste dans son rôle, refuse les sujets hors contexte)
- Connaissance des fonctionnalités de l'app (quiz, page de réservation, vérification de disponibilité)

### Moteur de Recommandation (Quiz)

Un système de scoring pondéré où chaque réponse ajoute des points aux scores des destinations :
```
L'utilisateur répond à 4 questions → scores accumulés par destination → score le plus élevé = recommandation
```
Chaque option distribue 0–3 points entre `paris-1889`, `florence-1504` et `cretaceous`.

---

## Outils de Développement

| Outil | Rôle |
|-------|------|
| **GitHub Copilot** (Claude) | Développement assisté par IA — génération de code, refactoring, debugging |
| **API Groq** | Inférence LLM pour la fonctionnalité chatbot |
| **Figma** | Maquettes initiales et planification du layout |

---

## Crédits

- **Images** : [Unsplash](https://unsplash.com) — photographie libre de droits
- **Icônes** : [Lucide](https://lucide.dev) — bibliothèque d'icônes open source
- **Composants UI** : [Radix UI](https://www.radix-ui.com) / [shadcn/ui](https://ui.shadcn.com)
- **Animations** : [Framer Motion](https://www.framer.com/motion/)
- **API LLM** : [Groq](https://groq.com) — inférence IA rapide

---

## Licence

MIT