# Guide des Interfaces de Candidature

Ce guide explique comment utiliser toutes les interfaces frontend implémentées pour le système de candidatures.

## 🎯 Vue d'ensemble

Le système de candidatures comprend des interfaces complètes pour :
- **Candidats** : Postuler et suivre leurs candidatures
- **Entreprises** : Gérer les candidatures reçues et prendre des décisions
- **Statistiques** : Analyser les performances de recrutement

## 📱 Interfaces Candidat

### 1. Formulaire de Candidature (`FormulaireCandidature`)

**Localisation** : `components/formulaire-candidature.tsx`

**Utilisation** :
```tsx
import { FormulaireCandidature } from '@/components/formulaire-candidature';

<FormulaireCandidature
  offre={offreSelectionnee}
  onSuccess={() => {
    // Action après candidature réussie
    alert('Candidature envoyée !');
  }}
  onCancel={() => {
    // Action d'annulation
    setModalOuvert(false);
  }}
/>
```

**Fonctionnalités** :
- ✅ Affichage des détails de l'offre
- ✅ Saisie de lettre de motivation (minimum 50 caractères)
- ✅ Validation en temps réel
- ✅ Gestion d'erreurs
- ✅ Interface responsive

### 2. Mes Candidatures (`MesCandidatures`)

**Localisation** : `components/mes-candidatures.tsx`

**Utilisation** :
```tsx
import { MesCandidatures } from '@/components/mes-candidatures';

// Dans une page protégée pour candidats
<MesCandidatures />
```

**Fonctionnalités** :
- ✅ Liste paginée des candidatures
- ✅ Filtrage par statut
- ✅ Badges de statut colorés
- ✅ Affichage des scores de compatibilité
- ✅ Détails des offres associées
- ✅ Motifs de refus (si applicable)

### 3. Page Candidatures Candidat

**Localisation** : `app/candidat/candidatures/page.tsx`

**Accès** : `/candidat/candidatures` (candidats connectés uniquement)

## 🏢 Interfaces Entreprise

### 1. Gestion des Candidatures (`GestionCandidaturesEntreprise`)

**Localisation** : `components/gestion-candidatures-entreprise.tsx`

**Utilisation** :
```tsx
import { GestionCandidaturesEntreprise } from '@/components/gestion-candidatures-entreprise';

<GestionCandidaturesEntreprise />
```

**Fonctionnalités** :
- ✅ Liste paginée avec filtres avancés
- ✅ Actions rapides : Présélectionner, Refuser, Accepter
- ✅ Modal de détails complets
- ✅ Gestion des notes internes
- ✅ Motifs de refus obligatoires

**Actions disponibles** :
- **Présélectionner** : Marque une candidature comme intéressante
- **Refuser** : Rejette avec motif obligatoire
- **Accepter** : Valide la candidature (depuis présélectionné)

### 2. Statistiques des Candidatures (`StatistiquesCandidatures`)

**Localisation** : `components/statistiques-candidatures.tsx`

**Utilisation** :
```tsx
import { StatistiquesCandidatures } from '@/components/statistiques-candidatures';

<StatistiquesCandidatures />
```

**Métriques affichées** :
- ✅ Total des candidatures
- ✅ Répartition par statut (avec pourcentages)
- ✅ Candidatures par offre
- ✅ Indicateurs visuels colorés

### 3. Candidatures par Offre (`CandidaturesParOffre`)

**Localisation** : `components/candidatures-par-offre.tsx`

**Utilisation** :
```tsx
import { CandidaturesParOffre } from '@/components/candidatures-par-offre';

<CandidaturesParOffre
  idOffre="offre_123"
  titreOffre="Développeur Full Stack"
  onClose={() => setModalOuvert(false)}
/>
```

**Fonctionnalités** :
- ✅ Vue dédiée par offre
- ✅ Filtrage par statut
- ✅ Pagination
- ✅ Détails complets des candidatures

### 4. Page Candidatures Entreprise

**Localisation** : `app/entreprise/candidatures/page.tsx`

**Accès** : `/entreprise/candidatures` (entreprises connectées uniquement)

**Onglets disponibles** :
- **Gestion des candidatures** : Interface principale de gestion
- **Statistiques** : Vue d'ensemble des métriques

## 🔄 Intégration dans les Offres

### Page des Offres Mise à Jour

**Localisation** : `app/offres/page.tsx`

**Nouvelles fonctionnalités** :
- ✅ Bouton "Postuler" ouvre le formulaire de candidature
- ✅ Modal intégré pour candidature rapide
- ✅ Vérification des droits (candidats uniquement)

## 🛠 API et Services

### Service API (`CandidatureAPI`)

**Localisation** : `lib/candidature-api.ts`

**Méthodes disponibles** :

#### Pour les Candidats :
```typescript
// Postuler à une offre
await CandidatureAPI.postuler(idOffre, lettreMotivation);

// Récupérer ses candidatures
await CandidatureAPI.getMesCandidatures(page, limit, statut?);
```

#### Pour les Entreprises :
```typescript
// Toutes les candidatures avec filtres
await CandidatureAPI.getCandidaturesEntreprise(page, limit, filtres);

// Candidatures par offre spécifique
await CandidatureAPI.getCandidaturesParOffre(idOffre, page, limit, statut?);

// Détails d'une candidature
await CandidatureAPI.getDetailsCandidature(idCandidature);

// Actions sur les candidatures
await CandidatureAPI.preselectionner(idCandidature, notes?);
await CandidatureAPI.refuser(idCandidature, motif, notes?);
await CandidatureAPI.accepter(idCandidature, notes?);

// Statistiques
await CandidatureAPI.getStatistiques();
```

### Types TypeScript

**Localisation** : `types/api.ts`

**Types principaux** :
- `Candidature` : Structure complète d'une candidature
- `OffreEmploi` : Détails d'une offre d'emploi
- `ProfilCandidat` : Informations du candidat
- `StatistiquesCandidatures` : Métriques de performance
- `ReponsePaginee<T>` : Réponse avec pagination

## 🎨 Styles et UX

### Design System

**Couleurs des statuts** :
- 🟡 **En attente** : `bg-yellow-100 text-yellow-800`
- 🔵 **Présélectionné** : `bg-blue-100 text-blue-800`
- 🔴 **Refusé** : `bg-red-100 text-red-800`
- 🟢 **Accepté** : `bg-green-100 text-green-800`

**Scores de compatibilité** :
- 🟢 **80%+** : Excellent (vert)
- 🟡 **60-79%** : Bon (jaune)
- 🔴 **<60%** : Faible (rouge)

### Responsive Design

Toutes les interfaces sont optimisées pour :
- ✅ Desktop (1024px+)
- ✅ Tablet (768px-1023px)
- ✅ Mobile (320px-767px)

## 🔐 Sécurité et Permissions

### Contrôles d'Accès

- **Candidats** : Peuvent uniquement voir leurs propres candidatures
- **Entreprises** : Voient seulement les candidatures pour leurs offres
- **Authentification** : Token JWT requis pour toutes les opérations

### Validation des Données

- ✅ Lettre de motivation : minimum 50 caractères
- ✅ Motif de refus : obligatoire lors du refus
- ✅ Vérification des rôles utilisateur
- ✅ Sanitisation des entrées

## 📊 Pagination et Performance

### Stratégie de Pagination

- **Taille par défaut** : 10 éléments par page
- **Navigation** : Boutons précédent/suivant + numéros de page
- **Métadonnées** : Total, page actuelle, nombre total de pages

### Optimisations

- ✅ Chargement à la demande
- ✅ États de chargement visuels
- ✅ Gestion d'erreurs robuste
- ✅ Debouncing sur les filtres

## 🚀 Utilisation Pratique

### Workflow Candidat

1. **Navigation** → Page des offres (`/offres`)
2. **Sélection** → Clic sur "Postuler"
3. **Candidature** → Remplissage du formulaire
4. **Suivi** → Consultation dans "Mes candidatures"

### Workflow Entreprise

1. **Réception** → Notification de nouvelle candidature
2. **Évaluation** → Consultation des détails
3. **Décision** → Présélection, refus ou acceptation
4. **Suivi** → Statistiques et reporting

### Intégration dans l'Application

```tsx
// Dans le layout ou une page protégée
import { RouteProtegee } from '@/components/route-protegee';
import { MesCandidatures } from '@/components/mes-candidatures';

export default function CandidaturesPage() {
  return (
    <RouteProtegee rolesAutorises={["candidat"]}>
      <div className="container mx-auto px-4 py-8">
        <MesCandidatures />
      </div>
    </RouteProtegee>
  );
}
```

## 🔧 Configuration et Déploiement

### Variables d'Environnement

Assurez-vous que `API_AUTH_URL` est configuré dans `lib/config.ts` :

```typescript
export const API_AUTH_URL = process.env.NEXT_PUBLIC_API_AUTH_URL ?? "http://localhost:4000";
```

### Tests

Pour tester les interfaces :

1. **Candidat** : Connectez-vous comme candidat et naviguez vers `/candidat/candidatures`
2. **Entreprise** : Connectez-vous comme entreprise et naviguez vers `/entreprise/candidatures`
3. **Candidature** : Testez le processus complet depuis `/offres`

## 📝 Notes Importantes

- Toutes les interfaces sont **responsive** et **accessibles**
- La **pagination** est gérée automatiquement
- Les **erreurs** sont affichées de manière user-friendly
- Le **chargement** est indiqué visuellement
- Les **permissions** sont vérifiées côté client et serveur

## 🎯 Prochaines Étapes

Pour étendre le système :

1. **Notifications** : Alertes en temps réel
2. **Filtres avancés** : Recherche par compétences, expérience
3. **Export** : PDF des candidatures
4. **Intégration** : Calendrier pour les entretiens
5. **Analytics** : Métriques avancées de recrutement

---

**✅ Le système de candidatures est maintenant complet et prêt à l'utilisation !**