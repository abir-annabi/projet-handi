import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Récupérer le token d'authentification
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { 
          message: 'Token d\'authentification manquant',
          erreur: 'TOKEN_MANQUANT'
        },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);

    // Validation basique du token de démonstration
    if (!token.startsWith('demo_token_')) {
      return NextResponse.json(
        { 
          message: 'Token invalide',
          erreur: 'TOKEN_INVALIDE'
        },
        { status: 401 }
      );
    }

    // Extraire l'ID utilisateur du token (format: demo_token_userId_timestamp)
    const tokenParts = token.split('_');
    if (tokenParts.length < 3) {
      return NextResponse.json(
        { 
          message: 'Format de token invalide',
          erreur: 'TOKEN_INVALIDE'
        },
        { status: 401 }
      );
    }

    const userId = tokenParts.slice(2, -1).join('_'); // Récupérer l'ID entre demo_token_ et _timestamp

    // Utilisateurs de démonstration (même liste que connexion)
    const utilisateursDemo = [
      {
        id_utilisateur: 'candidat_123',
        nom: 'Jean Dupont',
        email: 'candidat@test.com',
        role: 'candidat',
        statut: 'actif',
        telephone: '0123456789',
        adresse: '123 Rue de la Paix, Paris'
      },
      {
        id_utilisateur: 'entreprise_456',
        nom: 'Marie Martin',
        email: 'entreprise@test.com',
        role: 'entreprise',
        statut: 'actif',
        telephone: '0987654321',
        adresse: '456 Avenue des Champs, Lyon'
      },
      {
        id_utilisateur: 'admin_789',
        nom: 'Admin Système',
        email: 'admin@test.com',
        role: 'admin',
        statut: 'actif',
        telephone: '0555666777',
        adresse: 'Centre Administratif'
      },
      {
        id_utilisateur: 'candidat_demo',
        nom: 'Sophie Candidat',
        email: 'demo@candidat.com',
        role: 'candidat',
        statut: 'actif',
        telephone: '0111222333',
        adresse: 'Adresse candidat demo'
      },
      {
        id_utilisateur: 'entreprise_demo',
        nom: 'TechCorp Recruteur',
        email: 'demo@entreprise.com',
        role: 'entreprise',
        statut: 'actif',
        telephone: '0444555666',
        adresse: 'Siège social TechCorp'
      }
    ];

    // Rechercher l'utilisateur par ID
    const utilisateur = utilisateursDemo.find(u => u.id_utilisateur === userId);

    if (!utilisateur) {
      return NextResponse.json(
        { 
          message: 'Utilisateur non trouvé',
          erreur: 'UTILISATEUR_INTROUVABLE'
        },
        { status: 404 }
      );
    }

    // Vérifier le statut du compte
    if (utilisateur.statut !== 'actif') {
      return NextResponse.json(
        { 
          message: 'Compte désactivé ou en attente d\'activation',
          erreur: 'COMPTE_INACTIF'
        },
        { status: 403 }
      );
    }

    console.log('✅ [AUTH] Token vérifié:', {
      utilisateur: utilisateur.nom,
      role: utilisateur.role,
      timestamp: new Date().toISOString()
    });

    // Réponse de succès
    return NextResponse.json({
      message: 'Token valide',
      donnees: {
        utilisateur,
        token_valide: true
      }
    }, { status: 200 });

  } catch (error) {
    console.error('❌ [AUTH] Erreur lors de la vérification du token:', error);
    
    return NextResponse.json(
      { 
        message: 'Erreur interne du serveur',
        erreur: 'ERREUR_SERVEUR'
      },
      { status: 500 }
    );
  }
}