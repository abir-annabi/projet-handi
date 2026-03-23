"use client";

import { useState, useEffect } from "react";
import { construireUrlApi } from "@/lib/config";
import { UtilisateurConnecte } from "@/types/api";

interface ProfilEntrepriseProps {
  utilisateur: UtilisateurConnecte;
}

interface ProfilEntrepriseData {
  nom: string;
  email: string;
  telephone: string;
  addresse: string;
  nom_entreprise: string;
  secteur_activite: string;
  taille_entreprise: string;
  siret: string;
  site_web: string;
  description: string;
  politique_handicap: string;
  contact_rh_nom: string;
  contact_rh_email: string;
  contact_rh_telephone: string;
}

export function ProfilEntreprise({ utilisateur }: ProfilEntrepriseProps) {
  const [profil, setProfil] = useState<ProfilEntrepriseData>({
    nom: utilisateur.nom || "",
    email: utilisateur.email || "",
    telephone: "",
    addresse: "",
    nom_entreprise: "",
    secteur_activite: "",
    taille_entreprise: "",
    siret: "",
    site_web: "",
    description: "",
    politique_handicap: "",
    contact_rh_nom: "",
    contact_rh_email: "",
    contact_rh_telephone: ""
  });

  const [chargement, setChargement] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [modeEdition, setModeEdition] = useState(false);

  useEffect(() => {
    chargerProfil();
  }, []);

  const chargerProfil = async () => {
    try {
      const token = localStorage.getItem("token_auth");
      const response = await fetch(construireUrlApi(`/api/entreprises/profil/${utilisateur.id_utilisateur}`), {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (data.donnees) {
          setProfil(prev => ({ ...prev, ...data.donnees }));
        }
      }
    } catch (error) {
      console.error("Erreur lors du chargement du profil:", error);
    }
  };

  const sauvegarderProfil = async () => {
    setChargement(true);
    setMessage(null);
    setErreur(null);

    try {
      const token = localStorage.getItem("token_auth");
      const response = await fetch(construireUrlApi("/api/entreprises/profil"), {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(profil)
      });

      const resultat = await response.json();

      if (response.ok) {
        setMessage("Profil mis à jour avec succès !");
        setModeEdition(false);
        
        // Mettre à jour les données utilisateur dans localStorage
        const utilisateurData = localStorage.getItem("utilisateur_connecte");
        if (utilisateurData) {
          const utilisateurParse = JSON.parse(utilisateurData);
          utilisateurParse.nom = profil.nom;
          utilisateurParse.email = profil.email;
          localStorage.setItem("utilisateur_connecte", JSON.stringify(utilisateurParse));
        }
      } else {
        setErreur(resultat.message || "Erreur lors de la mise à jour");
      }
    } catch (error) {
      setErreur("Erreur de connexion");
    } finally {
      setChargement(false);
    }
  };

  const secteursActivite = [
    "Technologie / Informatique",
    "Santé / Médical",
    "Finance / Banque",
    "Éducation / Formation",
    "Commerce / Vente",
    "Industrie / Manufacturing",
    "Services / Conseil",
    "Transport / Logistique",
    "Tourisme / Hôtellerie",
    "Agriculture / Agroalimentaire",
    "Autre"
  ];

  const taillesEntreprise = [
    "1-10 employés",
    "11-50 employés",
    "51-200 employés",
    "201-500 employés",
    "501-1000 employés",
    "Plus de 1000 employés"
  ];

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

      {/* Informations du contact */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Informations du Contact</h2>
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
              Nom du contact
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

      {/* Informations de l'entreprise */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Informations de l'Entreprise</h2>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom de l'entreprise
              </label>
              {modeEdition ? (
                <input
                  type="text"
                  value={profil.nom_entreprise}
                  onChange={(e) => setProfil(prev => ({ ...prev, nom_entreprise: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-gray-900">{profil.nom_entreprise || "Non renseigné"}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SIRET
              </label>
              {modeEdition ? (
                <input
                  type="text"
                  value={profil.siret}
                  onChange={(e) => setProfil(prev => ({ ...prev, siret: e.target.value }))}
                  placeholder="14 chiffres"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-gray-900">{profil.siret || "Non renseigné"}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Secteur d'activité
              </label>
              {modeEdition ? (
                <select
                  value={profil.secteur_activite}
                  onChange={(e) => setProfil(prev => ({ ...prev, secteur_activite: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Sélectionner un secteur</option>
                  {secteursActivite.map(secteur => (
                    <option key={secteur} value={secteur}>{secteur}</option>
                  ))}
                </select>
              ) : (
                <p className="text-gray-900">{profil.secteur_activite || "Non renseigné"}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Taille de l'entreprise
              </label>
              {modeEdition ? (
                <select
                  value={profil.taille_entreprise}
                  onChange={(e) => setProfil(prev => ({ ...prev, taille_entreprise: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Sélectionner une taille</option>
                  {taillesEntreprise.map(taille => (
                    <option key={taille} value={taille}>{taille}</option>
                  ))}
                </select>
              ) : (
                <p className="text-gray-900">{profil.taille_entreprise || "Non renseigné"}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site web
              </label>
              {modeEdition ? (
                <input
                  type="url"
                  value={profil.site_web}
                  onChange={(e) => setProfil(prev => ({ ...prev, site_web: e.target.value }))}
                  placeholder="https://www.exemple.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-gray-900">
                  {profil.site_web ? (
                    <a href={profil.site_web} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                      {profil.site_web}
                    </a>
                  ) : (
                    "Non renseigné"
                  )}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description de l'entreprise
            </label>
            {modeEdition ? (
              <textarea
                value={profil.description}
                onChange={(e) => setProfil(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                placeholder="Décrivez votre entreprise, ses valeurs, sa mission..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900 whitespace-pre-wrap">{profil.description || "Non renseigné"}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Politique handicap et inclusion
            </label>
            {modeEdition ? (
              <textarea
                value={profil.politique_handicap}
                onChange={(e) => setProfil(prev => ({ ...prev, politique_handicap: e.target.value }))}
                rows={4}
                placeholder="Décrivez votre politique d'inclusion et d'accessibilité..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900 whitespace-pre-wrap">{profil.politique_handicap || "Non renseigné"}</p>
            )}
          </div>
        </div>
      </div>

      {/* Contact RH */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Contact Ressources Humaines</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom du contact RH
            </label>
            {modeEdition ? (
              <input
                type="text"
                value={profil.contact_rh_nom}
                onChange={(e) => setProfil(prev => ({ ...prev, contact_rh_nom: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900">{profil.contact_rh_nom || "Non renseigné"}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email RH
            </label>
            {modeEdition ? (
              <input
                type="email"
                value={profil.contact_rh_email}
                onChange={(e) => setProfil(prev => ({ ...prev, contact_rh_email: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900">{profil.contact_rh_email || "Non renseigné"}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Téléphone RH
            </label>
            {modeEdition ? (
              <input
                type="tel"
                value={profil.contact_rh_telephone}
                onChange={(e) => setProfil(prev => ({ ...prev, contact_rh_telephone: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900">{profil.contact_rh_telephone || "Non renseigné"}</p>
            )}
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