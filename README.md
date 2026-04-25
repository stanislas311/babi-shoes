# Babi'Shoes - E-commerce Streetwear

Une application e-commerce moderne et complète pour la vente de vêtements streetwear et chaussures, développée avec React et Tailwind CSS.

## 🚀 Fonctionnalités

### 🛍️ E-commerce
- **Catalogue complet** avec filtres avancés (catégorie, taille, couleur, prix)
- **Recherche** fonctionnelle avec résultats en temps réel
- **Détails produits** avec galerie d'images et options de personnalisation
- **Panier** intelligent avec gestion des quantités
- **Wishlist** pour sauvegarder les produits favoris

### 👤 Utilisateur
- **Authentification** sécurisée via Supabase
- **Profil utilisateur** avec historique des commandes
- **Gestion des préférences** et paramètres
- **Session persistante** avec reconnexion automatique

### 🎨 Design & UX
- **Thème Sombre/Clair** avec persistance localStorage
- **Design Streetwear** moderne et épuré
- **Responsive** Mobile-first
- **Animations** fluides et micro-interactions
- **Interface** 100% en français

### 📱 WhatsApp Integration
- **Commandes via WhatsApp** avec messages pré-formatés
- **Support client** intégré
- **Bouton flottant** pour contact rapide

## 🛠️ Stack Technique

- **Frontend**: React 18 + Hooks
- **Styling**: Tailwind CSS 3.4
- **Routing**: React Router 6
- **Auth**: Supabase Auth
- **State Management**: React Context API
- **Build Tool**: Create React App

## 📦 Installation

### Prérequis
- Node.js 16+ 
- npm ou yarn

### 1. Cloner le projet
```bash
git clone <repository-url>
cd babi-shoes
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Configurer Supabase
1. Créer un compte sur [Supabase](https://supabase.com)
2. Créer un nouveau projet
3. Copier les clés depuis Settings > API
4. Créer le fichier `.env` à la racine:
```env
REACT_APP_SUPABASE_URL=votre_supabase_url
REACT_APP_SUPABASE_ANON_KEY=votre_supabase_anon_key
```

### 4. Démarrer l'application
```bash
npm start
```

L'application sera disponible sur `http://localhost:3000`

## 📁 Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── Navbar.js      # Barre de navigation
│   ├── Footer.js      # Pied de page
│   ├── ProductCard.js # Carte produit
│   └── WhatsAppButton.js # Bouton WhatsApp flottant
├── context/            # Contextes React
│   ├── AuthContext.js  # Gestion authentification
│   ├── CartContext.js  # Gestion panier
│   ├── WishlistContext.js # Gestion wishlist
│   └── ThemeContext.js # Gestion thème
├── data/              # Données mock
│   └── products.js    # Produits et catégories
├── pages/             # Pages de l'application
│   ├── Home.js        # Page d'accueil
│   ├── Catalogue.js   # Catalogue avec filtres
│   ├── ProductDetail.js # Détails produit
│   ├── Cart.js        # Panier
│   ├── Login.js       # Connexion
│   ├── Signup.js      # Inscription
│   ├── Profile.js     # Profil utilisateur
│   └── Wishlist.js    # Wishlist
├── App.js             # Composant principal
├── index.js           # Point d'entrée
└── index.css          # Styles globaux
```

## 🎯 Pages & Routes

| Route | Description | Fonctionnalités |
|-------|-------------|----------------|
| `/` | Accueil | Hero section, produits vedettes, catégories |
| `/catalogue` | Catalogue | Filtres, recherche, pagination |
| `/product/:id` | Détails produit | Galerie images, options, commande |
| `/panier` | Panier | Gestion articles, total, commande WhatsApp |
| `/login` | Connexion | Formulaire authentification |
| `/signup` | Inscription | Création compte |
| `/profil` | Profil | Infos utilisateur, historique commandes |
| `/wishlist` | Wishlist | Produits sauvegardés |

## 🛍️ Catégories de Produits

- T-shirts / Polos
- Pantalons / Jeans
- Robes / Jupes
- Vestes / Manteaux
- Chaussures
- Accessoires
- Sous-vêtements / Basics

## 💡 Fonctionnalités Clés

### Gestion du Panier
- Ajout/Suppression d'articles
- Modification des quantités
- Calcul automatique du total
- Persistance localStorage

### WhatsApp Integration
- Messages pré-formatés avec détails commande
- Support pour produits individuels et panier complet
- Lien direct vers conversation WhatsApp

### Thème Personnalisable
- Toggle Sombre/Clair
- Persistance des préférences
- Adaptation automatique des couleurs

### Recherche & Filtres
- Recherche textuelle en temps réel
- Filtres multiples (catégorie, taille, couleur, prix)
- Tri par nom et prix
- Pagination des résultats

## 🔧 Personnalisation

### Ajouter de nouveaux produits
Modifier `src/data/products.js`:
```javascript
{
  id: 17,
  name: "Nouveau Produit",
  price: 15000,
  category: "Catégorie",
  sizes: ["S", "M", "L"],
  colors: ["Noir", "Blanc"],
  images: ["url_image1", "url_image2"],
  description: "Description du produit",
  featured: true/false
}
```

### Personnaliser les couleurs
Modifier `tailwind.config.js` pour adapter les couleurs du thème.

### Modifier le numéro WhatsApp
Remplacer `2250718320443` dans tous les composants par votre numéro.

## 🚀 Build & Déploiement

### Build pour production
```bash
npm run build
```

### Déploiement
Le build est optimisé pour le déploiement sur:
- Vercel
- Netlify
- GitHub Pages
- Tout hébergeur statique

## 📱 Responsive Design

L'application est fully responsive:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🔒 Sécurité

- Authentification via Supabase (JWT)
- Validation des entrées utilisateur
- Protection contre les injections XSS
- HTTPS recommandé en production

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche feature
3. Commit les changements
4. Push vers la branche
5. Créer une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.

## 📞 Support

Pour toute question ou support technique:
- **WhatsApp**: +225 07 18 320 443
- **Email**: contact@babishoes.com

---

**Babi'Shoes** - Votre style streetwear de confiance 🛍️
