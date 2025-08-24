# Tunisie Télécom - Gestion des Contrats B2B

## Système d'Authentification

Ce projet implémente un système d'authentification complet où seuls les utilisateurs inscrits peuvent accéder à la plateforme de gestion des contrats.

### Fonctionnalités

- ✅ **Inscription** : Création de nouveaux comptes utilisateurs
- ✅ **Connexion** : Authentification avec email et mot de passe
- ✅ **Protection des routes** : Seuls les utilisateurs connectés peuvent accéder aux pages protégées
- ✅ **Gestion des sessions** : Persistance de la session utilisateur
- ✅ **Déconnexion** : Fermeture de session sécurisée
- ✅ **Interface d'administration** : Gestion des utilisateurs (optionnel)

### Structure du Projet

```
├── lib/
│   ├── auth-context.tsx     # Contexte d'authentification
│   └── init-users.ts        # Script d'initialisation des utilisateurs
├── components/
│   ├── protected-route.tsx  # Composant de protection des routes
│   └── user-info.tsx        # Affichage des infos utilisateur
├── app/
│   ├── login/page.tsx       # Page de connexion
│   ├── register/page.tsx    # Page d'inscription
│   ├── contracts/          # Pages protégées (nécessitent une connexion)
│   └── admin/page.tsx      # Page d'administration
```

### Comment ça fonctionne

1. **Inscription** : Les utilisateurs créent un compte avec leurs informations
2. **Connexion** : Vérification des identifiants contre la base de données locale
3. **Protection** : Toutes les pages sensibles sont protégées par le composant `ProtectedRoute`
4. **Session** : L'état de connexion est persisté dans le localStorage
5. **Déconnexion** : Nettoyage des données de session

### Utilisation

#### 1. Initialiser des utilisateurs de test

Ouvrez la console du navigateur et exécutez :

```javascript
// Importer les fonctions
import { initTestUsers, clearTestData } from './lib/init-users.js'

// Créer des utilisateurs de test
initTestUsers()

// Ou nettoyer les données
clearTestData()
```

#### 2. Comptes de test disponibles

Après initialisation, vous pouvez vous connecter avec :

- **Admin** : `admin@tunisietelecom.tn` / `admin123`
- **John Doe** : `john.doe@entreprise.com` / `password123`
- **Jane Smith** : `jane.smith@entreprise.com` / `password123`

#### 3. Créer un nouveau compte

1. Allez sur `/register`
2. Remplissez le formulaire d'inscription
3. Connectez-vous avec vos identifiants

### Sécurité

- Les mots de passe sont stockés en clair dans le localStorage (pour la démo)
- En production, utilisez un backend avec hachage des mots de passe
- Validation côté client et serveur
- Protection CSRF recommandée

### Pages Protégées

Les pages suivantes nécessitent une authentification :

- `/contracts` - Liste des contrats
- `/contracts/add` - Ajout de contrat
- `/contracts/edit/[id]` - Modification de contrat
- `/admin` - Administration des utilisateurs

### Redirection Automatique

- Les utilisateurs non connectés sont automatiquement redirigés vers `/login`
- Les utilisateurs connectés sont redirigés vers `/contracts` depuis `/login` et `/register`

### Personnalisation

Vous pouvez modifier :

- Les règles de validation des mots de passe dans `auth-context.tsx`
- L'interface utilisateur dans les composants
- Les messages d'erreur et de succès
- Les redirections après connexion/déconnexion

### Développement

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Ouvrir http://localhost:3000
```

### Production

Pour un déploiement en production :

1. Remplacez le localStorage par une vraie base de données
2. Implémentez le hachage des mots de passe (bcrypt)
3. Ajoutez des tokens JWT pour la session
4. Configurez HTTPS
5. Ajoutez une validation côté serveur
6. Implémentez la récupération de mot de passe

---

**Note** : Ce système utilise le localStorage pour la démonstration. En production, utilisez une vraie base de données et un backend sécurisé. 