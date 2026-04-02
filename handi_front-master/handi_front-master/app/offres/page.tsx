"use client";

import { useState, useEffect } from "react";
import { construireUrlApi } from "@/lib/config";
import { FormulaireCandidature } from "@/components/formulaire-candidature";
import { useAuth } from "@/hooks/useAuth";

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
  const { utilisateur } = useAuth();
  const [offres, setOffres] = useState<OffreEmploi[]>([]);
  const [offresFiltered, setOffresFiltered] = useState<OffreEmploi[]>([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);
  const [vueMode, setVueMode] = useState<'grid' | 'list'>('grid');
  const [offreCandidature, setOffreCandidature] = useState<OffreEmploi | null>(null);
  const [filtres, setFiltres] = useState({
    titre: "",
    localisation: "",
    type_poste: "",
    salaire_min: "",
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
        offre.titre.toLowerCase().includes(filtres.titre.toLowerCase()) ||
        offre.description.toLowerCase().includes(filtres.titre.toLowerCase()) ||
        (offre.competences_requises && offre.competences_requises.toLowerCase().includes(filtres.titre.toLowerCase()))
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

    if (filtres.salaire_min) {
      const salaireMin = parseInt(filtres.salaire_min);
      offresFiltered = offresFiltered.filter(offre => 
        offre.salaire_min >= salaireMin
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
        setOffres(data.donnees?.offres || []);
        console.log("✅ [OFFRES-PUBLIQUES] Offres chargées avec succès depuis l'API");
        
      } else if (response.status === 404) {
        console.warn("⚠️ [OFFRES-PUBLIQUES] API 404 - Utilisation de l'API entreprise comme fallback");
        await chargerOffresDepuisAPIEntreprise();
        
      } else {
        console.error("❌ [OFFRES-PUBLIQUES] Erreur HTTP:", response.status);
        await chargerOffresDepuisAPIEntreprise();
      }
    } catch (error) {
      console.error("💥 [OFFRES-PUBLIQUES] Erreur de connexion:", error);
      await chargerOffresDepuisAPIEntreprise();
    } finally {
      setLoading(false);
      console.log("🏁 [OFFRES-PUBLIQUES] Fin du chargement des offres");
    }
  };

  const chargerOffresDepuisAPIEntreprise = async () => {
    console.log("🔄 [FALLBACK] Utilisation de l'API entreprise comme fallback...");
    
    try {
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
        
        // Données de test enrichies
        const donneesTest: OffreEmploi[] = [
          {
            id_offre: "test_1",
            titre: "Développeur Full Stack Senior",
            description: "Rejoignez notre équipe dynamique pour développer des applications web innovantes. Vous travaillerez sur des projets passionnants avec les dernières technologies et contribuerez à l'amélioration continue de nos produits.",
            localisation: "Paris",
            type_poste: "CDI",
            salaire_min: 50000,
            salaire_max: 65000,
            competences_requises: "JavaScript, React, Node.js, TypeScript, MongoDB",
            experience_requise: "3-5 ans",
            niveau_etude: "Bac+3/5",
            statut: "active",
            date_limite: "2024-12-31",
            created_at: "2024-03-01T10:00:00Z",
            candidatures_count: 24,
            vues_count: 342,
            nom_entreprise: "TechCorp Innovation"
          },
          {
            id_offre: "test_2",
            titre: "Designer UX/UI Lead",
            description: "Nous recherchons un designer expérimenté pour diriger nos projets de design et créer des expériences utilisateur exceptionnelles. Vous collaborerez étroitement avec les équipes produit et développement.",
            localisation: "Lyon",
            type_poste: "CDI",
            salaire_min: 45000,
            salaire_max: 55000,
            competences_requises: "Figma, Adobe Creative Suite, Prototyping, Design System",
            experience_requise: "2-4 ans",
            niveau_etude: "Bac+3",
            statut: "active",
            date_limite: "2024-11-30",
            created_at: "2024-02-15T14:30:00Z",
            candidatures_count: 18,
            vues_count: 156,
            nom_entreprise: "CreativeStudio Pro"
          },
          {
            id_offre: "test_3",
            titre: "Data Analyst",
            description: "Analysez et interprétez des données complexes pour aider à la prise de décision stratégique. Vous créerez des tableaux de bord et des rapports pour différents départements.",
            localisation: "Marseille",
            type_poste: "CDI",
            salaire_min: 40000,
            salaire_max: 50000,
            competences_requises: "Python, SQL, Tableau, Power BI, Excel",
            experience_requise: "1-3 ans",
            niveau_etude: "Bac+3",
            statut: "active",
            date_limite: "2024-10-15",
            created_at: "2024-03-10T09:00:00Z",
            candidatures_count: 31,
            vues_count: 289,
            nom_entreprise: "DataVision Analytics"
          },
          {
            id_offre: "test_4",
            titre: "Chef de Projet Digital",
            description: "Pilotez des projets digitaux de A à Z en coordonnant les équipes techniques et créatives. Vous serez responsable du respect des délais, budgets et qualité des livrables.",
            localisation: "Toulouse",
            type_poste: "CDI",
            salaire_min: 48000,
            salaire_max: 58000,
            competences_requises: "Gestion de projet, Agile, Scrum, JIRA, Communication",
            experience_requise: "3-5 ans",
            niveau_etude: "Bac+5",
            statut: "active",
            date_limite: "2024-09-30",
            created_at: "2024-02-28T16:45:00Z",
            candidatures_count: 15,
            vues_count: 198,
            nom_entreprise: "Digital Solutions"
          },
          {
            id_offre: "test_5",
            titre: "Développeur Mobile Flutter",
            description: "Développez des applications mobiles cross-platform avec Flutter. Vous travaillerez sur des projets innovants dans le domaine de la fintech et contribuerez à l'architecture technique.",
            localisation: "Nantes",
            type_poste: "CDI",
            salaire_min: 42000,
            salaire_max: 52000,
            competences_requises: "Flutter, Dart, Firebase, REST API, Git",
            experience_requise: "2-4 ans",
            niveau_etude: "Bac+3",
            statut: "active",
            date_limite: "2024-11-15",
            created_at: "2024-03-05T11:20:00Z",
            candidatures_count: 22,
            vues_count: 267,
            nom_entreprise: "FinTech Innovations"
          },
          {
            id_offre: "test_6",
            titre: "Consultant en Cybersécurité",
            description: "Accompagnez nos clients dans la sécurisation de leurs systèmes d'information. Vous réaliserez des audits de sécurité et proposerez des solutions adaptées.",
            localisation: "Bordeaux",
            type_poste: "CDI",
            salaire_min: 55000,
            salaire_max: 70000,
            competences_requises: "Sécurité informatique, Audit, Pentesting, ISO 27001",
            experience_requise: "4-6 ans",
            niveau_etude: "Bac+5",
            statut: "active",
            date_limite: "2024-08-31",
            created_at: "2024-02-20T13:15:00Z",
            candidatures_count: 9,
            vues_count: 134,
            nom_entreprise: "SecureIT Consulting"
          }
        ];
        
        setOffres(donneesTest);
        setErreur("Mode démonstration - Données d'exemple");
        console.log("💾 [FALLBACK] Données de test chargées");
      }
    } catch (error) {
      console.error("💥 [FALLBACK] Erreur:", error);
      setErreur("Impossible de charger les offres");
    }
  };
  const postuler = (offre: OffreEmploi) => {
    if (!utilisateur) {
      alert("Vous devez être connecté pour postuler à une offre");
      return;
    }
    
    if (utilisateur.role !== "candidat") {
      alert("Seuls les candidats peuvent postuler aux offres");
      return;
    }
    
    setOffreCandidature(offre);
  };

  const handleCandidatureSuccess = () => {
    setOffreCandidature(null);
    alert("Candidature envoyée avec succès !");
  };

  const getTypePosteBadge = (type: string) => {
    const styles = {
      'cdi': 'bg-green-100 text-green-800 border-green-200',
      'cdd': 'bg-blue-100 text-blue-800 border-blue-200',
      'stage': 'bg-purple-100 text-purple-800 border-purple-200',
      'freelance': 'bg-orange-100 text-orange-800 border-orange-200'
    };
    return styles[type.toLowerCase() as keyof typeof styles] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const formatSalaire = (min: number, max: number) => {
    return `${min.toLocaleString()} - ${max.toLocaleString()} €`;
  };

  const getExperienceColor = (experience: string) => {
    if (experience.includes('1-2') || experience.includes('0-1')) return 'text-green-600';
    if (experience.includes('2-3') || experience.includes('2-4')) return 'text-blue-600';
    if (experience.includes('3-5') || experience.includes('4-6')) return 'text-purple-600';
    return 'text-gray-600';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 bg-blue-600 rounded-full animate-pulse"></div>
            </div>
          </div>
          <p className="mt-6 text-xl font-medium text-gray-700">Chargement des opportunités...</p>
          <p className="mt-2 text-gray-500">Recherche des meilleures offres pour vous</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4 py-16">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Découvrez Votre
              <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Prochaine Opportunité
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 leading-relaxed">
              {offres.length} offres d'emploi sélectionnées pour révéler votre potentiel
            </p>
            
            {erreur && (
              <div className="inline-flex items-center px-4 py-2 bg-orange-100/90 backdrop-blur-sm border border-orange-200 text-orange-800 rounded-full text-sm font-medium mb-6">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {erreur}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 text-white">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6.5" />
                </svg>
                <span className="font-medium">Emplois inclusifs</span>
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 text-white">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="font-medium">Matching intelligent</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Filtres Avancés */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <svg className="w-6 h-6 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Affinez votre recherche
            </h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setVueMode('grid')}
                className={`p-2 rounded-lg transition-colors ${vueMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setVueMode('list')}
                className={`p-2 rounded-lg transition-colors ${vueMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">Poste ou compétence</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ex: Développeur, React..."
                  value={filtres.titre}
                  onChange={(e) => setFiltres({...filtres, titre: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <svg className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">Localisation</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ex: Paris, Lyon..."
                  value={filtres.localisation}
                  onChange={(e) => setFiltres({...filtres, localisation: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <svg className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type de contrat</label>
              <select
                value={filtres.type_poste}
                onChange={(e) => setFiltres({...filtres, type_poste: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="">Tous les types</option>
                <option value="cdi">CDI</option>
                <option value="cdd">CDD</option>
                <option value="stage">Stage</option>
                <option value="freelance">Freelance</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Salaire minimum</label>
              <select
                value={filtres.salaire_min}
                onChange={(e) => setFiltres({...filtres, salaire_min: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="">Tous salaires</option>
                <option value="30000">30 000€+</option>
                <option value="40000">40 000€+</option>
                <option value="50000">50 000€+</option>
                <option value="60000">60 000€+</option>
              </select>
            </div>
            
            <div className="flex items-end">
              <button
                onClick={() => setFiltres({titre: "", localisation: "", type_poste: "", salaire_min: "", accessibilite_handicap: true})}
                className="w-full px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all duration-200 font-medium"
              >
                Réinitialiser
              </button>
            </div>
          </div>
          
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-lg font-semibold text-gray-900">
                {offresFiltered.length} offre{offresFiltered.length > 1 ? 's' : ''} trouvée{offresFiltered.length > 1 ? 's' : ''}
              </span>
              <span className="text-gray-500">sur {offres.length} au total</span>
            </div>
            <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Toutes les offres sont accessibles aux personnes en situation de handicap</span>
            </div>
          </div>
        </div>
        {/* Liste des offres */}
        {vueMode === 'grid' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {offresFiltered.map((offre) => (
              <div key={offre.id_offre} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden transform hover:-translate-y-1">
                {/* Header de la carte */}
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 line-clamp-2">{offre.titre}</h3>
                      <p className="text-blue-100 font-medium flex items-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        {offre.nom_entreprise || "Entreprise"}
                      </p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getTypePosteBadge(offre.type_poste)} bg-white/20 backdrop-blur-sm`}>
                      {offre.type_poste.toUpperCase()}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-blue-100">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      <span className="font-medium">{offre.localisation}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-yellow-300">
                        {formatSalaire(offre.salaire_min, offre.salaire_max)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contenu de la carte */}
                <div className="p-6">
                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">{offre.description}</p>
                  
                  {/* Compétences */}
                  {offre.competences_requises && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
                        <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        Compétences requises
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {offre.competences_requises.split(',').slice(0, 3).map((comp, index) => (
                          <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-200">
                            {comp.trim()}
                          </span>
                        ))}
                        {offre.competences_requises.split(',').length > 3 && (
                          <span className="px-3 py-1 bg-gray-50 text-gray-600 rounded-full text-xs font-medium">
                            +{offre.competences_requises.split(',').length - 3} autres
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Expérience et niveau */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {offre.experience_requise && (
                      <div className="text-center p-3 bg-gray-50 rounded-xl">
                        <div className={`text-lg font-bold ${getExperienceColor(offre.experience_requise)}`}>
                          {offre.experience_requise}
                        </div>
                        <div className="text-xs text-gray-600">Expérience</div>
                      </div>
                    )}
                    {offre.niveau_etude && (
                      <div className="text-center p-3 bg-gray-50 rounded-xl">
                        <div className="text-lg font-bold text-purple-600">
                          {offre.niveau_etude}
                        </div>
                        <div className="text-xs text-gray-600">Niveau d'étude</div>
                      </div>
                    )}
                  </div>

                  {/* Statistiques */}
                  <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        {offre.candidatures_count} candidatures
                      </span>
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        {offre.vues_count} vues
                      </span>
                    </div>
                    {offre.date_limite && (
                      <span className="text-red-500 font-medium">
                        Expire le {new Date(offre.date_limite).toLocaleDateString('fr-FR')}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3">
                    <button 
                      className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
                      onClick={() => {
                        alert(`Détails de l'offre: ${offre.titre}\n\nEntreprise: ${offre.nom_entreprise}\nLocalisation: ${offre.localisation}\nSalaire: ${formatSalaire(offre.salaire_min, offre.salaire_max)}\n\nDescription:\n${offre.description}\n\nCompétences requises:\n${offre.competences_requises}\n\nExpérience: ${offre.experience_requise}\nNiveau d'étude: ${offre.niveau_etude}`);
                      }}
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      Voir détails
                    </button>
                    <button 
                      className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
                      onClick={() => postuler(offre)}
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Postuler
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Vue liste
          <div className="space-y-6">
            {offresFiltered.map((offre) => (
              <div key={offre.id_offre} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1 lg:mr-8">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">{offre.titre}</h3>
                          <div className="flex items-center space-x-4 text-gray-600">
                            <span className="flex items-center font-medium">
                              <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                              </svg>
                              {offre.nom_entreprise || "Entreprise"}
                            </span>
                            <span className="flex items-center">
                              <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              </svg>
                              {offre.localisation}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypePosteBadge(offre.type_poste)}`}>
                              {offre.type_poste.toUpperCase()}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600 mb-1">
                            {formatSalaire(offre.salaire_min, offre.salaire_max)}
                          </div>
                          <div className="text-sm text-gray-500">par an</div>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">{offre.description}</p>
                      
                      {offre.competences_requises && (
                        <div className="mb-4">
                          <div className="flex flex-wrap gap-2">
                            {offre.competences_requises.split(',').map((comp, index) => (
                              <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-200">
                                {comp.trim()}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-6 text-sm text-gray-500">
                        {offre.experience_requise && (
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            {offre.experience_requise}
                          </span>
                        )}
                        {offre.niveau_etude && (
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            {offre.niveau_etude}
                          </span>
                        )}
                        <span className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          {offre.candidatures_count} candidatures
                        </span>
                        <span className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          {offre.vues_count} vues
                        </span>
                        {offre.date_limite && (
                          <span className="text-red-500 font-medium">
                            Expire le {new Date(offre.date_limite).toLocaleDateString('fr-FR')}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex flex-col space-y-3 mt-6 lg:mt-0 lg:w-48">
                      <button 
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
                        onClick={() => {
                          alert(`Détails de l'offre: ${offre.titre}\n\nEntreprise: ${offre.nom_entreprise}\nLocalisation: ${offre.localisation}\nSalaire: ${formatSalaire(offre.salaire_min, offre.salaire_max)}\n\nDescription:\n${offre.description}\n\nCompétences requises:\n${offre.competences_requises}\n\nExpérience: ${offre.experience_requise}\nNiveau d'étude: ${offre.niveau_etude}`);
                        }}
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        Voir détails
                      </button>
                      <button 
                        className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
                        onClick={() => postuler(offre)}
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Postuler
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {/* Message si aucune offre */}
        {offresFiltered.length === 0 && !loading && (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6.5" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {offres.length === 0 ? "Aucune offre disponible pour le moment" : "Aucune offre ne correspond à vos critères"}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {offres.length === 0 
                  ? "Les entreprises n'ont pas encore publié d'offres. Revenez bientôt pour découvrir de nouvelles opportunités !" 
                  : "Essayez de modifier vos critères de recherche pour découvrir plus d'opportunités qui pourraient vous intéresser."
                }
              </p>
              {offres.length > 0 && (
                <button
                  onClick={() => setFiltres({titre: "", localisation: "", type_poste: "", salaire_min: "", accessibilite_handicap: true})}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Voir toutes les offres
                </button>
              )}
            </div>
          </div>
        )}

        {/* Section d'encouragement */}
        {offresFiltered.length > 0 && (
          <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Vous ne trouvez pas l'offre idéale ?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Créez des alertes emploi personnalisées et soyez notifié dès qu'une opportunité 
              correspondant à vos critères est publiée.
            </p>
            <button className="px-8 py-3 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105">
              Créer une alerte emploi
            </button>
          </div>
        )}
      </div>

      {/* Modal de candidature */}
      {offreCandidature && (
        <FormulaireCandidature
          offre={offreCandidature}
          onSuccess={handleCandidatureSuccess}
          onCancel={() => setOffreCandidature(null)}
        />
      )}
    </div>
  );
}