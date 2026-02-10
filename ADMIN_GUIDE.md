# 🔐 Guide Admin - Gestion des Projets

## 📍 Accès à l'Admin

Pour accéder à la page d'administration :

```
http://localhost:3000/admin
```

ou en production :

```
https://ton-domaine.com/admin
```

---

## 🔑 Connexion

**Mot de passe par défaut** : `admin123`

⚠️ **IMPORTANT** : Changez ce mot de passe avant de déployer !

### Comment changer le mot de passe :

Ouvrez `/app/admin/page.tsx` et modifiez la ligne 17 :

```tsx
const ADMIN_PASSWORD = 'ton-nouveau-mot-de-passe-sécurisé';
```

---

## ✨ Fonctionnalités

### 1. ➕ Ajouter un Projet

1. Remplissez le formulaire "Ajouter un Projet" :
   - **Titre** : Nom du projet (peut inclure des emojis !)
   - **Description** : Description détaillée
   - **Tags** : Mots-clés séparés par des virgules

2. Cliquez sur "Ajouter le projet"

**Exemple** :
```
Titre: 🚀 Application Mobile
Description: Application de productivité avec gamification
Tags: React Native, Firebase, Design
```

### 2. ✏️ Modifier un Projet

1. Cliquez sur "✏️ Modifier" sur le projet
2. Modifiez les champs
3. Cliquez sur "✅ Sauvegarder"
4. Ou "❌ Annuler" pour revenir

### 3. 🗑️ Supprimer un Projet

1. Cliquez sur "🗑️ Supprimer"
2. Confirmez la suppression

⚠️ **Attention** : Cette action est irréversible (sauf si vous avez un backup JSON) !

---

## 💾 Backup & Restauration

### Export (Backup)

Pour sauvegarder vos projets :

1. Cliquez sur "📥 Export JSON"
2. Un fichier `portfolio-projects-backup.json` sera téléchargé
3. **Conservez ce fichier en lieu sûr !**

### Import (Restauration)

Pour restaurer vos projets :

1. Cliquez sur "📤 Import JSON"
2. Sélectionnez votre fichier `.json`
3. Les projets seront restaurés

⚠️ L'import **remplace** tous les projets existants !

---

## 📊 Où sont stockées les données ?

Les projets sont stockés dans **localStorage** du navigateur :

- **Clé** : `portfolio-projects`
- **Format** : JSON
- **Persistance** : Tant que le cache n'est pas vidé

### Avantages :
✅ Pas besoin de backend
✅ Pas de base de données
✅ Simple et rapide
✅ Gratuit

### Limites :
❌ Données locales au navigateur
❌ Si vous changez de navigateur → pas de projets
❌ Si cache vidé → projets perdus

**Solution** : Faites des exports réguliers !

---

## 🔄 Workflow Recommandé

### Édition de projets :

```
1. Aller sur /admin
2. Se connecter
3. Modifier les projets
4. Export JSON (backup)
5. Retour au site pour vérifier
6. Conserver le JSON en sécurité
```

### Avant de déployer :

```
1. Export JSON de vos projets actuels
2. Déployer le site
3. Accéder à /admin en production
4. Import JSON pour restaurer les projets
```

---

## 🎨 Structure des Données

Format JSON d'un projet :

```json
{
  "id": "1706123456789",
  "title": "🚀 Mon Projet",
  "description": "Description de mon super projet",
  "tags": ["React", "TypeScript", "Design"]
}
```

### Champs :

- **id** : Généré automatiquement (timestamp)
- **title** : String (peut contenir des emojis)
- **description** : String (texte libre)
- **tags** : Array de strings

---

## 💡 Astuces

### Emojis dans les titres

Vous pouvez ajouter des emojis directement :

```
🌸 Projet Flora
☕ CoffeeTime
🎨 Creative Studio
🚀 Application Mobile
💻 Site Web
```

### Tags efficaces

Gardez les tags courts et pertinents :

✅ Bien :
- React
- Design
- Mobile
- API

❌ À éviter :
- Développement web avec React et TypeScript
- Application mobile Android et iOS

### Organisation

Mettez les projets les plus importants **en premier** (ils apparaîtront dans l'ordre).

---

## 🚨 Sécurité

### ⚠️ IMPORTANT

1. **Changez le mot de passe** avant de déployer
2. **N'utilisez PAS** `admin123` en production
3. Faites des **exports réguliers**
4. **Protégez** vos fichiers JSON de backup

### Niveau de sécurité actuel :

- ✅ Mot de passe requis
- ✅ Session persistante
- ❌ Pas de hash du mot de passe
- ❌ Pas de limite de tentatives
- ❌ Pas d'authentification forte

**Pour un site public** : Ce niveau est suffisant pour empêcher les modifications accidentelles.

**Pour un site sensible** : Utilisez une vraie solution backend avec auth forte.

---

## 🐛 Troubleshooting

### Les projets ne s'affichent pas

1. Vérifiez la console (F12)
2. Vérifiez localStorage :
   ```js
   localStorage.getItem('portfolio-projects')
   ```
3. Si null → pas de projets sauvegardés
4. Ajoutez des projets via l'admin

### Les modifications ne sont pas sauvegardées

1. Vérifiez que localStorage est activé
2. Vérifiez qu'il reste de l'espace
3. Essayez en navigation normale (pas privée)

### Export ne fonctionne pas

1. Vérifiez les permissions du navigateur
2. Essayez un autre navigateur
3. Copiez le JSON manuellement depuis la console :
   ```js
   console.log(localStorage.getItem('portfolio-projects'))
   ```

### Import échoue

1. Vérifiez que le fichier est bien du JSON valide
2. Vérifiez le format des données
3. Testez avec un fichier d'export récent

---

## 🔄 Mise à jour vers un Backend

Si vous voulez passer à un vrai backend plus tard :

### Options recommandées :

1. **Supabase** (gratuit, facile)
2. **Firebase** (gratuit, Google)
3. **MongoDB Atlas** (gratuit)
4. **Vercel KV** (intégré avec Vercel)

### Migration :

1. Export JSON des projets actuels
2. Setup du backend
3. Créer API endpoints (GET/POST/PUT/DELETE)
4. Modifier `Projects.tsx` pour fetch depuis l'API
5. Modifier `admin/page.tsx` pour utiliser l'API
6. Import des données depuis JSON

---

## 📚 Ressources

- Next.js App Router : https://nextjs.org/docs/app
- localStorage API : https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- JSON format : https://www.json.org/

---

## ✅ Checklist de Déploiement

Avant de déployer :

- [ ] Mot de passe admin changé
- [ ] Export JSON de backup fait
- [ ] Projets testés en local
- [ ] Admin testé en local
- [ ] Export/Import testés
- [ ] README lu et compris

**Vous êtes prêt ! 🚀**

---

**Besoin d'aide ?** Consultez la doc ou modifiez `/app/admin/page.tsx` directement.

**Bon admin ! ☕✨**
