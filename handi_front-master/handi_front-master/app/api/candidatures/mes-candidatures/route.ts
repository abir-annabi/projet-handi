import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Récupérer les paramètres de requête
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const statut = searchParams.get('statut');

    // Vérifier l'authentification
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { 
          message: 'Token d\'authentification manquant',
          erreur: 'NON_AUTHENTIFIE'
        },
        { status: 401 }
      );
    }

    // TODO: Vérifier le token et récupérer l'utilisateur
    const utilisateurSimule = {
      id_utilisateur: 'user_123',
      nom: 'Candidat Test',
      email: 'candidat@test.com',
      role: 'candidat'
    };

    // Données de démonstration
    const candidaturesDemo = [
      {
        id_candidature: 'cand_001',
        id_offre: 'offre_001',
        id_candidat: utilisateurSimule.id_utilisateur,
        statut: 'en_attente' as const,
        lettre_motivation: 'Je suis très intéressé par ce poste car il correspond parfaitement à mon profil et à mes aspirations professionnelles. Mon expérience en développement web me permettra de contribuer efficacement à vos projets.',
        date_candidature: '2024-03-15T10:30:00Z',
        date_mise_a_jour: '2024-03-15T10:30:00Z',
        score_compatibilite: 85,
        offre: {
          id_offre: 'offre_001',
          titre: 'Développeur Full Stack Senior',
          entreprise: 'TechCorp Innovation',
          localisation: 'Paris',
          type_contrat: 'CDI',
          salaire_min: 50000,
          salaire_max: 65000,
          competences_requises: ['JavaScript', 'React', 'Node.js'],
          date_creation: '2024-03-01T09:00:00Z',
          date_expiration: '2024-04-30T23:59:59Z',
          statut: 'active' as const
        }
      },
      {
        id_candidature: 'cand_002',
        id_offre: 'offre_002',
        id_candidat: utilisateurSimule.id_utilisateur,
        statut: 'preselectionne' as const,
        lettre_motivation: 'Passionné par le design UX/UI, je souhaite rejoindre votre équipe créative pour développer des interfaces utilisateur innovantes et intuitives.',
        date_candidature: '2024-03-12T14:15:00Z',
        date_mise_a_jour: '2024-03-18T16:20:00Z',
        score_compatibilite: 92,
        notes_internes: 'Profil très intéressant, expérience solide en design',
        offre: {
          id_offre: 'offre_002',
          titre: 'Designer UX/UI Lead',
          entreprise: 'CreativeStudio Pro',
          localisation: 'Lyon',
          type_contrat: 'CDI',
          salaire_min: 45000,
          salaire_max: 55000,
          competences_requises: ['Figma', 'Adobe Creative Suite', 'Prototyping'],
          date_creation: '2024-02-28T11:00:00Z',
          date_expiration: '2024-04-15T23:59:59Z',
          statut: 'active' as const
        }
      },
      {
        id_candidature: 'cand_003',
        id_offre: 'offre_003',
        id_candidat: utilisateurSimule.id_utilisateur,
        statut: 'refuse' as const,
        lettre_motivation: 'Analyste de données expérimenté, je suis motivé pour rejoindre votre équipe et contribuer à vos projets d\'analyse et de business intelligence.',
        date_candidature: '2024-03-08T09:45:00Z',
        date_mise_a_jour: '2024-03-20T11:30:00Z',
        score_compatibilite: 68,
        motif_refus: 'Profil intéressant mais nous recherchons une expérience plus spécialisée en machine learning',
        offre: {
          id_offre: 'offre_003',
          titre: 'Data Analyst',
          entreprise: 'DataVision Analytics',
          localisation: 'Marseille',
          type_contrat: 'CDI',
          salaire_min: 40000,
          salaire_max: 50000,
          competences_requises: ['Python', 'SQL', 'Tableau'],
          date_creation: '2024-02-25T08:30:00Z',
          date_expiration: '2024-04-10T23:59:59Z',
          statut: 'active' as const
        }
      },
      {
        id_candidature: 'cand_004',
        id_offre: 'offre_004',
        id_candidat: utilisateurSimule.id_utilisateur,
        statut: 'accepte' as const,
        lettre_motivation: 'Fort de mon expérience en gestion de projet digital, je suis enthousiaste à l\'idée de piloter vos projets innovants et de coordonner vos équipes techniques.',
        date_candidature: '2024-03-05T16:20:00Z',
        date_mise_a_jour: '2024-03-22T10:15:00Z',
        score_compatibilite: 88,
        notes_internes: 'Excellent candidat, expérience parfaite pour le poste',
        offre: {
          id_offre: 'offre_004',
          titre: 'Chef de Projet Digital',
          entreprise: 'Digital Solutions',
          localisation: 'Toulouse',
          type_contrat: 'CDI',
          salaire_min: 48000,
          salaire_max: 58000,
          competences_requises: ['Gestion de projet', 'Agile', 'Scrum'],
          date_creation: '2024-02-20T13:45:00Z',
          date_expiration: '2024-04-05T23:59:59Z',
          statut: 'active' as const
        }
      }
    ];

    // Filtrer par statut si spécifié
    let candidaturesFiltrees = candidaturesDemo;
    if (statut) {
      candidaturesFiltrees = candidaturesDemo.filter(c => c.statut === statut);
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const candidaturesPaginees = candidaturesFiltrees.slice(startIndex, endIndex);

    const reponse = {
      message: 'Candidatures récupérées avec succès',
      donnees: {
        donnees: candidaturesPaginees,
        meta: {
          page,
          limit,
          total: candidaturesFiltrees.length,
          totalPages: Math.ceil(candidaturesFiltrees.length / limit)
        }
      }
    };

    console.log('✅ [API] Candidatures récupérées:', {
      utilisateur: utilisateurSimule.nom,
      total: candidaturesFiltrees.length,
      page,
      statut: statut || 'tous'
    });

    return NextResponse.json(reponse);

  } catch (error) {
    console.error('❌ [API] Erreur lors de la récupération des candidatures:', error);
    
    return NextResponse.json(
      { 
        message: 'Erreur interne du serveur',
        erreur: 'ERREUR_SERVEUR'
      },
      { status: 500 }
    );
  }
}