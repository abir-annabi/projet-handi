const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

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
  },
  {
    id_utilisateur: 'abir_candidat',
    nom: 'Abir Utilisateur',
    email: 'abir@gmail.com',
    mot_de_passe: 'abir123',
    role: 'candidat',
    statut: 'actif',
    telephone: '0666777888',
    adresse: 'Adresse Abir'
  }
];

// Stockage temporaire des candidatures
let candidatures = [
  {
    id_candidature: 'cand_001',
    id_offre: 'offre_001',
    id_candidat: 'candidat_demo',
    statut: 'en_attente',
    lettre_motivation: 'Je suis très intéressé par ce poste car il correspond parfaitement à mon profil et à mes aspirations professionnelles.',
    date_candidature: '2024-03-15T10:30:00Z',
    date_mise_a_jour: '2024-03-15T10:30:00Z',
    score_compatibilite: 85
  }
];

// Routes d'authentification
app.post('/api/auth/connexion', (req, res) => {
  try {
    const { email, mot_de_passe, mdp } = req.body;
    const password = mot_de_passe || mdp;

    console.log('📥 [AUTH] Tentative de connexion:', { email, hasPassword: !!password });

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email et mot de passe sont requis',
        erreur: 'DONNEES_MANQUANTES'
      });
    }

    const utilisateur = utilisateursDemo.find(u => 
      u.email.toLowerCase() === email.toLowerCase() && 
      u.mot_de_passe === password
    );

    if (!utilisateur) {
      return res.status(401).json({
        message: 'Email ou mot de passe incorrect',
        erreur: 'IDENTIFIANTS_INVALIDES'
      });
    }

    if (utilisateur.statut !== 'actif') {
      return res.status(403).json({
        message: 'Compte désactivé ou en attente d\'activation',
        erreur: 'COMPTE_INACTIF'
      });
    }

    const token = `demo_token_${utilisateur.id_utilisateur}_${Date.now()}`;
    const { mot_de_passe: _, ...utilisateurSansMotDePasse } = utilisateur;

    console.log('✅ [AUTH] Connexion réussie:', utilisateur.nom);

    res.json({
      message: 'Connexion reussie.',
      donnees: {
        token,
        utilisateur: utilisateurSansMotDePasse
      }
    });

  } catch (error) {
    console.error('❌ [AUTH] Erreur:', error);
    res.status(500).json({
      message: 'Erreur interne du serveur',
      erreur: 'ERREUR_SERVEUR'
    });
  }
});

// Route d'inscription
app.post('/api/auth/inscription', (req, res) => {
  try {
    const { nom, email, mot_de_passe, role, telephone, adresse } = req.body;

    if (!nom || !email || !mot_de_passe || !role) {
      return res.status(400).json({
        message: 'Nom, email, mot de passe et rôle sont requis',
        erreur: 'DONNEES_MANQUANTES'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: 'Format d\'email invalide',
        erreur: 'EMAIL_INVALIDE'
      });
    }

    if (!['candidat', 'entreprise'].includes(role)) {
      return res.status(400).json({
        message: 'Rôle invalide. Doit être "candidat" ou "entreprise"',
        erreur: 'ROLE_INVALIDE'
      });
    }

    const emailExiste = utilisateursDemo.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (emailExiste) {
      return res.status(409).json({
        message: 'Un compte avec cet email existe déjà',
        erreur: 'EMAIL_DEJA_UTILISE'
      });
    }

    const idUtilisateur = `${role}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const nouvelUtilisateur = {
      id_utilisateur: idUtilisateur,
      nom,
      email: email.toLowerCase(),
      mot_de_passe,
      role,
      statut: role === 'entreprise' ? 'en_attente' : 'actif',
      telephone: telephone || '',
      adresse: adresse || '',
      date_creation: new Date().toISOString()
    };

    utilisateursDemo.push(nouvelUtilisateur);

    const token = role === 'candidat' ? `demo_token_${idUtilisateur}_${Date.now()}` : null;
    const { mot_de_passe: _, ...utilisateurSansMotDePasse } = nouvelUtilisateur;

    console.log('✅ [AUTH] Inscription réussie:', nouvelUtilisateur.nom);

    let message = 'Inscription réussie';
    if (role === 'entreprise') {
      message = 'Inscription réussie. Votre compte est en attente de validation par un administrateur.';
    }

    res.status(201).json({
      message,
      donnees: {
        token,
        utilisateur: utilisateurSansMotDePasse,
        activation_requise: role === 'entreprise'
      }
    });

  } catch (error) {
    console.error('❌ [AUTH] Erreur inscription:', error);
    res.status(500).json({
      message: 'Erreur interne du serveur',
      erreur: 'ERREUR_SERVEUR'
    });
  }
});

// Routes de candidatures
app.post('/api/candidatures/postuler', (req, res) => {
  try {
    const { id_offre, lettre_motivation } = req.body;
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Token d\'authentification manquant',
        erreur: 'NON_AUTHENTIFIE'
      });
    }

    if (!id_offre || !lettre_motivation) {
      return res.status(400).json({
        message: 'Données manquantes: id_offre et lettre_motivation sont requis',
        erreur: 'DONNEES_MANQUANTES'
      });
    }

    if (lettre_motivation.length < 50) {
      return res.status(400).json({
        message: 'La lettre de motivation doit contenir au moins 50 caractères',
        erreur: 'LETTRE_TROP_COURTE'
      });
    }

    const idCandidature = `cand_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const nouvelleCandidature = {
      id_candidature: idCandidature,
      id_offre,
      id_candidat: 'candidat_demo',
      statut: 'en_attente',
      lettre_motivation,
      date_candidature: new Date().toISOString(),
      date_mise_a_jour: new Date().toISOString(),
      score_compatibilite: Math.floor(Math.random() * 40) + 60,
      candidat: {
        id_utilisateur: 'candidat_demo',
        nom: 'Sophie Candidat',
        email: 'demo@candidat.com',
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
        statut: 'active'
      }
    };

    candidatures.push(nouvelleCandidature);

    console.log('✅ [API] Nouvelle candidature créée:', idCandidature);

    res.status(201).json({
      message: 'Candidature envoyée avec succès',
      donnees: nouvelleCandidature
    });

  } catch (error) {
    console.error('❌ [API] Erreur candidature:', error);
    res.status(500).json({
      message: 'Erreur interne du serveur',
      erreur: 'ERREUR_SERVEUR'
    });
  }
});

app.get('/api/candidatures/mes-candidatures', (req, res) => {
  try {
    const { page = 1, limit = 10, statut } = req.query;
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Token d\'authentification manquant',
        erreur: 'NON_AUTHENTIFIE'
      });
    }

    // Données de démonstration enrichies
    const candidaturesDemo = [
      {
        id_candidature: 'cand_001',
        id_offre: 'offre_001',
        id_candidat: 'candidat_demo',
        statut: 'en_attente',
        lettre_motivation: 'Je suis très intéressé par ce poste car il correspond parfaitement à mon profil et à mes aspirations professionnelles.',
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
          statut: 'active'
        }
      },
      {
        id_candidature: 'cand_002',
        id_offre: 'offre_002',
        id_candidat: 'candidat_demo',
        statut: 'preselectionne',
        lettre_motivation: 'Passionné par le design UX/UI, je souhaite rejoindre votre équipe créative.',
        date_candidature: '2024-03-12T14:15:00Z',
        date_mise_a_jour: '2024-03-18T16:20:00Z',
        score_compatibilite: 92,
        notes_internes: 'Profil très intéressant',
        offre: {
          id_offre: 'offre_002',
          titre: 'Designer UX/UI Lead',
          entreprise: 'CreativeStudio Pro',
          localisation: 'Lyon',
          type_contrat: 'CDI',
          salaire_min: 45000,
          salaire_max: 55000,
          competences_requises: ['Figma', 'Adobe Creative Suite'],
          date_creation: '2024-02-28T11:00:00Z',
          date_expiration: '2024-04-15T23:59:59Z',
          statut: 'active'
        }
      }
    ];

    // Ajouter les candidatures créées dynamiquement
    const toutesLesCandidatures = [...candidaturesDemo, ...candidatures];

    let candidaturesFiltrees = toutesLesCandidatures;
    if (statut) {
      candidaturesFiltrees = toutesLesCandidatures.filter(c => c.statut === statut);
    }

    const startIndex = (parseInt(page) - 1) * parseInt(limit);
    const endIndex = startIndex + parseInt(limit);
    const candidaturesPaginees = candidaturesFiltrees.slice(startIndex, endIndex);

    console.log('✅ [API] Candidatures récupérées:', candidaturesFiltrees.length);

    res.json({
      message: 'Candidatures récupérées avec succès',
      donnees: {
        donnees: candidaturesPaginees,
        meta: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: candidaturesFiltrees.length,
          totalPages: Math.ceil(candidaturesFiltrees.length / parseInt(limit))
        }
      }
    });

  } catch (error) {
    console.error('❌ [API] Erreur récupération candidatures:', error);
    res.status(500).json({
      message: 'Erreur interne du serveur',
      erreur: 'ERREUR_SERVEUR'
    });
  }
});

// Route de test
app.get('/api/test', (req, res) => {
  res.json({
    message: 'API HandiTalents fonctionnelle !',
    timestamp: new Date().toISOString(),
    port: PORT
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur API HandiTalents démarré sur http://localhost:${PORT}`);
  console.log(`📋 Endpoints disponibles:`);
  console.log(`   POST /api/auth/connexion`);
  console.log(`   POST /api/auth/inscription`);
  console.log(`   POST /api/candidatures/postuler`);
  console.log(`   GET  /api/candidatures/mes-candidatures`);
  console.log(`   GET  /api/test`);
});

module.exports = app;