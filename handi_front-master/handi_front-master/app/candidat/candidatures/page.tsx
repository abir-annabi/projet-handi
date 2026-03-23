"use client";

import { useState, useEffect } from "react";
import { RouteProtegee } from "@/components/route-protegee";

function MesCandidaturesPage() {
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simuler le chargement des candidatures
    setTimeout(() => {
      setCandidatures([
        {
          id: "1",
          offre: {
            titre: "Développeur Full Stack",
            localisation: "Paris",
            type_poste: "CDI"
          },
          entreprise: {
            nom: "TechCorp"
          },
          date_postulation: "2024-03-10",
          statut: "pending",
          score_test: 85
        },
        {
          id: "2",
          offre: {
            titre: "Designer UX/UI", 
            localisation: "Lyon",
            type_poste: "CDI"
          },
          entreprise: {
            nom: "CreativeStudio"
          },
          date_postulation: "2024-03-08",
          statut: "interview_scheduled",
          score_test: 92
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusBadge = (statut: string) => {
    const statusConfig = {
      pending: { label: 'En attente', class: 'bg-yellow-100 text-yellow-800', icon: '⏳' },
      shortlisted: { label: 'Présélectionné', class: 'bg-purple-100 text-purple-800', icon: '⭐' },
      interview_scheduled: { label: 'Entretien planifié', class: 'bg-blue-100 text-blue-800', icon: '📅' },
      rejected: { label: 'Refusé', class: 'bg-red-100 text-red-800', icon: '❌' },
      accepted: { label: 'Accepté', class: 'bg-green-100 text-green-800', icon: '✅' }
    };
    const config = statusConfig[statut] || statusConfig.pending;
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config.class}`}>
        {config.icon} {config.label}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit', 
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement de vos candidatures...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes Candidatures</h1>
          <p className="text-gray-600">Suivez l'évolution de vos candidatures</p>
        </div>

        {candidatures.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune candidature</h3>
            <p className="text-gray-600 mb-6">Vous n'avez pas encore postulé à d'offres.</p>
            <button 
              onClick={() => window.location.href = '/offres'}
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
            >
              Découvrir les offres
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {candidatures.map((candidature) => (
              <div key={candidature.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{candidature.offre.titre}</h3>
                    <p className="text-blue-600 font-medium">{candidature.entreprise.nom}</p>
                    <p className="text-gray-600">📍 {candidature.offre.localisation}</p>
                  </div>
                  <div className="text-right">
                    {getStatusBadge(candidature.statut)}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <span className="text-sm text-gray-500">Date de candidature</span>
                    <p className="font-medium">{formatDate(candidature.date_postulation)}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Type de poste</span>
                    <p className="font-medium">{candidature.offre.type_poste}</p>
                  </div>
                  {candidature.score_test && (
                    <div>
                      <span className="text-sm text-gray-500">Score test</span>
                      <p className="font-medium text-green-600">{candidature.score_test}/100</p>
                    </div>
                  )}
                  <div>
                    <span className="text-sm text-gray-500">Actions</span>
                    <div className="flex space-x-2 mt-1">
                      <button className="text-blue-600 hover:text-blue-800 text-sm">
                        Voir l'offre
                      </button>
                      {candidature.statut === 'interview_scheduled' && (
                        <button className="text-green-600 hover:text-green-800 text-sm">
                          Voir entretien
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Barre de progression du statut */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                    <span>Candidature</span>
                    <span>Présélection</span>
                    <span>Entretien</span>
                    <span>Décision</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        candidature.statut === 'pending' ? 'bg-yellow-500 w-1/4' :
                        candidature.statut === 'shortlisted' ? 'bg-purple-500 w-2/4' :
                        candidature.statut === 'interview_scheduled' ? 'bg-blue-500 w-3/4' :
                        candidature.statut === 'accepted' ? 'bg-green-500 w-full' :
                        candidature.statut === 'rejected' ? 'bg-red-500 w-full' : 'bg-gray-300 w-1/4'
                      }`}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function MesCandidaturesPageProtegee() {
  return (
    <RouteProtegee rolesAutorises={["candidat"]}>
      <MesCandidaturesPage />
    </RouteProtegee>
  );
}