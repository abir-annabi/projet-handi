"use client";

import { useState, useEffect } from "react";
import { construireUrlApi } from "@/lib/config";
import { UtilisateurConnecte } from "@/types/api";

interface ProfilCandidatProps {
  utilisateur: UtilisateurConnecte;
}

interface ProfilCandidatData {
  nom: string;
  email: string;
  telephone: string;
  addresse: string;
  competences: string[];
  experience: string;
  formation: string;
  handicap: string;
  cv_url?: string;
  disponibilite: string;
  salaire_souhaite: string;
}

export function ProfilCandidat({ utilisateur }: ProfilCandidatProps) {
  const [profil, setProfil] = useState<ProfilCandidatData>({
    nom: utilisateur.nom || "",
    email: utilisateur.email || "",
    telephone: "",
    addresse: "",
    competences: [],
    experience: "",
    formation: "",
    handicap: "",
    disponibilite: "Immédiate",
    salaire_souhaite: ""
  });

  const [nouvelleCompetence, setNouvelleCompetence] = useState("");
  const [chargement, setChargement] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [modeEdition, setModeEdition] = useState(false);

  useEffect(() => {
    chargerProfil();
  }, []);

  const chargerProfil = async () => {
    console.log("🔄 [PROFIL] Chargement du profil candidat...");
    console.log("🔍 [PROFIL] ID utilisateur:", utilisateur.id_utilisateur);
    
    try {
      const token = localStorage.getItem("token_auth");
      console.log("🔑 [PROFIL] Token:", token ? `${token.substring(0, 20)}...` : "AUCUN TOKEN");
      
      const apiUrl = construireUrlApi(`/api/candidats/profil/${utilisateur.id_utilisateur}`);
      console.log("📡 [PROFIL] Tentative de connexion à:", apiUrl);
      
      const response = await fetch(apiUrl, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      console.log("📊 [PROFIL] Réponse reçue - Status:", response.status);

      if (response.ok) {
        const data = await response.json();
        console.log("📦 [PROFIL] Données reçues:", data);
        
        if (data.donnees) {
          setProfil(prev => ({ ...prev, ...data.donnees }));
          console.log("✅ [PROFIL] Profil chargé depuis l'API");
        }
      } else if (response.status === 404) {
        console.warn("⚠️ [PROFIL] API 404 - Endpoint non trouvé, utilisation de données locales");
        
        // Charger les données depuis localStorage ou utiliser les données utilisateur de base
        const profilLocal = localStorage.getItem(`profil_candidat_${utilisateur.id_utilisateur}`);
        
        if (profilLocal) {
          const profilData = JSON.parse(profilLocal);
          console.log("💾 [PROFIL] Données localStorage récupérées:", profilData);
          setProfil(prev => ({ ...prev, ...profilData }));
        } else {
          console.log("🏗️ [PROFIL] Création de données de base depuis utilisateur connecté");
          // Utiliser les données de base de l'utilisateur connecté
          const profilBase = {
            nom: utilisateur.nom || "",
            email: utilisateur.email || "",
            telephone: utilisateur.telephone || "",
            addresse: utilisateur.addresse || "",
            competences: [],
            experience: "",
            formation: "",
            handicap: "",
            disponibilite: "Immédiate",
            salaire_souhaite: ""
          };
          
          setProfil(prev => ({ ...prev, ...profilBase }));
          // Sauvegarder dans localStorage pour la prochaine fois
          localStorage.setItem(`profil_candidat_${utilisateur.id_utilisateur}`, JSON.stringify(profilBase));
          console.log("💾 [PROFIL] Données de base sauvegardées dans localStorage");
        }
        
        console.log("✅ [PROFIL] Profil chargé depuis les données locales");
      } else {
        console.error("❌ [PROFIL] Erreur HTTP:", response.status);
        const errorText = await response.text();
        console.log("📄 [PROFIL] Détails de l'erreur:", errorText);
      }
    } catch (error) {
      console.error("💥 [PROFIL] Erreur lors du chargement du profil:", error);
      
      // En cas d'erreur de connexion, utiliser les données locales
      console.warn("⚠️ [PROFIL] Serveur inaccessible, utilisation de données locales");
      const profilLocal = localStorage.getItem(`profil_candidat_${utilisateur.id_utilisateur}`);
      
      if (profilLocal) {
        const profilData = JSON.parse(profilLocal);
        setProfil(prev => ({ ...prev, ...profilData }));
        console.log("💾 [PROFIL] Données de secours chargées depuis localStorage");
      } else {
        // Utiliser au minimum les données de l'utilisateur connecté
        setProfil(prev => ({
          ...prev,
          nom: utilisateur.nom || "",
          email: utilisateur.email || "",
          telephone: utilisateur.telephone || "",
          addresse: utilisateur.addresse || ""
        }));
        console.log("🔄 [PROFIL] Utilisation des données utilisateur de base");
      }
    }
    
    console.log("🏁 [PROFIL] Fin du chargement du profil");
  };

  const sauvegarderProfil = async () => {
    console.log("💾 [PROFIL] Début de la sauvegarde...");
    setChargement(true);
    setMessage(null);
    setErreur(null);

    try {
      const token = localStorage.getItem("token_auth");
      console.log("🔑 [PROFIL] Token pour sauvegarde:", token ? `${token.substring(0, 20)}...` : "AUCUN TOKEN");
      console.log("📦 [PROFIL] Données à sauvegarder:", profil);
      
      const apiUrl = construireUrlApi("/api/candidats/profil");
      console.log("📡 [PROFIL] Envoi PUT vers:", apiUrl);
      
      const response = await fetch(apiUrl, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(profil)
      });

      console.log("📊 [PROFIL] Réponse sauvegarde - Status:", response.status);

      if (response.ok) {
        const resultat = await response.json();
        console.log("📦 [PROFIL] Réponse sauvegarde:", resultat);
        
        setMessage("Profil mis à jour avec succès !");
        setModeEdition(false);
        
        // Mettre à jour les données utilisateur dans localStorage
        const utilisateurData = localStorage.getItem("utilisateur_connecte");
        if (utilisateurData) {
          const utilisateurParse = JSON.parse(utilisateurData);
          utilisateurParse.nom = profil.nom;
          utilisateurParse.email = profil.email;
          localStorage.setItem("utilisateur_connecte", JSON.stringify(utilisateurParse));
          console.log("🔄 [PROFIL] Données utilisateur mises à jour dans localStorage");
        }
        
        console.log("✅ [PROFIL] Sauvegarde réussie via API");
        
      } else if (response.status === 404) {
        console.warn("⚠️ [PROFIL] API 404 - Sauvegarde locale");
        
        // Sauvegarder en local
        localStorage.setItem(`profil_candidat_${utilisateur.id_utilisateur}`, JSON.stringify(profil));
        
        // Mettre à jour aussi les données utilisateur de base
        const utilisateurData = localStorage.getItem("utilisateur_connecte");
        if (utilisateurData) {
          const utilisateurParse = JSON.parse(utilisateurData);
          utilisateurParse.nom = profil.nom;
          utilisateurParse.email = profil.email;
          utilisateurParse.telephone = profil.telephone;
          utilisateurParse.addresse = profil.addresse;
          localStorage.setItem("utilisateur_connecte", JSON.stringify(utilisateurParse));
        }
        
        setMessage("Profil mis à jour avec succès ! (Mode local)");
        setModeEdition(false);
        console.log("✅ [PROFIL] Sauvegarde locale réussie");
        
      } else {
        const resultat = await response.json().catch(() => ({ message: "Erreur inconnue" }));
        console.error("❌ [PROFIL] Erreur de sauvegarde:", resultat);
        setErreur(resultat.message || "Erreur lors de la mise à jour");
      }
    } catch (error) {
      console.error("💥 [PROFIL] Erreur de connexion:", error);
      
      // Sauvegarde de secours en local
      console.warn("⚠️ [PROFIL] Serveur inaccessible, sauvegarde locale");
      localStorage.setItem(`profil_candidat_${utilisateur.id_utilisateur}`, JSON.stringify(profil));
      
      // Mettre à jour les données utilisateur de base
      const utilisateurData = localStorage.getItem("utilisateur_connecte");
      if (utilisateurData) {
        const utilisateurParse = JSON.parse(utilisateurData);
        utilisateurParse.nom = profil.nom;
        utilisateurParse.email = profil.email;
        utilisateurParse.telephone = profil.telephone;
        utilisateurParse.addresse = profil.addresse;
        localStorage.setItem("utilisateur_connecte", JSON.stringify(utilisateurParse));
      }
      
      setMessage("Profil mis à jour avec succès ! (Mode hors ligne)");
      setModeEdition(false);
      console.log("✅ [PROFIL] Sauvegarde de secours réussie");
    } finally {
      setChargement(false);
      console.log("🏁 [PROFIL] Fin de la sauvegarde");
    }
  };

  const ajouterCompetence = () => {
    if (nouvelleCompetence.trim() && !profil.competences.includes(nouvelleCompetence.trim())) {
      setProfil(prev => ({
        ...prev,
        competences: [...prev.competences, nouvelleCompetence.trim()]
      }));
      setNouvelleCompetence("");
    }
  };

  const supprimerCompetence = (competence: string) => {
    setProfil(prev => ({
      ...prev,
      competences: prev.competences.filter(c => c !== competence)
    }));
  };

  return (
    <div className="space-y-6">
      {/* Messages */}
      {message && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-md">
          {message}
        </div>
      )}
      {erreur && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md">
          {erreur}
        </div>
      )}

      {/* Informations personnelles */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Informations Personnelles</h2>
          <button
            onClick={() => setModeEdition(!modeEdition)}
            className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800 border border-blue-300 rounded-md hover:bg-blue-50"
          >
            {modeEdition ? "Annuler" : "Modifier"}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom complet
            </label>
            {modeEdition ? (
              <input
                type="text"
                value={profil.nom}
                onChange={(e) => setProfil(prev => ({ ...prev, nom: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900">{profil.nom || "Non renseigné"}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            {modeEdition ? (
              <input
                type="email"
                value={profil.email}
                onChange={(e) => setProfil(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900">{profil.email || "Non renseigné"}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Téléphone
            </label>
            {modeEdition ? (
              <input
                type="tel"
                value={profil.telephone}
                onChange={(e) => setProfil(prev => ({ ...prev, telephone: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900">{profil.telephone || "Non renseigné"}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Adresse
            </label>
            {modeEdition ? (
              <textarea
                value={profil.addresse}
                onChange={(e) => setProfil(prev => ({ ...prev, addresse: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900">{profil.addresse || "Non renseigné"}</p>
            )}
          </div>
        </div>
      </div>

      {/* Informations professionnelles */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Informations Professionnelles</h2>

        <div className="space-y-6">
          {/* Compétences */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Compétences
            </label>
            {modeEdition ? (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={nouvelleCompetence}
                    onChange={(e) => setNouvelleCompetence(e.target.value)}
                    placeholder="Ajouter une compétence"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onKeyPress={(e) => e.key === 'Enter' && ajouterCompetence()}
                  />
                  <button
                    onClick={ajouterCompetence}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Ajouter
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {profil.competences.map((competence, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {competence}
                      <button
                        onClick={() => supprimerCompetence(competence)}
                        className="ml-2 text-blue-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {profil.competences.length > 0 ? (
                  profil.competences.map((competence, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {competence}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-500">Aucune compétence renseignée</p>
                )}
              </div>
            )}
          </div>

          {/* Expérience */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Expérience professionnelle
            </label>
            {modeEdition ? (
              <textarea
                value={profil.experience}
                onChange={(e) => setProfil(prev => ({ ...prev, experience: e.target.value }))}
                rows={4}
                placeholder="Décrivez votre expérience professionnelle..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900 whitespace-pre-wrap">{profil.experience || "Non renseigné"}</p>
            )}
          </div>

          {/* Formation */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Formation
            </label>
            {modeEdition ? (
              <textarea
                value={profil.formation}
                onChange={(e) => setProfil(prev => ({ ...prev, formation: e.target.value }))}
                rows={3}
                placeholder="Décrivez votre formation..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900 whitespace-pre-wrap">{profil.formation || "Non renseigné"}</p>
            )}
          </div>

          {/* Informations sur le handicap */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Informations sur le handicap (optionnel)
            </label>
            {modeEdition ? (
              <textarea
                value={profil.handicap}
                onChange={(e) => setProfil(prev => ({ ...prev, handicap: e.target.value }))}
                rows={3}
                placeholder="Informations sur vos besoins d'adaptation..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900 whitespace-pre-wrap">{profil.handicap || "Non renseigné"}</p>
            )}
          </div>

          {/* Disponibilité et salaire */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Disponibilité
              </label>
              {modeEdition ? (
                <select
                  value={profil.disponibilite}
                  onChange={(e) => setProfil(prev => ({ ...prev, disponibilite: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Immédiate">Immédiate</option>
                  <option value="1 mois">Dans 1 mois</option>
                  <option value="2 mois">Dans 2 mois</option>
                  <option value="3 mois">Dans 3 mois</option>
                  <option value="Plus de 3 mois">Plus de 3 mois</option>
                </select>
              ) : (
                <p className="text-gray-900">{profil.disponibilite}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Salaire souhaité (optionnel)
              </label>
              {modeEdition ? (
                <input
                  type="text"
                  value={profil.salaire_souhaite}
                  onChange={(e) => setProfil(prev => ({ ...prev, salaire_souhaite: e.target.value }))}
                  placeholder="Ex: 35000€ annuel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-gray-900">{profil.salaire_souhaite || "Non renseigné"}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Boutons d'action */}
      {modeEdition && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-end space-x-4">
            <button
              onClick={() => setModeEdition(false)}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              onClick={sauvegarderProfil}
              disabled={chargement}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {chargement ? "Sauvegarde..." : "Sauvegarder"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}