"use client";

import { useState, useEffect } from "react";
import { RouteProtegee } from "@/components/route-protegee";
import { authenticatedFetch, isAuthenticated, getUtilisateurConnecte, requireAuth } from "@/lib/auth-utils";

function MesOffresPage() {
  const [offres, setOffres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);

  useEffect(() => {
    // Vérifier l'authentification au chargement
    if (!requireAuth('entreprise')) {
      setErreur("Accès non autorisé - Connectez-vous en tant qu'entreprise");
      setLoading(false);
      return;
    }
    
    chargerOffres();
  }, []);

  const chargerOffres = async () => {
    console.log("🔄 [OFFRES] Début du chargement des offres...");
    
    try {
      setErreur(null);
      
      // Vérifier l'authentification
      if (!isAuthenticated()) {
        setErreur("Session expirée - Veuillez vous reconnecter");
        setLoading(false);
        return;
      }
      
      const utilisateur = getUtilisateurConnecte();
      console.log("👤 [OFFRES] Utilisateur connecté:", utilisateur?.nom, utilisateur?.role);
      
      console.log("📡 [OFFRES] Tentative de connexion à:", "http://localhost:4000/api/entreprise/offres");
      
      // Utiliser la fonction d'authentification automatique
      const response = await authenticatedFetch("http://localhost:4000/api/entreprise/offres");

      console.log("📊 [OFFRES] Réponse reçue - Status:", response.status);

      if (response.ok) {
        console.log("✅ [OFFRES] Réponse OK - Parsing JSON...");
        const data = await response.json();
        console.log("📦 [OFFRES] Données reçues:", data);
        console.log("📋 [OFFRES] Nombre d'offres:", data.donnees?.offres?.length || 0);
        
        setOffres(data.donnees.offres || []);
        console.log("✅ [OFFRES] Offres chargées avec succès depuis l'API");
        
      } else if (response.status === 404) {
        console.warn("⚠️ [OFFRES] API 404 - Endpoint non trouvé, passage en mode local");
        
        // API pas encore implémentée, utiliser des données de test
        setErreur("API backend non implémentée - Utilisation de données de test");
        
        // Charger des données de test depuis localStorage ou créer des données par défaut
        const offresTest = JSON.parse(localStorage.getItem("offres_test") || "[]");
        console.log("💾 [OFFRES] Données localStorage récupérées:", offresTest);
        
        if (offresTest.length === 0) {
          console.log("🏗️ [OFFRES] Création de données de test par défaut...");
          // Créer des données de test par défaut
          const donneesTest = [
            {
              id_offre: "1",
              titre: "Développeur Full Stack",
              description: "Nous recherchons un développeur passionné pour rejoindre notre équipe dynamique...",
              localisation: "Paris",
              type_poste: "CDI",
              salaire_min: "45000",
              salaire_max: "55000",
              statut: "active",
              date_limite: "2024-04-15",
              created_at: "2024-03-01",
              candidatures_count: 12,
              vues_count: 156
            },
            {
              id_offre: "2",
              titre: "Designer UX/UI",
              description: "Poste de designer pour créer des expériences utilisateur exceptionnelles...",
              localisation: "Lyon",
              type_poste: "CDI", 
              salaire_min: "40000",
              salaire_max: "50000",
              statut: "inactive",
              date_limite: "2024-03-30",
              created_at: "2024-02-15",
              candidatures_count: 8,
              vues_count: 89
            }
          ];
          localStorage.setItem("offres_test", JSON.stringify(donneesTest));
          console.log("💾 [OFFRES] Données de test sauvegardées dans localStorage");
          setOffres(donneesTest);
        } else {
          setOffres(offresTest);
          console.log("✅ [OFFRES] Données chargées depuis localStorage");
        }
        
      } else {
        console.error("❌ [OFFRES] Erreur HTTP:", response.status);
        
        let errorData;
        try {
          errorData = await response.json();
          console.log("📄 [OFFRES] Détails de l'erreur:", errorData);
        } catch (parseError) {
          console.error("❌ [OFFRES] Impossible de parser l'erreur JSON:", parseError);
          const textResponse = await response.text();
          console.log("📄 [OFFRES] Réponse texte brute:", textResponse.substring(0, 200));
          errorData = { message: "Erreur inconnue" };
        }
        
        setErreur(`Erreur lors du chargement des offres: ${errorData.message}`);
        setOffres([]);
      }
    } catch (error) {
      console.error("💥 [OFFRES] Erreur de connexion complète:", error);
      console.error("💥 [OFFRES] Type d'erreur:", error.name);
      console.error("💥 [OFFRES] Message d'erreur:", error.message);
      console.error("💥 [OFFRES] Stack trace:", error.stack);
      
      // Si erreur de connexion, utiliser les données de test en local
      console.warn("⚠️ [OFFRES] Serveur backend inaccessible, utilisation de données locales");
      setErreur("Serveur backend inaccessible - Mode hors ligne activé");
      
      const offresTest = JSON.parse(localStorage.getItem("offres_test") || "[]");
      console.log("💾 [OFFRES] Données de secours chargées:", offresTest.length, "offres");
      setOffres(offresTest);
    } finally {
      console.log("🏁 [OFFRES] Fin du chargement des offres");
      setLoading(false);
    }
  };

  const creerNouvelleOffre = async (nouvelleOffre: any) => {
    console.log("➕ [CRÉATION] Début de la création d'offre...");
    console.log("📝 [CRÉATION] Données de l'offre:", nouvelleOffre);
    
    try {
      setErreur(null);
      
      // Vérifier l'authentification
      if (!isAuthenticated()) {
        setErreur("Session expirée - Veuillez vous reconnecter");
        return;
      }
      
      console.log("📡 [CRÉATION] Envoi POST vers:", "http://localhost:4000/api/entreprise/offres");
      console.log("📦 [CRÉATION] Body envoyé:", JSON.stringify(nouvelleOffre, null, 2));
      
      const response = await authenticatedFetch("http://localhost:4000/api/entreprise/offres", {
        method: "POST",
        body: JSON.stringify(nouvelleOffre)
      });

      console.log("📊 [CRÉATION] Réponse reçue - Status:", response.status);

      if (response.ok) {
        console.log("✅ [CRÉATION] Réponse OK - Parsing JSON...");
        const data = await response.json();
        console.log("📦 [CRÉATION] Données de réponse:", data);
        console.log("🆔 [CRÉATION] ID de l'offre créée:", data.donnees?.id_offre);
        
        setShowCreateModal(false);
        setMessage('Offre créée avec succès !');
        console.log("🔄 [CRÉATION] Rechargement des offres...");
        chargerOffres();
        
      } else if (response.status === 404) {
        console.warn("⚠️ [CRÉATION] API 404 - Endpoint non trouvé, sauvegarde locale");
        
        // Mode local - sauvegarder dans localStorage
        const offresTest = JSON.parse(localStorage.getItem("offres_test") || "[]");
        console.log("💾 [CRÉATION] Offres existantes en local:", offresTest.length);
        
        const nouvelleOffreAvecId = {
          id_offre: Date.now().toString(),
          ...nouvelleOffre,
          statut: 'active',
          created_at: new Date().toISOString(),
          candidatures_count: 0,
          vues_count: 0
        };
        
        console.log("🏗️ [CRÉATION] Nouvelle offre avec ID:", nouvelleOffreAvecId);
        
        offresTest.unshift(nouvelleOffreAvecId);
        localStorage.setItem("offres_test", JSON.stringify(offresTest));
        console.log("💾 [CRÉATION] Sauvegarde localStorage - Total:", offresTest.length, "offres");
        
        setShowCreateModal(false);
        setMessage('Offre créée avec succès ! (Mode local)');
        console.log("🔄 [CRÉATION] Rechargement des offres...");
        chargerOffres();
        
      } else {
        console.error("❌ [CRÉATION] Erreur HTTP:", response.status);
        
        let errorData;
        try {
          errorData = await response.json();
          console.log("📄 [CRÉATION] Détails de l'erreur:", errorData);
          
          // Gestion spécifique des erreurs de validation (400)
          if (response.status === 400 && errorData.erreurs) {
            console.log("🔍 [CRÉATION] Erreurs de validation détectées:", errorData.erreurs);
            
            // Formater les erreurs de validation pour l'utilisateur
            const erreursFormatees = Array.isArray(errorData.erreurs) 
              ? errorData.erreurs.join(', ')
              : typeof errorData.erreurs === 'object'
              ? Object.values(errorData.erreurs).join(', ')
              : errorData.erreurs;
              
            setErreur(`Erreurs de validation : ${erreursFormatees}`);
          } else {
            setErreur(`Erreur lors de la création: ${errorData.message}`);
          }
        } catch (parseError) {
          console.error("❌ [CRÉATION] Impossible de parser l'erreur JSON:", parseError);
          const textResponse = await response.text();
          console.log("📄 [CRÉATION] Réponse texte brute:", textResponse.substring(0, 200));
          setErreur("Erreur lors de la création de l'offre");
        }
      }
    } catch (error) {
      console.error("💥 [CRÉATION] Erreur de connexion complète:", error);
      console.error("💥 [CRÉATION] Type d'erreur:", error.name);
      console.error("💥 [CRÉATION] Message d'erreur:", error.message);
      
      // Mode local en cas d'erreur de connexion
      console.warn("⚠️ [CRÉATION] Serveur inaccessible, sauvegarde locale");
      const offresTest = JSON.parse(localStorage.getItem("offres_test") || "[]");
      console.log("💾 [CRÉATION] Offres existantes en local:", offresTest.length);
      
      const nouvelleOffreAvecId = {
        id_offre: Date.now().toString(),
        ...nouvelleOffre,
        statut: 'active',
        created_at: new Date().toISOString(),
        candidatures_count: 0,
        vues_count: 0
      };
      
      console.log("🏗️ [CRÉATION] Nouvelle offre avec ID (mode hors ligne):", nouvelleOffreAvecId);
      
      offresTest.unshift(nouvelleOffreAvecId);
      localStorage.setItem("offres_test", JSON.stringify(offresTest));
      console.log("💾 [CRÉATION] Sauvegarde localStorage - Total:", offresTest.length, "offres");
      
      setShowCreateModal(false);
      setMessage('Offre créée avec succès ! (Mode hors ligne)');
      console.log("🔄 [CRÉATION] Rechargement des offres...");
      chargerOffres();
    }
    
    console.log("🏁 [CRÉATION] Fin du processus de création");
  };

  const getStatusBadge = (statut: string) => {
    const statusConfig = {
      active: { label: 'Active', class: 'bg-green-100 text-green-800', icon: '✅' },
      inactive: { label: 'Inactive', class: 'bg-gray-100 text-gray-800', icon: '⏸️' },
      pourvue: { label: 'Pourvue', class: 'bg-blue-100 text-blue-800', icon: '🎯' },
      expiree: { label: 'Expirée', class: 'bg-red-100 text-red-800', icon: '⏰' }
    };
    const config = statusConfig[statut] || statusConfig.inactive;
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config.class}`}>
        {config.icon} {config.label}
      </span>
    );
  };

  const changerStatut = async (id: string, nouveauStatut: string) => {
    console.log(`🔄 [STATUT] Changement de statut pour l'offre ${id} vers ${nouveauStatut}`);
    
    try {
      setErreur(null);
      const token = localStorage.getItem("token_auth");
      console.log("🔑 [STATUT] Token utilisé:", token ? `${token.substring(0, 20)}...` : "AUCUN TOKEN");
      
      console.log("📡 [STATUT] Envoi PATCH vers:", `http://localhost:4000/api/entreprise/offres/${id}/statut`);
      console.log("📦 [STATUT] Body envoyé:", JSON.stringify({ statut: nouveauStatut }));
      
      const response = await fetch(`http://localhost:4000/api/entreprise/offres/${id}/statut`, {
        method: "PATCH",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ statut: nouveauStatut })
      });

      console.log("📊 [STATUT] Réponse reçue - Status:", response.status);

      if (response.ok) {
        console.log("✅ [STATUT] Changement réussi côté API");
        const data = await response.json();
        console.log("📦 [STATUT] Données de réponse:", data);
        
        setMessage(`Offre ${nouveauStatut === 'active' ? 'activée' : 'désactivée'} avec succès !`);
        console.log("🔄 [STATUT] Rechargement des offres...");
        chargerOffres();
        
      } else if (response.status === 404) {
        console.warn("⚠️ [STATUT] API 404 - Modification locale");
        
        // Mode local
        const offresTest = JSON.parse(localStorage.getItem("offres_test") || "[]");
        console.log("💾 [STATUT] Offres avant modification:", offresTest.length);
        
        const offresModifiees = offresTest.map((offre: any) => 
          offre.id_offre === id ? { ...offre, statut: nouveauStatut } : offre
        );
        
        console.log("🔧 [STATUT] Offre modifiée trouvée:", offresModifiees.find((o: any) => o.id_offre === id));
        
        localStorage.setItem("offres_test", JSON.stringify(offresModifiees));
        console.log("💾 [STATUT] Sauvegarde localStorage terminée");
        
        setMessage(`Offre ${nouveauStatut === 'active' ? 'activée' : 'désactivée'} avec succès ! (Mode local)`);
        console.log("🔄 [STATUT] Rechargement des offres...");
        chargerOffres();
        
      } else {
        console.error("❌ [STATUT] Erreur HTTP:", response.status);
        const errorData = await response.json().catch(() => ({ message: "Erreur inconnue" }));
        console.log("📄 [STATUT] Détails de l'erreur:", errorData);
        setErreur(`Erreur lors du changement de statut: ${errorData.message}`);
      }
    } catch (error) {
      console.error("💥 [STATUT] Erreur de connexion:", error);
      
      // Mode local en cas d'erreur
      console.warn("⚠️ [STATUT] Serveur inaccessible, modification locale");
      const offresTest = JSON.parse(localStorage.getItem("offres_test") || "[]");
      const offresModifiees = offresTest.map((offre: any) => 
        offre.id_offre === id ? { ...offre, statut: nouveauStatut } : offre
      );
      localStorage.setItem("offres_test", JSON.stringify(offresModifiees));
      
      setMessage(`Offre ${nouveauStatut === 'active' ? 'activée' : 'désactivée'} avec succès ! (Mode hors ligne)`);
      chargerOffres();
    }
    
    console.log("🏁 [STATUT] Fin du changement de statut");
  };

  const supprimerOffre = async (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette offre ?')) {
      console.log(`🗑️ [SUPPRESSION] Début de la suppression de l'offre ${id}`);
      
      try {
        setErreur(null);
        const token = localStorage.getItem("token_auth");
        console.log("🔑 [SUPPRESSION] Token utilisé:", token ? `${token.substring(0, 20)}...` : "AUCUN TOKEN");
        
        console.log("📡 [SUPPRESSION] Envoi DELETE vers:", `http://localhost:4000/api/entreprise/offres/${id}`);
        
        const response = await fetch(`http://localhost:4000/api/entreprise/offres/${id}`, {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        });

        console.log("📊 [SUPPRESSION] Réponse reçue - Status:", response.status);

        if (response.ok) {
          console.log("✅ [SUPPRESSION] Suppression réussie côté API");
          const data = await response.json();
          console.log("📦 [SUPPRESSION] Données de réponse:", data);
          
          setMessage('Offre supprimée avec succès !');
          console.log("🔄 [SUPPRESSION] Rechargement des offres...");
          chargerOffres();
          
        } else if (response.status === 404) {
          console.warn("⚠️ [SUPPRESSION] API 404 - Suppression locale");
          
          // Mode local
          const offresTest = JSON.parse(localStorage.getItem("offres_test") || "[]");
          console.log("💾 [SUPPRESSION] Offres avant suppression:", offresTest.length);
          console.log("🎯 [SUPPRESSION] Recherche de l'offre à supprimer:", id);
          
          const offreASupprimer = offresTest.find((offre: any) => offre.id_offre === id);
          console.log("🎯 [SUPPRESSION] Offre trouvée:", offreASupprimer);
          
          const offresFiltered = offresTest.filter((offre: any) => offre.id_offre !== id);
          console.log("💾 [SUPPRESSION] Offres après suppression:", offresFiltered.length);
          
          localStorage.setItem("offres_test", JSON.stringify(offresFiltered));
          console.log("💾 [SUPPRESSION] Sauvegarde localStorage terminée");
          
          setMessage('Offre supprimée avec succès ! (Mode local)');
          console.log("🔄 [SUPPRESSION] Rechargement des offres...");
          chargerOffres();
          
        } else {
          console.error("❌ [SUPPRESSION] Erreur HTTP:", response.status);
          const errorData = await response.json().catch(() => ({ message: "Erreur inconnue" }));
          console.log("📄 [SUPPRESSION] Détails de l'erreur:", errorData);
          setErreur(`Erreur lors de la suppression: ${errorData.message}`);
        }
      } catch (error) {
        console.error("💥 [SUPPRESSION] Erreur de connexion:", error);
        
        // Mode local en cas d'erreur
        console.warn("⚠️ [SUPPRESSION] Serveur inaccessible, suppression locale");
        const offresTest = JSON.parse(localStorage.getItem("offres_test") || "[]");
        const offresFiltered = offresTest.filter((offre: any) => offre.id_offre !== id);
        localStorage.setItem("offres_test", JSON.stringify(offresFiltered));
        
        setMessage('Offre supprimée avec succès ! (Mode hors ligne)');
        chargerOffres();
      }
      
      console.log("🏁 [SUPPRESSION] Fin du processus de suppression");
    } else {
      console.log("❌ [SUPPRESSION] Suppression annulée par l'utilisateur");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement de vos offres...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes Offres d'Emploi</h1>
            <p className="text-gray-600">Gérez vos offres et suivez leur performance</p>
          </div>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <span>➕</span>
            <span>Créer une offre</span>
          </button>
        </div>

        {/* Messages */}
        {message && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-md mb-6">
            {message}
            <button onClick={() => setMessage(null)} className="float-right text-green-600 hover:text-green-800">×</button>
          </div>
        )}
        {erreur && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md mb-6">
            {erreur}
            <button onClick={() => setErreur(null)} className="float-right text-red-600 hover:text-red-800">×</button>
          </div>
        )}

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-2xl font-bold text-blue-600">{offres.length}</div>
            <div className="text-gray-600">Offres totales</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-2xl font-bold text-green-600">
              {offres.filter(o => o.statut === 'active').length}
            </div>
            <div className="text-gray-600">Offres actives</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-2xl font-bold text-purple-600">
              {offres.reduce((total, o) => total + o.candidatures_count, 0)}
            </div>
            <div className="text-gray-600">Candidatures reçues</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-2xl font-bold text-orange-600">
              {offres.reduce((total, o) => total + o.vues_count, 0)}
            </div>
            <div className="text-gray-600">Vues totales</div>
          </div>
        </div>

        {offres.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune offre créée</h3>
            <p className="text-gray-600 mb-6">Commencez par créer votre première offre d'emploi.</p>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
            >
              Créer ma première offre
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {offres.map((offre) => (
              <div key={offre.id_offre} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{offre.titre}</h3>
                      {getStatusBadge(offre.statut)}
                    </div>
                    <p className="text-gray-600 mb-2">📍 {offre.localisation} • 💼 {offre.type_poste}</p>
                    <p className="text-green-600 font-medium mb-3">
                      💰 {offre.salaire_min} - {offre.salaire_max} €
                    </p>
                    <p className="text-gray-700 line-clamp-2">{offre.description}</p>
                  </div>
                </div>

                {/* Statistiques de l'offre */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-lg font-bold text-purple-600">{offre.candidatures_count}</div>
                    <div className="text-xs text-gray-600">Candidatures</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-orange-600">{offre.vues_count}</div>
                    <div className="text-xs text-gray-600">Vues</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">
                      {new Date(offre.created_at).toLocaleDateString('fr-FR')}
                    </div>
                    <div className="text-xs text-gray-600">Créée le</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-red-600">
                      {new Date(offre.date_limite).toLocaleDateString('fr-FR')}
                    </div>
                    <div className="text-xs text-gray-600">Expire le</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                    📊 Voir candidatures ({offre.candidatures_count})
                  </button>
                  
                  <button className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors">
                    ✏️ Modifier
                  </button>
                  
                  {offre.statut === 'active' ? (
                    <button 
                      onClick={() => changerStatut(offre.id_offre, 'inactive')}
                      className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 transition-colors"
                    >
                      ⏸️ Désactiver
                    </button>
                  ) : (
                    <button 
                      onClick={() => changerStatut(offre.id_offre, 'active')}
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                    >
                      ✅ Activer
                    </button>
                  )}
                  
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors">
                    📈 Statistiques
                  </button>
                  
                  <button 
                    onClick={() => supprimerOffre(offre.id_offre)}
                    className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                  >
                    🗑️ Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal de création d'offre */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Créer une nouvelle offre</h2>
                <button 
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <ModalCreationOffre 
                onSubmit={creerNouvelleOffre}
                onCancel={() => setShowCreateModal(false)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Composant Modal de création d'offre
function ModalCreationOffre({ onSubmit, onCancel }: { onSubmit: (offre: any) => void, onCancel: () => void }) {
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    localisation: '',
    type_poste: 'CDI',
    salaire_min: '',
    salaire_max: '',
    date_limite: '',
    competences_requises: '',
    experience_requise: '',
    niveau_etude: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation côté client
    const erreurs = [];
    
    if (!formData.titre || formData.titre.length < 3) {
      erreurs.push("Le titre doit contenir au moins 3 caractères");
    }
    
    if (!formData.description || formData.description.length < 50) {
      erreurs.push(`La description doit contenir au moins 50 caractères (actuellement: ${formData.description.length})`);
    }
    
    if (!formData.localisation) {
      erreurs.push("La localisation est obligatoire");
    }
    
    if (formData.salaire_min && formData.salaire_max && 
        parseFloat(formData.salaire_min) > parseFloat(formData.salaire_max)) {
      erreurs.push("Le salaire minimum ne peut pas être supérieur au salaire maximum");
    }
    
    if (erreurs.length > 0) {
      alert(`Erreurs de validation :\n\n${erreurs.join('\n')}`);
      return;
    }

    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Titre du poste *
            <span className="text-xs text-gray-500 ml-2">
              (Minimum 3 caractères)
            </span>
          </label>
          <input
            type="text"
            name="titre"
            value={formData.titre}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              formData.titre.length > 0 && formData.titre.length < 3 
                ? 'border-red-300 bg-red-50' 
                : formData.titre.length >= 3 
                ? 'border-green-300 bg-green-50'
                : 'border-gray-300'
            }`}
            placeholder="Ex: Développeur Full Stack"
            required
          />
          {formData.titre.length > 0 && formData.titre.length < 3 && (
            <p className="text-xs text-red-600 mt-1">
              Le titre doit contenir au moins 3 caractères
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Localisation *
          </label>
          <input
            type="text"
            name="localisation"
            value={formData.localisation}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: Paris, Lyon, Télétravail"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Type de poste
          </label>
          <select
            name="type_poste"
            value={formData.type_poste}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="CDI">CDI</option>
            <option value="CDD">CDD</option>
            <option value="Stage">Stage</option>
            <option value="Freelance">Freelance</option>
            <option value="Alternance">Alternance</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Salaire minimum (€)
          </label>
          <input
            type="number"
            name="salaire_min"
            value={formData.salaire_min}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="35000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Salaire maximum (€)
          </label>
          <input
            type="number"
            name="salaire_max"
            value={formData.salaire_max}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="45000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date limite de candidature
          </label>
          <input
            type="date"
            name="date_limite"
            value={formData.date_limite}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description du poste *
            <span className="text-xs text-gray-500 ml-2">
              (Minimum 50 caractères - Actuellement: {formData.description.length})
            </span>
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              formData.description.length > 0 && formData.description.length < 50 
                ? 'border-red-300 bg-red-50' 
                : formData.description.length >= 50 
                ? 'border-green-300 bg-green-50'
                : 'border-gray-300'
            }`}
            placeholder="Décrivez le poste, les missions, l'environnement de travail... (minimum 50 caractères)"
            required
          />
          {formData.description.length > 0 && formData.description.length < 50 && (
            <p className="text-xs text-red-600 mt-1">
              Encore {50 - formData.description.length} caractère(s) requis
            </p>
          )}
          {formData.description.length >= 50 && (
            <p className="text-xs text-green-600 mt-1">
              ✓ Description suffisamment détaillée
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Compétences requises
          </label>
          <input
            type="text"
            name="competences_requises"
            value={formData.competences_requises}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="JavaScript, React, Node.js..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Expérience requise
          </label>
          <input
            type="text"
            name="experience_requise"
            value={formData.experience_requise}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="2-3 ans, Débutant accepté..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Niveau d'étude
          </label>
          <input
            type="text"
            name="niveau_etude"
            value={formData.niveau_etude}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Bac+3, Master, Autodidacte..."
          />
        </div>
      </div>

      <div className="flex justify-end space-x-4 pt-6 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={
            !formData.titre || 
            formData.titre.length < 3 || 
            !formData.description || 
            formData.description.length < 50 || 
            !formData.localisation
          }
          className={`px-6 py-2 rounded-md transition-colors ${
            !formData.titre || 
            formData.titre.length < 3 || 
            !formData.description || 
            formData.description.length < 50 || 
            !formData.localisation
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          Créer l'offre
        </button>
      </div>
    </form>
  );
}

export default function MesOffresPageProtegee() {
  return (
    <RouteProtegee rolesAutorises={["entreprise"]}>
      <MesOffresPage />
    </RouteProtegee>
  );
}