import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Récupérer les paramètres de requête
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const statut = searchParams.get('statut');
    const id_offre = searchParams.get('id_offre');
    const score_min = searchParams.get('score_min');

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
      id_utilisateur: 'entreprise_123',
      nom: 'Entreprise Demo',
      email: 'contact@entreprise.com',
      role: 'entreprise'
    };

    // Vérifier que l'utilisateur est une entreprise
    if (utilisateurSimule.role !== 'entreprise') {
      return NextResponse.json(
        { 
          message: 'Accès réservé aux entreprises',
          erreur: 'ACCES_REFUSE'
        },
        { status: 403 }
      );
    }

    // Candidatures de démonstration pour l'entreprise
    const candidaturesDemo = [
      {
        id_candidature: 'cand_ent_001',
        id_offre: 'offre_001',
        id_candidat: 'user_456',
        statut: 'en_attente' as const,
        lettre_motivation: 'Développeur passionné avec 5 ans d\'expérience en JavaScript et React. Je suis motivé par les défis techniques et l\'innovation.',
        date_candidature: '2024-03-20T09:15:00Z',
        date_mise_a_jour: '2024-03-20T09:15:00Z',
        score_compatibilite: 87,
        candidat: {
          id_utilisateur: 'user_456',
          nom: 'Marie Dubois',
          email: 'marie.dubois@email.com',
          competences: ['JavaScript', 'React', 'Node.js', 'TypeScript'],
          experience: '5 ans',
          formation: 'Master Informatique'
        },
        offre: {
          id_offre: 'offre_001',
          titre: 'Développeur Full Stack Senior',
          entreprise: 'Entreprise Demo',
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
        id_candidature: 'cand_ent_002',
        id_offre: 'offre_002',
        id_candidat: 'user_789',
        statut: 'preselectionne' as const,
        lettre_motivation: 'Designer UX/UI avec une forte expertise en recherche utilisateur et prototypage. J\'aimerais contribuer à vos projets créatifs.',
        date_candidature: '2024-03-18T14:30:00Z',
        date_mise_a_jour: '2024-03-21T10:45:00Z',
        score_compatibilite: 94,
        notes_internes: 'Excellent portfolio, expérience très pertinente',
        candidat: {
          id_utilisateur: 'user_789',
          nom: 'Pierre Martin',
          email: 'pierre.martin@email.com',
          competences: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'],
          experience: '4 ans',
          formation: 'Master Design'
        },
        offre: {
          id_offre: 'offre_002',
          titre: 'Designer UX/UI Lead',
          entreprise: 'Entreprise Demo',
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
        id_candidature: 'cand_ent_003',
        id_offre: 'offre_001',
        id_candidat: 'user_321',
        statut: 'refuse' as const,
        lettre_motivation: 'Développeur junior motivé, prêt à apprendre et à contribuer à vos projets innovants.',
        date_candidature: '2024-03-16T11:20:00Z',
        date_mise_a_jour: '2024-03-19T16:30:00Z',
        score_compatibilite: 62,
        motif_refus: 'Profil junior, nous recherchons une expérience senior pour ce poste',
        notes_internes: 'Candidat prometteur mais pas assez d\'expérience',
        candidat: {
          id_utilisateur: 'user_321',
          nom: 'Sophie Leroy',
          email: 'sophie.leroy@email.com',
          competences: ['JavaScript', 'HTML', 'CSS'],
          experience: '1 an',
          formation: 'Licence Informatique'
        },
        offre: {
          id_offre: 'offre_001',
          titre: 'Développeur Full Stack Senior',
          entreprise: 'Entreprise Demo',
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
        id_candidature: 'cand_ent_004',
        id_offre: 'offre_003',
        id_candidat: 'user_654',
        statut: 'accepte' as const,
        lettre_motivation: 'Data Analyst expérimenté avec une solide expertise en Python et machine learning. Passionné par l\'analyse de données complexes.',
        date_candidature: '2024-03-14T08:45:00Z',
        date_mise_a_jour: '2024-03-22T14:20:00Z',
        score_compatibilite: 91,
        notes_internes: 'Profil parfait, accepté immédiatement',
        candidat: {
          id_utilisateur: 'user_654',
          nom: 'Thomas Rousseau',
          email: 'thomas.rousseau@email.com',
          competences: ['Python', 'SQL', 'Machine Learning', 'Tableau'],
          experience: '6 ans',
          formation: 'Master Data Science'
        },
        offre: {
          id_offre: 'offre_003',
          titre: 'Data Analyst Senior',
          entreprise: 'Entreprise Demo',
          localisation: 'Marseille',
          type_contrat: 'CDI',
          salaire_min: 45000,
          salaire_max: 55000,
          competences_requises: ['Python', 'SQL', 'Tableau'],
          date_creation: '2024-02-25T08:30:00Z',
          date_expiration: '2024-04-10T23:59:59Z',
          statut: 'active' as const
        }
      }
    ];

    // Appliquer les filtres
    let candidaturesFiltrees = candidaturesDemo;

    if (statut) {
      candidaturesFiltrees = candidaturesFiltrees.filter(c => c.statut === statut);
    }

    if (id_offre) {
      candidaturesFiltrees = candidaturesFiltrees.filter(c => c.id_offre === id_offre);
    }

    if (score_min) {
      const scoreMinNum = parseInt(score_min);
      candidaturesFiltrees = candidaturesFiltrees.filter(c => 
        c.score_compatibilite && c.score_compatibilite >= scoreMinNum
      );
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

    console.log('✅ [API] Candidatures entreprise récupérées:', {
      entreprise: utilisateurSimule.nom,
      total: candidaturesFiltrees.length,
      page,
      filtres: { statut, id_offre, score_min }
    });

    return NextResponse.json(reponse);

  } catch (error) {
    console.error('❌ [API] Erreur lors de la récupération des candidatures entreprise:', error);
    
    return NextResponse.json(
      { 
        message: 'Erreur interne du serveur',
        erreur: 'ERREUR_SERVEUR'
      },
      { status: 500 }
    );
  }
}