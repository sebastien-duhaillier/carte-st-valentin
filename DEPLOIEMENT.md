# 🚀 Guide de déploiement GitHub Pages

## Étapes pour mettre en ligne votre carte Saint-Valentin

### 1. Préparer le repository

1. Créez un nouveau repository sur GitHub
2. Clonez ce projet localement
3. Poussez le code vers votre repository

```bash
git clone https://github.com/VOTRE-USERNAME/VOTRE-REPO.git
cd VOTRE-REPO
# Copiez tous les fichiers de carte-st-valentin ici
git add .
git commit -m "Initial commit - Carte Saint-Valentin"
git push origin main
```

### 2. Activer GitHub Pages

1. Allez dans **Settings** de votre repository
2. Descendez à la section **Pages**
3. Dans **Source**, sélectionnez **Deploy from a branch**
4. Choisissez la branche **main**
5. Laissez le dossier sur **/ (root)**
6. Cliquez **Save**

### 3. Accéder à votre application

Votre application sera disponible à :
```
https://VOTRE-USERNAME.github.io/VOTRE-REPO/html/
```

**⚠️ Important :** L'URL doit finir par `/html/` car c'est là que se trouve `index.html`.

### 4. Partager vos cartes

Les liens de partage générés fonctionneront automatiquement avec votre domaine GitHub Pages :
```
https://VOTRE-USERNAME.github.io/VOTRE-REPO/html/card.html?card=ID-UNIQUE
```

### 5. Mises à jour

Pour mettre à jour votre application :

```bash
# Modifier vos fichiers
git add .
git commit -m "Mise à jour de l'application"
git push origin main
```

GitHub Pages se mettra à jour automatiquement en quelques minutes.

## 🔧 Configuration optionnelle

### Domaine personnalisé

1. Créez un fichier `CNAME` à la racine avec votre domaine :
```
mon-site-saint-valentin.com
```

2. Configurez les DNS de votre domaine pour pointer vers GitHub Pages

### Analytics

Ajoutez Google Analytics en insérant le code de suivi dans `html/index.html` et `html/card.html`.

## 🎯 URL recommandées

- **Page d'accueil** : `https://votre-site.com/html/`
- **Liens directs** : `https://votre-site.com/html/card.html?card=ID`

## ✅ Vérification

Testez que tout fonctionne :

1. ✅ La page d'accueil s'affiche correctement
2. ✅ Vous pouvez créer une carte
3. ✅ L'interface interactive fonctionne
4. ✅ Les liens de partage sont générés correctement
5. ✅ Les animations du bouton "Non" fonctionnent

---

🎉 **Votre carte Saint-Valentin est maintenant en ligne !** 🎉
