# 🎨 Guide Frontend - Processus de Candidature

## Vue d'ensemble

Ce guide détaille les interfaces à implémenter côté frontend pour le processus de candidature.

---

## 👤 Interface Candidat

### 1. Page de Candidature
**Route:** `/offres/:id/postuler`

**Composants nécessaires:**
```jsx
// CandidatureForm.jsx
const CandidatureForm = ({ offreId }) => {
  const [formData, setFormData] = useState({
    lettre_motivation: '',
    cv_url: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/candidatures/postuler', {
        id_offre: offreId,
        ...formData
      });
      // Rediriger vers mes candidatures
      navigate('/mes-candidatures');
    } catch (error) {
      // Gérer les erreurs
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Lettre de motivation</label>
        <textarea 
          value={formData.lettre_motivation}
          onChange={(e) => setFormData({...formData, lettre_motivation: e.target.value})}
          placeholder="Expliquez pourquoi vous êtes intéressé par ce poste..."
        />
      </div>
      
      <div>
        <label>CV (URL)</label>
        <input 
          type="url"
          value={formData.cv_url}
          onChange={(e) => setFormData({...formData, cv_url: e.target.value})}
          placeholder="https://example.com/mon-cv.pdf"
        />
      </div>
      
      <button type="submit">Postuler</button>
    </form>
  );
};
```

### 2. Page Mes Candidatures
**Route:** `/mes-candidatures`

**Fonctionnalités:**
- Liste des candidatures avec statut
- Filtrage par statut
- Détails de chaque candidature

```jsx
// MesCandidatures.jsx
const MesCandidatures = () => {
  const [candidatures, setCandidatures] = useState([]);
  const [filtreStatut, setFiltreStatut] = useState('');

  useEffect(() => {
    fetchMesCandidatures();
  }, []);

  const fetchMesCandidatures = async () => {
    const response = await api.get('/candidatures/mes-candidatures');
    setCandidatures(response.data.data);
  };

  const getStatutColor = (statut) => {
    const colors = {
      pending: 'orange',
      shortlisted: 'blue',
      interview_scheduled: 'purple',
      accepted: 'green',
      rejected: 'red'
    };
    return colors[statut] || 'gray';
  };

  return (
    <div>
      <h1>Mes Candidatures</h1>
      
      {/* Filtres */}
      <select value={filtreStatut} onChange={(e) => setFiltreStatut(e.target.value)}>
        <option value="">Tous les statuts</option>
        <option value="pending">En attente</option>
        <option value="shortlisted">Présélectionné</option>
        <option value="interview_scheduled">Entretien programmé</option>
        <option value="accepted">Accepté</option>
        <option value="rejected">Refusé</option>
      </select>

      {/* Liste des candidatures */}
      <div className="candidatures-list">
        {candidatures.map(candidature => (
          <div key={candidature.candidature.id} className="candidature-card">
            <h3>{candidature.offre.titre}</h3>
            <p>{candidature.entreprise.nom}</p>
            <p>{candidature.offre.localisation}</p>
            <span 
              className={`statut ${getStatutColor(candidature.candidature.statut)}`}
            >
              {candidature.candidature.statut}
            </span>
            <p>Postulé le: {new Date(candidature.candidature.date_postulation).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
```

---

## 🏢 Interface Entreprise

### 1. Dashboard Candidatures
**Route:** `/entreprise/candidatures`

**Fonctionnalités:**
- Vue d'ensemble des candidatures
- Statistiques
- Filtres avancés

```jsx
// DashboardCandidatures.jsx
const DashboardCandidatures = () => {
  const [candidatures, setCandidatures] = useState([]);
  const [statistiques, setStatistiques] = useState([]);
  const [filtres, setFiltres] = useState({
    statut: '',
    page: 1,
    limit: 10
  });

  useEffect(() => {
    fetchCandidatures();
    fetchStatistiques();
  }, [filtres]);

  const fetchCandidatures = async () => {
    const params = new URLSearchParams(filtres);
    const response = await api.get(`/candidatures/entreprise?${params}`);
    setCandidatures(response.data.data);
  };

  const fetchStatistiques = async () => {
    const response = await api.get('/candidatures/statistiques');
    setStatistiques(response.data.data);
  };

  return (
    <div>
      <h1>Gestion des Candidatures</h1>
      
      {/* Statistiques */}
      <div className="stats-grid">
        {statistiques.map(stat => (
          <div key={stat.statut} className="stat-card">
            <h3>{stat.count}</h3>
            <p>{stat.statut}</p>
          </div>
        ))}
      </div>

      {/* Filtres */}
      <div className="filtres">
        <select 
          value={filtres.statut} 
          onChange={(e) => setFiltres({...filtres, statut: e.target.value})}
        >
          <option value="">Tous les statuts</option>
          <option value="pending">En attente</option>
          <option value="shortlisted">Présélectionnés</option>
        </select>
      </div>

      {/* Liste des candidatures */}
      <CandidaturesList candidatures={candidatures} />
    </div>
  );
};
```

### 2. Candidatures par Offre
**Route:** `/entreprise/offres/:id/candidatures`

```jsx
// CandidaturesParOffre.jsx
const CandidaturesParOffre = ({ offreId }) => {
  const [candidatures, setCandidatures] = useState([]);
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    fetchCandidaturesOffre();
  }, [offreId]);

  const fetchCandidaturesOffre = async () => {
    const response = await api.get(`/candidatures/offre/${offreId}`);
    setCandidatures(response.data.data.candidatures);
    setPagination(response.data.data.pagination);
  };

  const handleActionCandidat = async (candidatureId, action) => {
    try {
      await api.post(`/candidatures/${candidatureId}/${action}`);
      fetchCandidaturesOffre(); // Rafraîchir la liste
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  return (
    <div>
      <h1>Candidatures pour cette offre</h1>
      
      <div className="candidatures-grid">
        {candidatures.map(candidature => (
          <div key={candidature.candidature.id} className="candidat-card">
            <div className="candidat-info">
              <h3>{candidature.candidat.nom}</h3>
              <p>{candidature.candidat.email}</p>
              <p>Âge: {candidature.candidat.age}</p>
              <p>Secteur: {candidature.candidat.secteur}</p>
              
              {/* Compétences */}
              <div className="competences">
                {candidature.candidat.competences?.map(comp => (
                  <span key={comp} className="competence-tag">{comp}</span>
                ))}
              </div>
              
              {/* CV */}
              {candidature.candidat.cv_url && (
                <a href={candidature.candidat.cv_url} target="_blank">
                  Voir le CV
                </a>
              )}
            </div>

            {/* Actions */}
            <div className="actions">
              <button 
                onClick={() => handleActionCandidat(candidature.candidature.id, 'shortlist')}
                className="btn-shortlist"
              >
                Présélectionner
              </button>
              <button 
                onClick={() => handleActionCandidat(candidature.candidature.id, 'refuser')}
                className="btn-reject"
              >
                Refuser
              </button>
              <button 
                onClick={() => handleActionCandidat(candidature.candidature.id, 'accepter')}
                className="btn-accept"
              >
                Accepter
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <Pagination 
        current={pagination.page}
        total={pagination.totalPages}
        onChange={(page) => {/* Gérer changement de page */}}
      />
    </div>
  );
};
```

### 3. Détails d'une Candidature
**Route:** `/entreprise/candidatures/:id`

```jsx
// DetailsCandidature.jsx
const DetailsCandidature = ({ candidatureId }) => {
  const [candidature, setCandidature] = useState(null);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    fetchDetailsCandidature();
  }, [candidatureId]);

  const fetchDetailsCandidature = async () => {
    const response = await api.get(`/candidatures/${candidatureId}/details`);
    setCandidature(response.data.data);
    setNotes(response.data.data.candidature.notes_entreprise || '');
  };

  const updateStatut = async (nouveauStatut) => {
    try {
      await api.put(`/candidatures/${candidatureId}/statut`, {
        statut: nouveauStatut,
        notes_entreprise: notes
      });
      fetchDetailsCandidature();
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  if (!candidature) return <div>Chargement...</div>;

  return (
    <div className="candidature-details">
      <h1>Détails de la candidature</h1>
      
      {/* Informations candidat */}
      <div className="candidat-section">
        <h2>Candidat</h2>
        <p><strong>Nom:</strong> {candidature.candidat.nom}</p>
        <p><strong>Email:</strong> {candidature.candidat.email}</p>
        <p><strong>Téléphone:</strong> {candidature.candidat.telephone}</p>
        <p><strong>Âge:</strong> {candidature.candidat.age}</p>
        <p><strong>Handicap:</strong> {candidature.candidat.handicap}</p>
        <p><strong>Expérience:</strong> {candidature.candidat.experience}</p>
      </div>

      {/* Lettre de motivation */}
      <div className="motivation-section">
        <h2>Lettre de motivation</h2>
        <p>{candidature.candidature.lettre_motivation}</p>
      </div>

      {/* Notes entreprise */}
      <div className="notes-section">
        <h2>Notes internes</h2>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ajoutez vos notes sur ce candidat..."
        />
      </div>

      {/* Actions */}
      <div className="actions">
        <button onClick={() => updateStatut('shortlisted')}>
          Présélectionner
        </button>
        <button onClick={() => updateStatut('interview_scheduled')}>
          Programmer entretien
        </button>
        <button onClick={() => updateStatut('accepted')}>
          Accepter
        </button>
        <button onClick={() => updateStatut('rejected')}>
          Refuser
        </button>
      </div>
    </div>
  );
};
```

---

## 🎨 Styles CSS Recommandés

```css
/* Candidature Cards */
.candidature-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  background: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.candidat-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  margin-bottom: 16px;
}

/* Statuts */
.statut {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
  text-transform: uppercase;
}

.statut.orange { background: #fff3cd; color: #856404; }
.statut.blue { background: #d1ecf1; color: #0c5460; }
.statut.green { background: #d4edda; color: #155724; }
.statut.red { background: #f8d7da; color: #721c24; }

/* Compétences */
.competences {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 8px 0;
}

.competence-tag {
  background: #e9ecef;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
}

/* Actions */
.actions {
  display: flex;
  gap: 8px;
}

.btn-shortlist { background: #007bff; color: white; }
.btn-accept { background: #28a745; color: white; }
.btn-reject { background: #dc3545; color: white; }

/* Statistiques */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
```

---

## 🔧 Utilitaires JavaScript

```javascript
// api.js - Configuration Axios
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000/api',
});

// Intercepteur pour ajouter le token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

// utils/candidature.js - Utilitaires
export const getStatutLabel = (statut) => {
  const labels = {
    pending: 'En attente',
    shortlisted: 'Présélectionné',
    interview_scheduled: 'Entretien programmé',
    accepted: 'Accepté',
    rejected: 'Refusé'
  };
  return labels[statut] || statut;
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('fr-FR');
};
```

---

## 📱 Responsive Design

Assurez-vous que les interfaces sont adaptées aux mobiles :

```css
@media (max-width: 768px) {
  .candidat-card {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .actions {
    width: 100%;
    justify-content: space-between;
    margin-top: 16px;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
```

---

## 🚀 Fonctionnalités Avancées à Implémenter

1. **Notifications en temps réel** (WebSocket)
2. **Filtres avancés** (compétences, expérience, etc.)
3. **Export des candidatures** (PDF, Excel)
4. **Système de notation** des candidats
5. **Historique des actions** sur chaque candidature
6. **Templates de réponse** pour les refus
7. **Calendrier d'entretiens** intégré