# Portfolio Cozy ☕

Un portfolio moderne et chaleureux créé avec Next.js, TypeScript et un design inspiré des bullet journals.

## ✨ Fonctionnalités

- 🎨 Design cozy avec palette couleur café
- 📱 Entièrement responsive
- ⚡ Next.js 14 avec App Router
- 🔤 TypeScript pour la sécurité des types
- 🎭 Animations douces et interactives
- 🌟 Composants réutilisables

### 🚀 Fonctionnalités UX/Performance

- **📺 Loading Screen Créatif** - Écran de chargement animé avec tasse de café
- **📊 Scroll Progress Bar** - Barre de progression en haut de page
- **☕ Bouton "Retour en Haut"** - Scroll fluide vers le haut avec animation
- **🍞 Breadcrumbs** - Fil d'Ariane pour navigation intuitive
- **🌊 Smooth Scroll** - Défilement fluide entre sections

> 📖 Voir [UX_FEATURES.md](./UX_FEATURES.md) pour la documentation complète des fonctionnalités UX

### 🎮 Fonctionnalités Interactives

- **☕ Curseur Personnalisé** - Tasse de café qui suit la souris avec trail animé
- **✨ Particules au Clic** - Explosion de 6 emojis à chaque clic
- **🔊 Effets Sonores** - Sons subtils optionnels pour les interactions
- **🎮 Easter Egg Konami** - Code secret à découvrir : ↑↑↓↓←→←→BA

> 📖 Voir [INTERACTIVE_FEATURES.md](./INTERACTIVE_FEATURES.md) pour le guide complet des fonctionnalités interactives

## 🚀 Démarrage rapide

### Installation

```bash
npm install
```

### Développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

### Build de production

```bash
npm run build
npm start
```

## 📁 Structure du projet

```
portfolio-cozy/
├── app/
│   ├── layout.tsx       # Layout principal
│   ├── page.tsx         # Page d'accueil
│   └── globals.css      # Styles globaux
├── components/
│   ├── Header.tsx       # En-tête avec titre
│   ├── Navigation.tsx   # Barre de navigation
│   ├── About.tsx        # Section À propos
│   ├── Projects.tsx     # Section Projets
│   ├── Skills.tsx       # Section Compétences
│   ├── Contact.tsx      # Section Contact
│   ├── FloatingDoodles.tsx      # Éléments décoratifs flottants
│   ├── LoadingScreen.tsx        # Écran de chargement
│   ├── ScrollToTop.tsx          # Bouton retour en haut
│   ├── ScrollProgressBar.tsx    # Barre de progression
│   ├── Breadcrumbs.tsx          # Fil d'Ariane
│   ├── CustomCursor.tsx         # Curseur personnalisé
│   ├── ParticleEffect.tsx       # Particules au clic
│   ├── SoundEffects.tsx         # Effets sonores
│   └── EasterEgg.tsx            # Code Konami secret
├── hooks/
│   ├── useSmoothScroll.ts       # Hook smooth scroll
│   └── useScrollProgress.ts     # Hook progression scroll
├── public/              # Fichiers statiques
├── UX_FEATURES.md      # Documentation UX
├── INTERACTIVE_FEATURES.md      # Documentation Interactivité
├── QUICK_START.md      # Guide de démarrage
└── package.json
```

## 🎨 Personnalisation

### Couleurs

Les couleurs sont définies dans `app/globals.css` :

```css
:root {
  --cream: #FFF8E7;
  --light-brown: #E8D5B7;
  --medium-brown: #B08968;
  --dark-brown: #7F5539;
  --coffee: #5C4033;
  --accent: #FFB4A2;
}
```

### Ajouter vos projets

Éditez le fichier `components/Projects.tsx` pour ajouter vos propres projets :

```typescript
const projects = [
  {
    title: '🌸 Votre Projet',
    description: 'Description de votre projet',
    tags: ['React', 'TypeScript', 'Next.js'],
  },
  // ...
];
```

### Modifier vos compétences

Éditez le fichier `components/Skills.tsx` :

```typescript
const skills: Skill[] = [
  { icon: '💻', name: 'Votre compétence', level: 90 },
  // ...
];
```

## 🌐 Déploiement

### Vercel (recommandé)

Le moyen le plus simple est de déployer sur [Vercel](https://vercel.com) :

1. Créez un compte sur Vercel
2. Connectez votre repository GitHub
3. Vercel détectera automatiquement Next.js et déploiera

### Autres plateformes

- **Netlify** : Configurez avec `next build` et `next start`
- **Railway** : Déployez directement depuis GitHub
- **Docker** : Utilisez le Dockerfile Next.js officiel

## 📝 Technologies utilisées

- [Next.js 14](https://nextjs.org/) - Framework React
- [TypeScript](https://www.typescriptlang.org/) - Typage statique
- [Google Fonts](https://fonts.google.com/) - Patrick Hand & Indie Flower

## 💡 Idées d'améliorations

- [ ] Ajouter un mode sombre
- [ ] Intégrer un CMS (Contentful, Sanity)
- [ ] Ajouter des animations plus complexes (Framer Motion)
- [ ] Créer un blog
- [ ] Ajouter des projets avec images
- [ ] Intégrer des formulaires avec EmailJS ou Resend
- [ ] Ajouter des tests (Jest, Testing Library)

## 📄 Licence

MIT - Libre d'utilisation et de modification !

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

---

Fait avec ❤️ et beaucoup de ☕
