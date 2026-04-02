export interface ReponseApi<T = unknown> {
  message: string;
  donnees?: T;
}

export interface UtilisateurConnecte {
  id_utilisateur: string;
  nom: string;
  email: string;
  role: string;
  statut: string;
}

export interface DemandeEnAttente {
  id_utilisateur: string;
  nom: string;
  email: string;
  role: string;
  statut: string;
  telephone: string;
  addresse: string;
  created_at: string;
  profil_candidat: Record<string, unknown> | null;
  profil_entreprise: Record<string, unknown> | null;
}

export interface Candidature {
  id_candidature: string;
  id_offre: string;
  id_candidat: string;
  statut: 'en_attente' | 'preselectionne' | 'refuse' | 'accepte';
  lettre_motivation: string;
  date_candidature: string;
  date_mise_a_jour: string;
  notes_internes?: string;
  score_compatibilite?: number;
  motif_refus?: string;
  offre?: OffreEmploi;
  candidat?: ProfilCandidat;
}

export interface OffreEmploi {
  id_offre: string;
  titre: string;
  description: string;
  entreprise: string;
  localisation: string;
  type_contrat: string;
  salaire_min?: number;
  salaire_max?: number;
  competences_requises: string[];
  date_creation: string;
  date_expiration: string;
  statut: 'active' | 'inactive' | 'expiree';
}

export interface ProfilCandidat {
  id_utilisateur: string;
  nom: string;
  email: string;
  telephone?: string;
  competences: string[];
  experience: string;
  formation: string;
  cv_url?: string;
}

export interface StatistiquesCandidatures {
  total: number;
  en_attente: number;
  preselectionne: number;
  refuse: number;
  accepte: number;
  par_offre: Array<{
    id_offre: string;
    titre: string;
    total: number;
  }>;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ReponsePaginee<T> {
  donnees: T[];
  meta: PaginationMeta;
}
