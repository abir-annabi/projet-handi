import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Récupérer les données de la requête
    const body = await request.json();
    const { nom, email, mot_de_passe, role, telephone, adresse } = body;

    // Validation des données obligatoires
    if (!nom || !email || !mot_de_passe || !role) {
      return NextResponse.json(
        { 
          message: 'Nom, email, mot de passe et rôle sont requis',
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

    // Validation du rôle
    if (!['candidat', 'entreprise'].includes(role)) {
      return NextResponse.json(
        { 
          message: 'Rôle invalide. Doit être "candidat" ou "entreprise"',
          erreur: 'ROLE_INVALIDE'
        },
        { status: 400 }
      );
    }

    // Validation mot de passe
    if (mot_de_passe.length < 6) {
      return NextResponse.json(
        { 
          message: 'Le mot de passe doit contenir au moins 6 caractères',
          erreur: 'MOT_DE_PASSE_TROP_COURT'
        },
        { status: 400 }
      );
    }

    // Simuler la vérification d'email existant
    const emailsExistants = [
      'candidat@test.com',
      'entreprise@test.com',
      'admin@test.com',
      'demo@candidat.com',
      'demo@entreprise.com'
    ];

    if (emailsExistants.includes(email.toLowerCase())) {
      return NextResponse.json(
        { 
          message: 'Un compte avec cet email existe déjà',
          erreur: 'EMAIL_DEJA_UTILISE'
        },
        { status: 409 }
      );
    }

    // Générer un ID utilisateur unique
    const idUtilisateur = `${role}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Créer le nouvel utilisateur
    const nouvelUtilisateur = {
      id_utilisateur: idUtilisateur,
      nom,
      email: email.toLowerCase(),
      role,
      statut: role === 'entreprise' ? 'en_attente' : 'actif', // Les entreprises nécessitent une validation
      telephone: telephone || '',
      adresse: adresse || '',
      date_creation: new Date().toISOString()
    };

    // Générer un token de démonstration
    const token = `demo_token_${idUtilisateur}_${Date.now()}`;

    console.log('✅ [AUTH] Inscription réussie:', {
      utilisateur: nouvelUtilisateur.nom,
      email: nouvelUtilisateur.email,
      role: nouvelUtilisateur.role,
      statut: nouvelUtilisateur.statut,
      timestamp: new Date().toISOString()
    });

    // Message selon le rôle
    let message = 'Inscription réussie';
    if (role === 'entreprise') {
      message = 'Inscription réussie. Votre compte est en attente de validation par un administrateur.';
    }

    // Réponse de succès
    return NextResponse.json({
      message,
      donnees: {
        token: role === 'candidat' ? token : null, // Token seulement pour les candidats (actifs immédiatement)
        utilisateur: nouvelUtilisateur,
        activation_requise: role === 'entreprise'
      }
    }, { status: 201 });

  } catch (error) {
    console.error('❌ [AUTH] Erreur lors de l\'inscription:', error);
    
    return NextResponse.json(
      { 
        message: 'Erreur interne du serveur',
        erreur: 'ERREUR_SERVEUR'
      },
      { status: 500 }
    );
  }
}