# 💕 Carte Saint-Valentin - Structure du Projet

## 📁 Organisation des fichiers

### Dossiers principaux
- **`css/`** - Feuilles de style
  - `main.css` - CSS principal avec tous les styles modernes
  - `style.css` - Ancien CSS conservé comme référence
  
- **`js/`** - Scripts JavaScript
  - `app.js` - Script principal pour la création de cartes
  - `card.js` - Script pour l'affichage et interaction des cartes
  - `email-service.js` - Configuration EmailJS
  - `script.js` - Ancien script conservé comme référence
  
- **`html/`** - Pages HTML
  - `index.html` - Page de création de cartes (nouvelle version)
  - `card.html` - Page d'affichage des cartes
  - `index-old.html` - Ancienne version conservée comme référence
  
- **`images/`** - Images des activités
  - Toutes les images d'illustration pour les activités

- **`assets/`** - Ressources diverses (préparé pour les futurs assets)

- **`docs/`** - Documentation
  - `STRUCTURE.md` - Ce fichier

### Fichier principal
- **`index.html`** - Point d'entrée de l'application (utilise la nouvelle structure)

## 🚀 Comment utiliser l'application

1. Ouvrir `index.html` dans un navigateur
2. Remplir le formulaire pour créer une carte personnalisée
3. Partager le lien généré avec votre valentine
4. La personne reçoit la carte et peut choisir une activité

## 🎨 Thèmes disponibles
- **Romantique** - Rose et rouge passion
- **Élégant** - Violet et mauve sophistiqué
- **Moderne** - Vert et bleu contemporain
- **Ludique** - Orange et jaune joyeux

## ✨ Fonctionnalités
- ✅ Création de cartes personnalisées
- ✅ Partage par lien unique
- ✅ Sélection d'activités illustrées
- ✅ Envoi d'email de notification
- ✅ Interface responsive
- ✅ Animations et effets visuels
- ✅ Contraste garanti pour la lisibilité

## 🔧 Configuration
La configuration EmailJS se trouve dans `js/email-service.js`.
Pour modifier les paramètres d'envoi d'emails, éditer ce fichier.
