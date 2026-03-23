"use client";

import { useState, useEffect } from "react";
import { construireUrlApi } from "@/lib/config";
import { UtilisateurConnecte } from "@/types/api";

interface ProfilAdminProps {
  utilisateur: UtilisateurConnecte;
}

interface ProfilAdminData {
  nom: string;
  email: string;
  telephone: string;
  addresse: string;
  poste: string;
  departement: string;
  date_embauche: string;
  notifications_email: boolean;
  notifications_sms: boolean;
}

export function ProfilAdmin({ utilisateur }: ProfilAdminProps) {
  const [profil, setProfil] = useState<ProfilAdminData>({
    nom: utilisateur.nom || "",
    email: utilisateur.email || "",
    telephone: "",
    addresse: "",
    poste: "",
    departement: "",
    date_embauche: "",
    notifications_email: true,
    notifications_sms: false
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
      const response = await fetch(construireUrlApi(`/api/admin/profil/${utilisateur.id_utilisateur}`), {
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
      const response = await fetch(construireUrlApi("/api/admin/profil"), {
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

  const departements = [
    "Direction Générale",
    "Ressources Humaines",
    "Informatique / IT",
    "Marketing / Communication",
    "Commercial / Ventes",
    "Finance / Comptabilité",
    "Support Client",
    "Développement",
    "Autre"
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Poste
            </label>
            {modeEdition ? (
              <input
                type="text"
                value={profil.poste}
                onChange={(e) => setProfil(prev => ({ ...prev, poste: e.target.value }))}
                placeholder="Ex: Administrateur système"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900">{profil.poste || "Non renseigné"}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Département
            </label>
            {modeEdition ? (
              <select
                value={profil.departement}
                onChange={(e) => setProfil(prev => ({ ...prev, departement: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Sélectionner un département</option>
                {departements.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            ) : (
              <p className="text-gray-900">{profil.departement || "Non renseigné"}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date d'embauche
            </label>
            {modeEdition ? (
              <input
                type="date"
                value={profil.date_embauche}
                onChange={(e) => setProfil(prev => ({ ...prev, date_embauche: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <p className="text-gray-900">
                {profil.date_embauche ? new Date(profil.date_embauche).toLocaleDateString('fr-FR') : "Non renseigné"}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Préférences de notification */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Préférences de Notification</h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Notifications par email</h3>
              <p className="text-sm text-gray-500">Recevoir les notifications importantes par email</p>
            </div>
            {modeEdition ? (
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={profil.notifications_email}
                  onChange={(e) => setProfil(prev => ({ ...prev, notifications_email: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            ) : (
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                profil.notifications_email 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {profil.notifications_email ? 'Activé' : 'Désactivé'}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Notifications par SMS</h3>
              <p className="text-sm text-gray-500">Recevoir les alertes urgentes par SMS</p>
            </div>
            {modeEdition ? (
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={profil.notifications_sms}
                  onChange={(e) => setProfil(prev => ({ ...prev, notifications_sms: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            ) : (
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                profil.notifications_sms 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {profil.notifications_sms ? 'Activé' : 'Désactivé'}
              </span>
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