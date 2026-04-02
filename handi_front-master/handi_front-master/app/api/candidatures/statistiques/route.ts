import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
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

    // Statistiques de démonstration
    const statistiques = {
      total: 47,
      en_attente: 18,
      preselectionne: 12,
      refuse: 9,
      accepte: 8,
      par_offre: [
        {
          id_offre: 'offre_001',
          titre: 'Développeur Full Stack Senior',
          total: 15
        },
        {
          id_offre: 'offre_002',
          titre: 'Designer UX/UI Lead',
          total: 12
        },
        {
          id_offre: 'offre_003',
          titre: 'Data Analyst',
          total: 8
        },
        {
          id_offre: 'offre_004',
          titre: 'Chef de Projet Digital',
          total: 7
        },
        {
          id_offre: 'offre_005',
          titre: 'Développeur Mobile Flutter',
          total: 5
        }
      ]
    };

    console.log('✅ [API] Statistiques récupérées pour:', utilisateurSimule.nom);

    return NextResponse.json({
      message: 'Statistiques récupérées avec succès',
      donnees: statistiques
    });

  } catch (error) {
    console.error('❌ [API] Erreur lors de la récupération des statistiques:', error);
    
    return NextResponse.json(
      { 
        message: 'Erreur interne du serveur',
        erreur: 'ERREUR_SERVEUR'
      },
      { status: 500 }
    );
  }
}