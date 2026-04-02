# Guide de Test - Authentification

## 🔐 Endpoints d'Authentification Créés

### 1. Connexion
- **Endpoint** : `POST /api/auth/connexion`
- **Body** :
```json
{
  "email": "candidat@test.com",
  "mot_de_passe": "password123"
}
```

### 2. Inscription
- **Endpoint** : `POST /api/auth/inscription`
- **Body** :
```json
{
  "nom": "Nouveau Utilisateur",
  "email": "nouveau@test.com",
  "mot_de_passe": "password123",
  "role": "candidat",
  "telephone": "0123456789",
  "adresse": "123 Rue Test"
}
```

### 3. Vérification Token
- **Endpoint** : `GET /api/auth/verifier`
- **Headers** : `Authorization: Bearer demo_token_...`

## 👥 Comptes de Test Disponibles

### Candidats
```
Email: candidat@test.com
Mot de passe: password123
Rôle: candidat

Email: demo@candidat.com
Mot de passe: demo
Rôle: candidat
```

### Entreprises
```
Email: entreprise@test.com
Mot de passe: password123
Rôle: entreprise

Email: demo@entreprise.com
Mot de passe: demo
Rôle: entreprise
```

### Administrateur
```
Email: admin@test.com
Mot de passe: admin123
Rôle: admin
```

## 🧪 Test Rapide

1. **Allez sur** : http://localhost:3000/connexion
2. **Utilisez un compte de test** (ex: `demo@candidat.com` / `demo`)
3. **Connectez-vous**
4. ✅ **Plus d'erreur 404** pour l'authentification !

## 🎯 Fonctionnalités Implémentées

- ✅ Validation des données d'entrée
- ✅ Vérification email/mot de passe
- ✅ Génération de tokens de démonstration
- ✅ Gestion des rôles (candidat/entreprise/admin)
- ✅ Statuts de compte (actif/en_attente)
- ✅ Messages d'erreur explicites

## 🔄 Workflow Complet

1. **Inscription** → Création du compte
2. **Connexion** → Génération du token
3. **Navigation** → Token vérifié automatiquement
4. **APIs** → Token utilisé pour l'authentification

---

**🎉 L'authentification est maintenant fonctionnelle !**