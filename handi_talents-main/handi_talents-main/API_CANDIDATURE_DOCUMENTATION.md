# 📋 API Documentation - Processus de Candidature

## Vue d'ensemble

Le système de candidature permet aux candidats de postuler aux offres d'emploi et aux entreprises de gérer les candidatures reçues.

## 🔐 Authentification

Toutes les routes nécessitent un token JWT dans le header :
```
Authorization: Bearer <token>
```

---

## 👤 Routes Candidat

### 1. Postuler à une offre
```http
POST /api/candidatures/postuler
```

**Body:**
```json
{
  "id_offre": "uuid-de-l-offre",
  "lettre_motivation": "Ma lettre de motivation...",
  "cv_url": "https://example.com/cv.pdf"
}
```

**Réponse:**
```json
{
  "success": true,
  "message": "Candidature envoyée avec succès",
  "data": {
    "id": "uuid-candidature",
    "id_candidat": "uuid-candidat",
    "id_offre": "uuid-offre",
    "statut": "pending",
    "date_postulation": "2024-03-23T10:00:00Z"
  }
}
```

### 2. Consulter mes candidatures
```http
GET /api/candidatures/mes-candidatures
```

**Réponse:**
```json
{
  "success": true,
  "data": [
    {
      "candidature": {
        "id": "uuid",
        "statut": "pending",
        "date_postulation": "2024-03-23T10:00:00Z"
      },
      "offre": {
        "titre": "Développeur Web",
        "localisation": "Paris",
        "type_poste": "cdi"
      },
      "entreprise": {
        "nom": "TechCorp"
      }
    }
  ]
}
```

---

## 🏢 Routes Entreprise

### 1. Consulter toutes les candidatures
```http
GET /api/candidatures/entreprise?page=1&limit=10&statut=pending
```

**Paramètres de requête:**
- `page` (optionnel): Numéro de page (défaut: 1)
- `limit` (optionnel): Nombre d'éléments par page (défaut: 10)
- `statut` (optionnel): Filtrer par statut
- `score_min` (optionnel): Score minimum
- `score_max` (optionnel): Score maximum
- `date_debut` (optionnel): Date de début
- `date_fin` (optionnel): Date de fin

### 2. Candidatures pour une offre spécifique
```http
GET /api/candidatures/offre/:idOffre?page=1&limit=10
```

**Réponse:**
```json
{
  "success": true,
  "data": {
    "candidatures": [
      {
        "candidature": {
          "id": "uuid",
          "statut": "pending",
          "date_postulation": "2024-03-23T10:00:00Z"
        },
        "candidat": {
          "nom": "Jean Dupont",
          "email": "jean@example.com",
          "competences": ["JavaScript", "React"],
          "experience": "3 ans",
          "cv_url": "https://example.com/cv.pdf"
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "totalPages": 3
    }
  }
}
```

### 3. Détails d'une candidature
```http
GET /api/candidatures/:id/details
```

**Réponse:**
```json
{
  "success": true,
  "data": {
    "candidature": {
      "id": "uuid",
      "statut": "pending",
      "lettre_motivation": "Ma motivation...",
      "date_postulation": "2024-03-23T10:00:00Z"
    },
    "candidat": {
      "nom": "Jean Dupont",
      "email": "jean@example.com",
      "telephone": "+33123456789",
      "competences": ["JavaScript", "React"],
      "experience": "3 ans d'expérience",
      "handicap": "Déficience visuelle",
      "cv_url": "https://example.com/cv.pdf"
    },
    "offre": {
      "titre": "Développeur Web",
      "description": "Nous recherchons..."
    }
  }
}
```

### 4. Modifier le statut d'une candidature
```http
PUT /api/candidatures/:id/statut
```

**Body:**
```json
{
  "statut": "shortlisted",
  "notes_entreprise": "Profil intéressant"
}
```

**Statuts possibles:**
- `pending`: En attente
- `shortlisted`: Présélectionné
- `interview_scheduled`: Entretien programmé
- `rejected`: Refusé
- `accepted`: Accepté

### 5. Présélectionner un candidat
```http
POST /api/candidatures/:id/shortlist
```

### 6. Refuser un candidat
```http
POST /api/candidatures/:id/refuser
```

**Body:**
```json
{
  "motif_refus": "Profil ne correspondant pas aux exigences"
}
```

### 7. Accepter un candidat
```http
POST /api/candidatures/:id/accepter
```

### 8. Statistiques des candidatures
```http
GET /api/candidatures/statistiques
```

**Réponse:**
```json
{
  "success": true,
  "data": [
    {
      "statut": "pending",
      "count": 15
    },
    {
      "statut": "shortlisted",
      "count": 8
    },
    {
      "statut": "rejected",
      "count": 12
    }
  ]
}
```

---

## 🎯 Workflow Typique

1. **Candidat postule** → `POST /api/candidatures/postuler`
2. **Entreprise reçoit notification** (automatique)
3. **Entreprise consulte les candidatures** → `GET /api/candidatures/entreprise`
4. **Entreprise filtre par offre** → `GET /api/candidatures/offre/:idOffre`
5. **Entreprise consulte les détails** → `GET /api/candidatures/:id/details`
6. **Entreprise présélectionne** → `POST /api/candidatures/:id/shortlist`
7. **Candidat reçoit notification** (automatique)
8. **Entreprise programme entretien** → `PUT /api/candidatures/:id/statut`
9. **Entreprise accepte/refuse** → `POST /api/candidatures/:id/accepter` ou `/refuser`

---

## 🚨 Codes d'erreur

- `400`: Données invalides ou offre non disponible
- `403`: Accès non autorisé (mauvais rôle ou pas propriétaire)
- `404`: Candidature ou offre non trouvée
- `409`: Candidature déjà existante pour cette offre
- `500`: Erreur serveur

---

## 📊 Notifications automatiques

Le système envoie automatiquement des notifications :
- À l'entreprise quand un candidat postule
- Au candidat quand le statut de sa candidature change