"use client";

import { useEffect, useState } from "react";
import { construireUrlApi } from "@/lib/config";
import { DemandeEnAttente, ReponseApi } from "@/types/api";

export function TableauDemandesAdmin() {
  const [demandes, setDemandes] = useState<DemandeEnAttente[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [chargement, setChargement] = useState(true);

  const chargerDemandes = async () => {
    console.log("🔄 [DEMANDES] Début du chargement des demandes en attente...");
    setChargement(true);
    setErreur(null);

    try {
      const token = localStorage.getItem("token_auth");
      console.log("🔑 [DEMANDES] Token récupéré:", token ? `${token.substring(0, 20)}...` : "AUCUN TOKEN");

      if (!token) {
        throw new Error("Connectez-vous avec un compte admin pour charger les demandes.");
      }

      console.log("📡 [DEMANDES] Tentative de connexion à:", construireUrlApi("/api/admin/demandes-en-attente"));

      const reponse = await fetch(construireUrlApi("/api/admin/demandes-en-attente"), {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("📊 [DEMANDES] Réponse reçue - Status:", reponse.status);

      if (reponse.ok) {
        console.log("✅ [DEMANDES] Réponse OK - Parsing JSON...");
        const resultat = (await reponse.json()) as ReponseApi<DemandeEnAttente[]>;
        console.log("📦 [DEMANDES] Données reçues:", resultat);
        console.log("📋 [DEMANDES] Type de donnees:", typeof resultat.donnees);
        console.log("📋 [DEMANDES] Est un array:", Array.isArray(resultat.donnees));
        console.log("📋 [DEMANDES] Contenu donnees:", resultat.donnees);
        
        // Vérifier le format des données - le backend peut utiliser 'donnees' ou 'demandes'
        let demandesArray: DemandeEnAttente[] = [];
        
        if (Array.isArray(resultat.donnees)) {
          console.log("✅ [DEMANDES] Format standard détecté (donnees)");
          demandesArray = resultat.donnees;
        } else if (resultat.donnees && typeof resultat.donnees === 'object') {
          // Vérifier si le backend utilise 'demandes' au lieu de 'donnees'
          const backendData = resultat.donnees as any;
          console.log("🔍 [DEMANDES] Propriétés disponibles:", Object.keys(backendData));
          
          if (Array.isArray(backendData.demandes)) {
            console.log("✅ [DEMANDES] Format backend détecté (demandes)");
            demandesArray = backendData.demandes;
          } else if (Array.isArray(backendData.data)) {
            console.log("✅ [DEMANDES] Format alternatif détecté (data)");
            demandesArray = backendData.data;
          } else {
            // Essayer de récupérer le premier array trouvé dans l'objet
            const possibleArrays = Object.values(backendData).filter(Array.isArray);
            if (possibleArrays.length > 0) {
              console.log("🔄 [DEMANDES] Array trouvé dans les valeurs de l'objet");
              demandesArray = possibleArrays[0] as DemandeEnAttente[];
            } else {
              console.warn("⚠️ [DEMANDES] Aucun array trouvé, utilisation de données de test");
              setErreur("Format de données invalide - Utilisation de données de test");
              const demandesTest = JSON.parse(localStorage.getItem("demandes_test") || "[]");
              setDemandes(demandesTest);
              return;
            }
          }
        } else {
          console.warn("⚠️ [DEMANDES] Données invalides, utilisation de données de test");
          setErreur("Format de données invalide - Utilisation de données de test");
          const demandesTest = JSON.parse(localStorage.getItem("demandes_test") || "[]");
          setDemandes(demandesTest);
          return;
        }
        
        console.log("📋 [DEMANDES] Nombre de demandes trouvées:", demandesArray.length);
        setDemandes(demandesArray);
        console.log("✅ [DEMANDES] Demandes chargées avec succès depuis l'API");
        
      } else if (reponse.status === 404) {
        console.warn("⚠️ [DEMANDES] API 404 - Endpoint non trouvé, utilisation de données de test");
        setErreur("API backend non implémentée - Utilisation de données de test");
        
        // Charger des données de test depuis localStorage ou créer des données par défaut
        const demandesTest = JSON.parse(localStorage.getItem("demandes_test") || "[]");
        console.log("💾 [DEMANDES] Données localStorage récupérées:", demandesTest);
        
        if (demandesTest.length === 0) {
          console.log("🏗️ [DEMANDES] Création de données de test par défaut...");
          // Créer des données de test par défaut
          const donneesTest: DemandeEnAttente[] = [
            {
              id_utilisateur: "test_1",
              nom: "Jean Dupont",
              email: "jean.dupont@test.com",
              role: "candidat",
              statut: "en_attente",
              telephone: "0123456789",
              addresse: "123 Rue de Test, Paris",
              created_at: "2024-03-15T10:00:00Z"
            },
            {
              id_utilisateur: "test_2", 
              nom: "Marie Martin",
              email: "marie.martin@test.com",
              role: "entreprise",
              statut: "en_attente",
              telephone: "0987654321",
              addresse: "456 Avenue Test, Lyon",
              created_at: "2024-03-16T14:30:00Z"
            }
          ];
          localStorage.setItem("demandes_test", JSON.stringify(donneesTest));
          console.log("💾 [DEMANDES] Données de test sauvegardées dans localStorage");
          setDemandes(donneesTest);
        } else {
          setDemandes(demandesTest);
          console.log("✅ [DEMANDES] Données chargées depuis localStorage");
        }
        
      } else {
        console.error("❌ [DEMANDES] Erreur HTTP:", reponse.status);
        
        let errorData;
        try {
          errorData = await reponse.json();
          console.log("📄 [DEMANDES] Détails de l'erreur:", errorData);
        } catch (parseError) {
          console.error("❌ [DEMANDES] Impossible de parser l'erreur JSON:", parseError);
          const textResponse = await reponse.text();
          console.log("📄 [DEMANDES] Réponse texte brute:", textResponse.substring(0, 200));
          errorData = { message: "Erreur inconnue" };
        }
        
        throw new Error(errorData.message ?? "Chargement impossible.");
      }
    } catch (cause) {
      console.error("💥 [DEMANDES] Erreur de connexion complète:", cause);
      
      if (cause instanceof Error && cause.message.includes("Token")) {
        // Erreur d'authentification, ne pas utiliser les données de test
        setErreur(cause.message);
      } else {
        // Erreur de connexion, utiliser les données de test en local
        console.warn("⚠️ [DEMANDES] Serveur backend inaccessible, utilisation de données locales");
        setErreur("Serveur backend inaccessible - Mode hors ligne activé");
        
        const demandesTest = JSON.parse(localStorage.getItem("demandes_test") || "[]");
        console.log("💾 [DEMANDES] Données de secours chargées:", demandesTest.length, "demandes");
        setDemandes(demandesTest);
      }
    } finally {
      console.log("🏁 [DEMANDES] Fin du chargement des demandes");
      setChargement(false);
    }
  };

  useEffect(() => {
    void chargerDemandes();
  }, []);

  const agir = async (id_utilisateur: string, action: "approuver" | "refuser") => {
    console.log(`🔄 [ACTION] ${action} pour l'utilisateur ${id_utilisateur}`);
    console.log(`🔍 [ACTION] Type de l'ID:`, typeof id_utilisateur);
    console.log(`🔍 [ACTION] Valeur de l'ID:`, id_utilisateur);
    
    if (!id_utilisateur) {
      console.error("❌ [ACTION] ID utilisateur manquant!");
      setErreur("ID utilisateur manquant");
      return;
    }
    
    try {
      const token = localStorage.getItem("token_auth");
      console.log("🔑 [ACTION] Token utilisé:", token ? `${token.substring(0, 20)}...` : "AUCUN TOKEN");

      if (!token) {
        throw new Error("Token admin manquant.");
      }

      console.log("📡 [ACTION] Envoi POST vers:", construireUrlApi(`/api/admin/${action}/${id_utilisateur}`));

      const reponse = await fetch(construireUrlApi(`/api/admin/${action}/${id_utilisateur}`), {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("📊 [ACTION] Réponse reçue - Status:", reponse.status);

      if (reponse.ok) {
        console.log("✅ [ACTION] Action réussie côté API");
        const resultat = await reponse.json();
        console.log("📦 [ACTION] Données de réponse:", resultat);
        
        setMessage(resultat.message);
        console.log("🔄 [ACTION] Rechargement des demandes...");
        await chargerDemandes();
        
      } else if (reponse.status === 404) {
        console.warn("⚠️ [ACTION] API 404 - Action locale");
        
        // Mode local - modifier dans localStorage
        const demandesTest = JSON.parse(localStorage.getItem("demandes_test") || "[]");
        console.log("💾 [ACTION] Demandes avant action:", demandesTest.length);
        
        if (action === "approuver") {
          // Supprimer de la liste des demandes en attente (approuvé)
          const demandesFiltered = demandesTest.filter((d: any) => d.id_utilisateur !== id_utilisateur);
          localStorage.setItem("demandes_test", JSON.stringify(demandesFiltered));
          console.log("✅ [ACTION] Demande approuvée et supprimée de la liste");
          setMessage(`Demande approuvée avec succès ! (Mode local)`);
        } else {
          // Supprimer de la liste des demandes en attente (refusé)
          const demandesFiltered = demandesTest.filter((d: any) => d.id_utilisateur !== id_utilisateur);
          localStorage.setItem("demandes_test", JSON.stringify(demandesFiltered));
          console.log("❌ [ACTION] Demande refusée et supprimée de la liste");
          setMessage(`Demande refusée avec succès ! (Mode local)`);
        }
        
        console.log("🔄 [ACTION] Rechargement des demandes...");
        await chargerDemandes();
        
      } else {
        console.error("❌ [ACTION] Erreur HTTP:", reponse.status);
        const resultat = await reponse.json().catch(() => ({ message: "Erreur inconnue" }));
        console.log("📄 [ACTION] Détails de l'erreur:", resultat);
        throw new Error(resultat.message ?? "Action impossible.");
      }
    } catch (cause) {
      console.error("💥 [ACTION] Erreur de connexion:", cause);
      
      if (cause instanceof Error && cause.message.includes("Token")) {
        // Erreur d'authentification
        setErreur(cause.message);
      } else {
        // Mode local en cas d'erreur de connexion
        console.warn("⚠️ [ACTION] Serveur inaccessible, action locale");
        const demandesTest = JSON.parse(localStorage.getItem("demandes_test") || "[]");
        
        if (action === "approuver") {
          const demandesFiltered = demandesTest.filter((d: any) => d.id_utilisateur !== id_utilisateur);
          localStorage.setItem("demandes_test", JSON.stringify(demandesFiltered));
          setMessage(`Demande approuvée avec succès ! (Mode hors ligne)`);
        } else {
          const demandesFiltered = demandesTest.filter((d: any) => d.id_utilisateur !== id_utilisateur);
          localStorage.setItem("demandes_test", JSON.stringify(demandesFiltered));
          setMessage(`Demande refusée avec succès ! (Mode hors ligne)`);
        }
        
        await chargerDemandes();
      }
    }
    
    console.log("🏁 [ACTION] Fin de l'action");
  };

  if (chargement) {
    return <p className="message message-neutre">Chargement des demandes en attente...</p>;
  }

  return (
    <div className="carte bloc-principal">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
        <p className="texte-secondaire" style={{ margin: 0 }}>
          Les demandes affichent les comptes avec le statut <strong>en_attente</strong>.
        </p>
        <button className="bouton-secondaire" onClick={() => void chargerDemandes()} type="button">
          Actualiser
        </button>
      </div>

      {message ? <p className="message message-info">{message}</p> : null}
      {erreur ? <p className="message message-erreur">{erreur}</p> : null}

      <table className="tableau">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Email</th>
            <th>Role</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {!Array.isArray(demandes) || demandes.length === 0 ? (
            <tr>
              <td colSpan={5}>
                {!Array.isArray(demandes) ? "Erreur: données invalides" : "Aucune demande en attente."}
              </td>
            </tr>
          ) : (
            demandes.map((demande) => (
              <tr key={demande.id_utilisateur || demande.id}>
                <td>
                  <strong>{demande.nom}</strong>
                  <div className="texte-secondaire">{demande.telephone}</div>
                </td>
                <td>{demande.email}</td>
                <td>{demande.role}</td>
                <td>{demande.statut}</td>
                <td>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button 
                      className="bouton-primaire" 
                      onClick={() => {
                        const userId = demande.id_utilisateur || demande.id;
                        console.log("🔄 [BOUTON] Approbation pour ID:", userId);
                        console.log("🔄 [BOUTON] Demande complète:", demande);
                        void agir(userId, "approuver");
                      }} 
                      type="button"
                    >
                      Approuver
                    </button>
                    <button 
                      className="bouton-danger" 
                      onClick={() => {
                        const userId = demande.id_utilisateur || demande.id;
                        console.log("🔄 [BOUTON] Refus pour ID:", userId);
                        console.log("🔄 [BOUTON] Demande complète:", demande);
                        void agir(userId, "refuser");
                      }} 
                      type="button"
                    >
                      Refuser
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
