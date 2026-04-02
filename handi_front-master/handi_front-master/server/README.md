# Serveur Backend HandiTalents

## 🚀 Installation et Démarrage

### 1. Installer les dépendances
```bash
cd server
npm install
```

### 2. Démarrer le serveur
```bash
npm start
# ou pour le développement avec auto-reload
npm run dev
```

Le serveur sera accessible sur **http://localhost:4000**

## 📋 Endpoints Disponibles

### Authentification
- `POST /api/auth/connexion` - Connexion utilisateur
- `POST /api/auth/inscription` - Inscription utilisateur

### Candidatures
- `POST /api/candidatures/postuler` - Postuler à une offre
- `GET /api/candidatures/mes-candidatures` - Récupérer ses candidatures

### Test
- `GET /api/test` - Vérifier que l'API fonctionne

## 👥 Comptes de Test

### Candidats
- `demo@candidat.com` / `demo`
- `candidat@test.com` / `password123`

### Entreprises
- `demo@entreprise.com` / `demo`
- `entreprise@test.com` / `password123`

### Admin
- `admin@test.com` / `admin123`

## 🧪 Test Rapide

```bash
# Tester l'API
curl http://localhost:4000/api/test

# Tester la connexion
curl -X POST http://localhost:4000/api/auth/connexion \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@candidat.com","mdp":"demo"}'
```