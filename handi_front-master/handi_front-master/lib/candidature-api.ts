import { API_AUTH_URL } from './config';
import { Candidature, StatistiquesCandidatures, ReponsePaginee, ReponseApi } from '@/types/api';

export class CandidatureAPI {
  private static getHeaders() {
    const token = localStorage.getItem('token_auth');
    return {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : '',
    };
  }

  // APIs pour les candidats
  static async postuler(idOffre: string, lettreMotivation: string): Promise<ReponseApi<Candidature>> {
    try {
      const response = await fetch(`${API_AUTH_URL}/api/candidatures/postuler`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({
          id_offre: idOffre,
          lettre_motivation: lettreMotivation
        })
      });

      if (!response.ok) {
        if (response.status === 404) {
          // API pas encore implémentée - simulation locale
          console.warn('⚠️ API candidatures non implémentée - simulation locale');
          
          // Simuler une réponse réussie
          const candidatureSimulee: Candidature = {
            id_candidature: `sim_${Date.now()}`,
            id_offre: idOffre,
            id_candidat: 'current_user',
            statut: 'en_attente',
            lettre_motivation: lettreMotivation,
            date_candidature: new Date().toISOString(),
            date_mise_a_jour: new Date().toISOString(),
            score_compatibilite: Math.floor(Math.random() * 40) + 60 // Score entre 60-100
          };

          // Sauvegarder localement pour la démo
          const candidaturesLocales = JSON.parse(localStorage.getItem('candidatures_locales') || '[]');
          candidaturesLocales.push(candidatureSimulee);
          localStorage.setItem('candidatures_locales', JSON.stringify(candidaturesLocales));

          return {
            message: 'Candidature envoyée avec succès (mode démo)',
            donnees: candidatureSimulee
          };
        }
        
        if (response.status === 409) {
          // Candidature déjà existante
          const errorData = await response.json();
          throw new Error(errorData.message || "Vous avez déjà postulé pour cette offre");
        }
        
        // Autres erreurs
        const errorData = await response.json().catch(() => ({ message: response.statusText }));
        throw new Error(errorData.message || `Erreur ${response.status}: ${response.statusText}`);
      }

      return response.json();
    } catch (error) {
      if (error instanceof TypeError && error.message.includes('fetch')) {
        // Erreur de réseau - mode hors ligne
        console.warn('⚠️ Mode hors ligne - sauvegarde locale');
        
        const candidatureHorsLigne: Candidature = {
          id_candidature: `offline_${Date.now()}`,
          id_offre: idOffre,
          id_candidat: 'current_user',
          statut: 'en_attente',
          lettre_motivation: lettreMotivation,
          date_candidature: new Date().toISOString(),
          date_mise_a_jour: new Date().toISOString(),
          score_compatibilite: Math.floor(Math.random() * 40) + 60
        };

        const candidaturesLocales = JSON.parse(localStorage.getItem('candidatures_locales') || '[]');
        candidaturesLocales.push(candidatureHorsLigne);
        localStorage.setItem('candidatures_locales', JSON.stringify(candidaturesLocales));

        return {
          message: 'Candidature sauvegardée localement (mode hors ligne)',
          donnees: candidatureHorsLigne
        };
      }
      throw error;
    }
  }

  static async getMesCandidatures(
    page = 1, 
    limit = 10, 
    statut?: string
  ): Promise<ReponseApi<ReponsePaginee<Candidature>>> {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...(statut && { statut })
      });

      const response = await fetch(`${API_AUTH_URL}/api/candidatures/mes-candidatures?${params}`, {
        method: 'GET',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        if (response.status === 404) {
          // API pas encore implémentée - utiliser les données locales
          console.warn('⚠️ API mes-candidatures non implémentée - utilisation des données locales');
          
          const candidaturesLocales: Candidature[] = JSON.parse(localStorage.getItem('candidatures_locales') || '[]');
          
          // Filtrer par statut si spécifié
          let candidaturesFiltrees = candidaturesLocales;
          if (statut) {
            candidaturesFiltrees = candidaturesLocales.filter(c => c.statut === statut);
          }

          // Pagination manuelle
          const startIndex = (page - 1) * limit;
          const endIndex = startIndex + limit;
          const candidaturesPaginees = candidaturesFiltrees.slice(startIndex, endIndex);

          // Enrichir avec des données d'offres simulées
          const candidaturesEnrichies = candidaturesPaginees.map(candidature => ({
            ...candidature,
            offre: {
              id_offre: candidature.id_offre,
              titre: `Offre ${candidature.id_offre}`,
              entreprise: 'Entreprise Demo',
              localisation: 'Paris',
              type_contrat: 'CDI',
              salaire_min: 40000,
              salaire_max: 55000,
              competences_requises: ['JavaScript', 'React'],
              date_creation: new Date().toISOString(),
              date_expiration: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
              statut: 'active' as const
            }
          }));

          return {
            message: 'Candidatures chargées depuis le stockage local',
            donnees: {
              donnees: candidaturesEnrichies,
              meta: {
                page,
                limit,
                total: candidaturesFiltrees.length,
                totalPages: Math.ceil(candidaturesFiltrees.length / limit)
              }
            }
          };
        }
        throw new Error(`Erreur ${response.status}: ${response.statusText}`);
      }

      return response.json();
    } catch (error) {
      if (error instanceof TypeError && error.message.includes('fetch')) {
        // Mode hors ligne - données locales uniquement
        const candidaturesLocales: Candidature[] = JSON.parse(localStorage.getItem('candidatures_locales') || '[]');
        
        return {
          message: 'Candidatures chargées en mode hors ligne',
          donnees: {
            donnees: candidaturesLocales.slice(0, limit),
            meta: {
              page: 1,
              limit,
              total: candidaturesLocales.length,
              totalPages: Math.ceil(candidaturesLocales.length / limit)
            }
          }
        };
      }
      throw error;
    }
  }

  // APIs pour les entreprises
  static async getCandidaturesEntreprise(
    page = 1,
    limit = 10,
    filters?: {
      statut?: string;
      id_offre?: string;
      score_min?: number;
      date_debut?: string;
      date_fin?: string;
    }
  ): Promise<ReponseApi<ReponsePaginee<Candidature>>> {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...filters
    });

    const response = await fetch(`${API_AUTH_URL}/api/candidatures/entreprise?${params}`, {
      method: 'GET',
      headers: this.getHeaders()
    });

    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  static async getCandidaturesParOffre(
    idOffre: string,
    page = 1,
    limit = 10,
    statut?: string
  ): Promise<ReponseApi<ReponsePaginee<Candidature>>> {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(statut && { statut })
    });

    const response = await fetch(`${API_AUTH_URL}/api/candidatures/offre/${idOffre}?${params}`, {
      method: 'GET',
      headers: this.getHeaders()
    });

    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  static async getDetailsCandidature(idCandidature: string): Promise<ReponseApi<Candidature>> {
    const response = await fetch(`${API_AUTH_URL}/api/candidatures/${idCandidature}/details`, {
      method: 'GET',
      headers: this.getHeaders()
    });

    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  static async modifierStatut(
    idCandidature: string, 
    statut: string, 
    notesInternes?: string
  ): Promise<ReponseApi<Candidature>> {
    const response = await fetch(`${API_AUTH_URL}/api/candidatures/${idCandidature}/statut`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({
        statut,
        notes_internes: notesInternes
      })
    });

    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  static async preselectionner(
    idCandidature: string, 
    notesInternes?: string
  ): Promise<ReponseApi<Candidature>> {
    const response = await fetch(`${API_AUTH_URL}/api/candidatures/${idCandidature}/shortlist`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ notes_internes: notesInternes })
    });

    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  static async refuser(
    idCandidature: string, 
    motifRefus: string, 
    notesInternes?: string
  ): Promise<ReponseApi<Candidature>> {
    const response = await fetch(`${API_AUTH_URL}/api/candidatures/${idCandidature}/refuser`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({
        motif_refus: motifRefus,
        notes_internes: notesInternes
      })
    });

    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  static async accepter(
    idCandidature: string, 
    notesInternes?: string
  ): Promise<ReponseApi<Candidature>> {
    const response = await fetch(`${API_AUTH_URL}/api/candidatures/${idCandidature}/accepter`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ notes_internes: notesInternes })
    });

    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  static async getStatistiques(): Promise<ReponseApi<StatistiquesCandidatures>> {
    const response = await fetch(`${API_AUTH_URL}/api/candidatures/statistiques`, {
      method: 'GET',
      headers: this.getHeaders()
    });

    if (!response.ok) {
      throw new Error(`Erreur ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }
}