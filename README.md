# Julia Portfolio - React + TypeScript + Tailwind

Portfolio moderne converti depuis HTML vers React avec TypeScript et Tailwind CSS.

## 🚀 Stack Technique

- **React 18** - Framework UI
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styling
- **Vite** - Build tool ultra-rapide
- **EmailJS** - Envoi d'emails
- **React Toastify** - Notifications
- **Lucide React** - Icônes modernes
- **Font Awesome** - Icônes sociales

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour production
npm run build
```

## 🎨 Structure du Projet

```
julia-portfolio/
├── src/
|   ├──layouts/
|   |   ├──Footer.tsx
|   |   ├──Header.tsx
│   ├── pages/     
│   │   ├── Home.tsx         # Section home
│   │   ├── About.tsx        # À propos + compétences
│   │   ├── Projects.tsx     # Projets
│   │   ├── Contact.tsx      # Formulaire de contact
│   │   └── Footer.tsx       # Footer avec social links
│   ├── App.tsx              # Composant principal
│   ├── main.tsx             # Point d'entrée
│   └── index.css            # Styles globaux
├── public/
│   └── assets/
│       └── images/          # Images du portfolio
├── index.html
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## ⚙️ Configuration EmailJS

Pour activer l'envoi d'emails dans le formulaire de contact :

1. Crée un compte sur [EmailJS](https://www.emailjs.com/)
2. Configure un service email (Gmail recommandé)
3. Crée un template d'email
4. Dans `src/components/Contact.tsx`, remplace :

```typescript
const serviceId = 'YOUR_SERVICE_ID';
const templateId = 'YOUR_TEMPLATE_ID';
const publicKey = 'YOUR_PUBLIC_KEY';
```

## 🎭 Fonctionnalités

✅ Navigation smooth scroll
✅ Menu mobile responsive
✅ Animations au scroll (Intersection Observer)
✅ Effet parallax sur l'image hero
✅ Barres de compétences animées
✅ Formulaire de contact fonctionnel
✅ Notifications toast
✅ Active link indicator
✅ Optimisé mobile & desktop

## 🖼️ Assets Requis

Place tes images dans `public/assets/images/` :
- `hero-banner.jpg` - Photo de profil
- `project-1.png` - Projet 1
- `project-2.png` - Projet 2

## 🎨 Personnalisation

### Couleurs

Les couleurs sont configurées dans `tailwind.config.js` :
- Rose principal : `#E83667`
- Violet : `#9333ea`

### Contenu

Modifie le contenu directement dans les composants :
- Textes : `Hero.tsx`, `About.tsx`, `Projects.tsx`
- Liens sociaux : `Header.tsx`, `Footer.tsx`
- Compétences : `About.tsx`

## 🚢 Déploiement

### Vercel (Recommandé)

```bash
npm run build
vercel --prod
```

### Netlify

```bash
npm run build
# Glisse le dossier dist/ dans Netlify
```

## 📝 Scripts Disponibles

- `npm run dev` - Serveur de développement
- `npm run build` - Build production
- `npm run preview` - Preview du build
- `npm run lint` - Linter TypeScript

## 🐛 Troubleshooting

**Les images ne s'affichent pas :**
- Vérifie que les images sont dans `public/assets/images/`
- Les chemins doivent être relatifs : `./assets/images/hero-banner.jpg`

**EmailJS ne fonctionne pas :**
- Vérifie tes clés API dans `Contact.tsx`
- Consulte la console pour les erreurs
- Teste avec le template EmailJS par défaut

**Erreurs TypeScript :**
- `npm install` pour installer les types
- Vérifie que `tsconfig.json` existe

## 📄 License

MIT

## 👩‍💻 Auteur

Julia - UI Designer & Developer