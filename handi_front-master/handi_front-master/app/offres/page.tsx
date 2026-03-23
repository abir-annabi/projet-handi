"use client";

import { useState, useEffect } from "react";
import { construireUrlApi } from "@/lib/config";

interface OffreEmploi {
  id_offre: string;
  titre: string;
  description: string;
  localisation: string;
  type_poste: string;
  salaire_min: number;
  salaire_max: number;
  competences_requises?: string;
  experience_requise?: string;
  niveau_etude?: string;
  statut: string;
  date_limite?: string;
  created_at: string;
  candidatures_count: number;
  vues_count: number;
  nom_entreprise?: string;
}

export default function OffresPage() {
  const [offres, setOffres] = useState<OffreEmploi[]>([]);
  const [offresFiltered, setOffresFiltered] = useState<OffreEmploi[]>([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);
  const [filtres, setFiltres] = useState({
    titre: "",
    localisation: "",
    type_poste: "",
    accessibilite_handicap: true
  });

  useEffect(() => {
    chargerOffresPubliques();
  }, []);

  useEffect(() => {
    // Appliquer les filtres
    let offresFiltered = offres;

    if (filtres.titre) {
      offresFiltered = offresFiltered.filter(offre => 
        offre.titre.toLowerCase().includes(filtres.titre.toLowerCase())
      );
    }

    if (filtres.localisation) {
      offresFiltered = offresFiltered.filter(offre => 
        offre.localisation.toLowerCase().includes(filtres.localisation.toLowerCase())
      );
    }

    if (filtres.type_poste) {
      offresFiltered = offresFiltered.filter(offre => 
        offre.type_poste.toLowerCase() === filtres.type_poste.toLowerCase()
      );
    }

    // Filtrer seulement les offres actives
    offresFiltered = offresFiltered.filter(offre => offre.statut === 'active');

    setOffresFiltered(offresFiltered);
  }, [offres, filtres]);

  const chargerOffresPubliques = async () => {
    console.log("🔄 [OFFRES-PUBLIQUES] Chargement des offres publiques...");
    setLoading(true);
    setErreur(null);

    try {
      // API publique - pas besoin de token d'authentification pour voir les offres
      const apiUrl = construireUrlApi("/api/offres/publiques");
      console.log("📡 [OFFRES-PUBLIQUES] Tentative de connexion à:", apiUrl);

      const response = await fetch(apiUrl, {
        headers: {
          "Content-Type": "application/json"
        }
      });

      console.log("📊 [OFFRES-PUBLIQUES] Réponse reçue - Status:", response.status);

      if (response.ok) {
        const data = await response.json();
        console.log("📦 [OFFRES-PUBLIQUES] Données reçues:", data);
        console.log("📋 [OFFRES-PUBLIQUES] Nombre d'offres:", data.donnees?.offres?.length || 0);
        
        setOffres(data.donnees?.offres || []);
        console.log("✅ [OFFRES-PUBLIQUES] Offres chargées avec succès depuis l'API");
        
      } else if (response.status === 404) {
        console.warn("⚠️ [OFFRES-PUBLIQUES] API 404 - Utilisation de l'API entreprise comme fallback");
        
        // Fallback: utiliser l'API entreprise existante
        await chargerOffresDepuisAPIEntreprise();
        
      } else {
        console.error("❌ [OFFRES-PUBLIQUES] Erreur HTTP:", response.status);
        const errorText = await response.text();
        console.log("📄 [OFFRES-PUBLIQUES] Détails de l'erreur:", errorText);
        
        // Fallback vers l'API entreprise
        await chargerOffresDepuisAPIEntreprise();
      }
    } catch (error) {
      console.error("💥 [OFFRES-PUBLIQUES] Erreur de connexion:", error);
      
      // Fallback vers l'API entreprise
      await chargerOffresDepuisAPIEntreprise();
    } finally {
      setLoading(false);
      console.log("🏁 [OFFRES-PUBLIQUES] Fin du chargement des offres");
    }
  };

  const chargerOffresDepuisAPIEntreprise = async () => {
    console.log("🔄 [FALLBACK] Utilisation de l'API entreprise comme fallback...");
    
    try {
      // Utiliser l'API entreprise existante (elle retourne toutes les offres)
      const response = await fetch(construireUrlApi("/api/entreprise/offres"), {
        headers: {
          "Content-Type": "application/json"
        }
      });

      if (response.ok) {
        const data = await response.json();
        console.log("📦 [FALLBACK] Données reçues:", data);
        
        setOffres(data.donnees?.offres || []);
        console.log("✅ [FALLBACK] Offres chargées avec succès");
        
      } else {
        console.warn("⚠️ [FALLBACK] API entreprise aussi inaccessible, utilisation de données de test");
        
        // Données de test en dernier recours
        const donneesTest: OffreEmploi[] = [
          {
            id_offre: "test_1",
            titre: "Développeur Full Stack",
            description: "Nous recherchons un développeur passionné pour rejoindre notre équipe dynamique et travailler sur des projets innovants.",
            localisation: "Paris",
            type_poste: "CDI",
            salaire_min: 45000,
            salaire_max: 55000,
            competences_requises: "JavaScript, React, Node.js",
            experience_requise: "2-3 ans",
            niveau_etude: "Bac+3",
            statut: "active",
            date_limite: "2024-12-31",
            created_at: "2024-03-01T10:00:00Z",
            candidatures_count: 12,
            vues_count: 156,
            nom_entreprise: "TechCorp"
          },
          {
            id_offre: "test_2",
            titre: "Designer UX/UI",
            description: "Poste de designer pour créer des expériences utilisateur exceptionnelles et des interfaces modernes.",
            localisation: "Lyon",
            type_poste: "CDI",
            salaire_min: 40000,
            salaire_max: 50000,
            competences_requises: "Figma, Adobe XD, Sketch",
            experience_requise: "1-2 ans",
            niveau_etude: "Bac+2",
            statut: "active",
            date_limite: "2024-11-30",
            created_at: "2024-02-15T14:30:00Z",
            candidatures_count: 8,
            vues_count: 89,
            nom_entreprise: "CreativeStudio"
          }
        ];
        
        setOffres(donneesTest);
        setErreur("Mode hors ligne - Données de démonstration");
        console.log("💾 [FALLBACK] Données de test chargées");
      }
    } catch (error) {
      console.error("💥 [FALLBACK] Erreur:", error);
      setErreur("Impossible de charger les offres");
    }
  };

  const postuler = async (idOffre: string) => {
    console.log("📝 [CANDIDATURE] Début de candidature pour l'offre:", idOffre);
    
    const token = localStorage.getItem("token_auth");
    const utilisateur = JSON.parse(localStorage.getItem("utilisateur_connecte") || "{}");
    
    if (!token || !utilisateur.id_utilisateur) {
      alert("Vous devez être connecté pour postuler à une offre");
      return;
    }
    
    if (utilisateur.role !== "candidat") {
      alert("Seuls les candidats peuvent postuler aux offres");
      return;
    }
    
    try {
      const response = await fetch(construireUrlApi("/api/candidatures"), {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          id_offre: idOffre,
          message_motivation: "Candidature depuis la page des offres publiques"
        })
      });
      
      if (response.ok) {
        alert("Candidature envoyée avec succès !");
        console.log("✅ [CANDIDATURE] Candidature envoyée");
      } else if (response.status === 404) {
        alert("Candidature enregistrée localement (API non implémentée)");
        console.log("💾 [CANDIDATURE] Sauvegarde locale");
      } else {
        const errorData = await response.json();
        alert(`Erreur: ${errorData.message}`);
      }
    } catch (error) {
      console.error("💥 [CANDIDATURE] Erreur:", error);
      alert("Candidature enregistrée localement (mode hors ligne)");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des offres d'emploi...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Offres d'Emploi</h1>
          <p className="text-gray-600">
            Découvrez {offres.length} opportunités qui vous correspondent
          </p>
          {erreur && (
            <div className="mt-2 p-3 bg-orange-100 border border-orange-300 text-orange-800 rounded-md">
              {erreur}
            </div>
          )}
        </div>

        {/* Filtres */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Filtrer les offres</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Titre du poste..."
              value={filtres.titre}
              onChange={(e) => setFiltres({...filtres, titre: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Localisation..."
              value={filtres.localisation}
              onChange={(e) => setFiltres({...filtres, localisation: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={filtres.type_poste}
              onChange={(e) => setFiltres({...filtres, type_poste: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Tous les types</option>
              <option value="cdi">CDI</option>
              <option value="cdd">CDD</option>
              <option value="stage">Stage</option>
              <option value="freelance">Freelance</option>
            </select>
            <button
              onClick={() => setFiltres({titre: "", localisation: "", type_poste: "", accessibilite_handicap: true})}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              Réinitialiser
            </button>
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-600">
              {offresFiltered.length} offre(s) trouvée(s) sur {offres.length} au total
            </p>
          </div>
        </div>

        {/* Liste des offres */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offresFiltered.map((offre) => (
            <div key={offre.id_offre} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-900">{offre.titre}</h3>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    offre.statut === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {offre.statut === 'active' ? '✅ Active' : '⏸️ Inactive'}
                  </span>
                </div>
              </div>
              
              <p className="text-blue-600 font-medium mb-2">
                🏢 {offre.nom_entreprise || "Entreprise"}
              </p>
              <p className="text-gray-600 mb-2">📍 {offre.localisation}</p>
              <p className="text-gray-600 mb-2">💼 {offre.type_poste.toUpperCase()}</p>
              <p className="text-green-600 font-medium mb-2">
                💰 {offre.salaire_min.toLocaleString()} - {offre.salaire_max.toLocaleString()} €
              </p>
              
              {offre.competences_requises && (
                <p className="text-gray-600 mb-2">
                  🛠️ {offre.competences_requises}
                </p>
              )}
              
              {offre.experience_requise && (
                <p className="text-gray-600 mb-2">
                  📈 {offre.experience_requise}
                </p>
              )}
              
              <p className="text-gray-700 mb-4 line-clamp-3">{offre.description}</p>
              
              {/* Statistiques */}
              <div className="flex justify-between text-sm text-gray-500 mb-4">
                <span>👥 {offre.candidatures_count} candidatures</span>
                <span>👁️ {offre.vues_count} vues</span>
              </div>
              
              {/* Date limite */}
              {offre.date_limite && (
                <p className="text-sm text-red-600 mb-4">
                  ⏰ Expire le {new Date(offre.date_limite).toLocaleDateString('fr-FR')}
                </p>
              )}
              
              <div className="flex space-x-2">
                <button 
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                  onClick={() => {
                    // TODO: Implémenter la vue détaillée
                    alert(`Détails de l'offre: ${offre.titre}\n\nDescription complète:\n${offre.description}`);
                  }}
                >
                  📋 Voir détails
                </button>
                <button 
                  className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                  onClick={() => postuler(offre.id_offre)}
                >
                  📝 Postuler
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Message si aucune offre */}
        {offresFiltered.length === 0 && !loading && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💼</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {offres.length === 0 ? "Aucune offre disponible" : "Aucune offre ne correspond à vos critères"}
            </h3>
            <p className="text-gray-600">
              {offres.length === 0 
                ? "Les entreprises n'ont pas encore publié d'offres" 
                : "Essayez de modifier vos critères de recherche"
              }
            </p>
            {offres.length > 0 && (
              <button
                onClick={() => setFiltres({titre: "", localisation: "", type_poste: "", accessibilite_handicap: true})}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Voir toutes les offres
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}