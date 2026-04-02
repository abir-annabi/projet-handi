import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Récupérer les données de la requête
    const body = await request.json();
    const { id_offre, lettre_motivation } = body;

    // Validation des données
    if (!id_offre || !lettre_motivation) {
      return NextResponse.json(
        { 
          message: 'Données manquantes: id_offre et lettre_motivation sont requis',
          erreur: 'DONNEES_MANQUANTES'
        },
        { status: 400 }
      );
    }

    if (lettre_motivation.length < 50) {
      return NextResponse.json(
        { 
          message: 'La lettre de motivation doit contenir au moins 50 caractères',
          erreur: 'LETTRE_TROP_COURTE'
        },
        { status: 400 }
      );
    }

    // Récupérer le token d'authentification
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
    // const token = authHeader.substring(7);
    // const utilisateur = await verifierToken(token);

    // Pour l'instant, simuler un utilisateur connecté
    const utilisateurSimule = {
      id_utilisateur: 'user_123',
      nom: 'Candidat Test',
      email: 'candidat@test.com',
      role: 'candidat'
    };

    // Générer un ID unique pour la candidature
    const idCandidature = `cand_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Créer la candidature
    const nouvelleCandidature = {
      id_candidature: idCandidature,
      id_offre,
      id_candidat: utilisateurSimule.id_utilisateur,
      statut: 'en_attente' as const,
      lettre_motivation,
      date_candidature: new Date().toISOString(),
      date_mise_a_jour: new Date().toISOString(),
      score_compatibilite: Math.floor(Math.random() * 40) + 60, // Score entre 60-100
      candidat: {
        id_utilisateur: utilisateurSimule.id_utilisateur,
        nom: utilisateurSimule.nom,
        email: utilisateurSimule.email,
        competences: ['JavaScript', 'React', 'Node.js'],
        experience: '3 ans',
        formation: 'Master Informatique'
      },
      offre: {
        id_offre,
        titre: 'Poste à pourvoir',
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
    };

    // TODO: Sauvegarder en base de données
    // await sauvegarderCandidature(nouvelleCandidature);

    console.log('✅ [API] Nouvelle candidature créée:', {
      id_candidature: idCandidature,
      id_offre,
      candidat: utilisateurSimule.nom,
      date: new Date().toISOString()
    });

    // Réponse de succès
    return NextResponse.json({
      message: 'Candidature envoyée avec succès',
      donnees: nouvelleCandidature
    }, { status: 201 });

  } catch (error) {
    console.error('❌ [API] Erreur lors de la candidature:', error);
    
    return NextResponse.json(
      { 
        message: 'Erreur interne du serveur',
        erreur: 'ERREUR_SERVEUR'
      },
      { status: 500 }
    );
  }
}