import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Récupérer les données de la requête
    const body = await request.json();
    console.log('📥 [AUTH] Données reçues:', body);
    
    const { email, mot_de_passe, mdp } = body;

    // Accepter les deux formats : mot_de_passe ou mdp
    const password = mot_de_passe || mdp;

    // Validation des données
    if (!email || !password) {
      return NextResponse.json(
        { 
          message: 'Email et mot de passe sont requis',
          erreur: 'DONNEES_MANQUANTES'
        },
        { status: 400 }
      );
    }

    // Validation format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { 
          message: 'Format d\'email invalide',
          erreur: 'EMAIL_INVALIDE'
        },
        { status: 400 }
      );
    }

    // Utilisateurs de démonstration
    const utilisateursDemo = [
      {
        id_utilisateur: 'candidat_123',
        nom: 'Jean Dupont',
        email: 'candidat@test.com',
        mot_de_passe: 'password123',
        role: 'candidat',
        statut: 'actif',
        telephone: '0123456789',
        adresse: '123 Rue de la Paix, Paris'
      },
      {
        id_utilisateur: 'entreprise_456',
        nom: 'Marie Martin',
        email: 'entreprise@test.com',
        mot_de_passe: 'password123',
        role: 'entreprise',
        statut: 'actif',
        telephone: '0987654321',
        adresse: '456 Avenue des Champs, Lyon'
      },
      {
        id_utilisateur: 'admin_789',
        nom: 'Admin Système',
        email: 'admin@test.com',
        mot_de_passe: 'admin123',
        role: 'admin',
        statut: 'actif',
        telephone: '0555666777',
        adresse: 'Centre Administratif'
      },
      // Comptes de test supplémentaires
      {
        id_utilisateur: 'candidat_demo',
        nom: 'Sophie Candidat',
        email: 'demo@candidat.com',
        mot_de_passe: 'demo',
        role: 'candidat',
        statut: 'actif',
        telephone: '0111222333',
        adresse: 'Adresse candidat demo'
      },
      {
        id_utilisateur: 'entreprise_demo',
        nom: 'TechCorp Recruteur',
        email: 'demo@entreprise.com',
        mot_de_passe: 'demo',
        role: 'entreprise',
        statut: 'actif',
        telephone: '0444555666',
        adresse: 'Siège social TechCorp'
      }
    ];

    // Rechercher l'utilisateur
    const utilisateur = utilisateursDemo.find(u => 
      u.email.toLowerCase() === email.toLowerCase() && 
      u.mot_de_passe === password
    );

    if (!utilisateur) {
      return NextResponse.json(
        { 
          message: 'Email ou mot de passe incorrect',
          erreur: 'IDENTIFIANTS_INVALIDES'
        },
        { status: 401 }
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

    // Générer un token de démonstration
    const token = `demo_token_${utilisateur.id_utilisateur}_${Date.now()}`;

    // Préparer les données utilisateur (sans le mot de passe)
    const { mot_de_passe: _, ...utilisateurSansMotDePasse } = utilisateur;

    console.log('✅ [AUTH] Connexion réussie:', {
      utilisateur: utilisateur.nom,
      email: utilisateur.email,
      role: utilisateur.role,
      timestamp: new Date().toISOString()
    });

    // Réponse de succès
    return NextResponse.json({
      message: 'Connexion réussie',
      donnees: {
        token,
        utilisateur: utilisateurSansMotDePasse
      }
    }, { status: 200 });

  } catch (error) {
    console.error('❌ [AUTH] Erreur lors de la connexion:', error);
    
    return NextResponse.json(
      { 
        message: 'Erreur interne du serveur',
        erreur: 'ERREUR_SERVEUR'
      },
      { status: 500 }
    );
  }
}