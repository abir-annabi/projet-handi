# Guide de Débogage - Authentification

## 🔍 Problèmes Résolus

### 1. Formulaire de connexion amélioré
- ✅ Utilise maintenant le hook `useAuth`
- ✅ Gestion d'état d'authentification centralisée
- ✅ Redirection selon le rôle utilisateur
- ✅ Messages d'erreur améliorés
- ✅ Comptes de test affichés

### 2. Logs de débogage ajoutés
- ✅ Console logs pour tracer les étapes
- ✅ Affichage des données reçues/envoyées
- ✅ Gestion d'erreurs détaillée

## 🧪 Test de l'Authentification

### Étape 1: Vérifier le serveur backend
```bash
# Tester si le serveur répond
node test-auth.js
```

### Étape 2: Test manuel
1. **Démarrer le backend** :
   ```bash
   cd server
   npm install
   npm start
   ```

2. **Démarrer le frontend** :
   ```bash
   npm run dev
   ```

3. **Tester la connexion** :
   - Aller sur http://localhost:3000/connexion
   - Utiliser : `demo@candidat.com` / `demo`
   - Vérifier la console du navigateur (F12)

## 🔧 Comptes de Test Disponibles

### Candidats
- **Email**: `demo@candidat.com` **Mot de passe**: `demo`
- **Email**: `candidat@test.com` **Mot de passe**: `password123`

### Entreprises
- **Email**: `demo@entreprise.com` **Mot de passe**: `demo`
- **Email**: `entreprise@test.com` **Mot de passe**: `password123`

### Admin
- **Email**: `admin@test.com` **Mot de passe**: `admin123`

## 🚨 Diagnostic des Erreurs

### Erreur 404 - Serveur non trouvé
**Cause**: Le serveur backend n'est pas démarré
**Solution**: 
```bash
cd server
npm install
npm start
```

### Erreur 400 - Bad Request
**Cause**: Format des données incorrect
**Solution**: Vérifiée et corrigée - le serveur accepte maintenant `mdp` et `mot_de_passe`

### Erreur 401 - Unauthorized
**Cause**: Identifiants incorrects
**Solution**: Utiliser les comptes de test listés ci-dessus

### Navbar ne s'affiche pas
**Cause**: État d'authentification non synchronisé
**Solution**: Le formulaire utilise maintenant le hook `useAuth`

## 🔄 Workflow de Connexion

1. **Utilisateur saisit** email/mot de passe
2. **Frontend envoie** requête à `http://localhost:4000/api/auth/connexion`
3. **Backend vérifie** les identifiants
4. **Backend retourne** token + données utilisateur
5. **Frontend sauvegarde** dans localStorage
6. **Hook useAuth** met à jour l'état global
7. **Redirection** selon le rôle utilisateur
8. **Navbar s'affiche** automatiquement

## 📊 Logs à Surveiller

### Console Frontend (F12)
```
🔄 Tentative de connexion: {email: "demo@candidat.com", hasPassword: true}
📡 Réponse serveur: 200 OK
📦 Données reçues: {message: "Connexion réussie", donnees: {...}}
```

### Console Backend (Terminal)
```
📥 [AUTH] Tentative de connexion: {email: "demo@candidat.com", hasPassword: true}
✅ [AUTH] Connexion réussie: Sophie Candidat
```

## ✅ Vérifications Finales

- [ ] Serveur backend démarré sur port 4000
- [ ] Frontend démarré sur port 3000
- [ ] Pas d'erreurs dans les consoles
- [ ] Connexion réussie avec compte de test
- [ ] Redirection vers la bonne page
- [ ] Navbar s'affiche après connexion

---

**🎯 L'authentification devrait maintenant fonctionner parfaitement !**