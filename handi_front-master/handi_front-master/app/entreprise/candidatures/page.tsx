"use client";

import { useState, useEffect } from "react";
import { RouteProtegee } from "@/components/route-protegee";

function CandidaturesRecuesPage() {
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtres, setFiltres] = useState({
    statut: "",
    score_min: "",
    offre: ""
  });

  useEffect(() => {
    // Simuler le chargement des candidatures
    setTimeout(() => {
      setCandidatures([
        {
          id: "1",
          candidat: {
            nom: "Jean Dupont",
            email: "jean.dupont@email.com",
            competences: ["JavaScript", "React", "Node.js"],
            experience: "3 ans d'expérience en développement web"
          },
          offre: {
            titre: "Développeur Full Stack"
          },
          date_postulation: "2024-03-15",
          statut: "pending",
          score_test: 85,
          lettre_motivation: "Je suis très intéressé par ce poste car il correspond parfaitement à mes compétences...",
          cv_url: "https://example.com/cv-jean-dupont.pdf"
        },
        {
          id: "2",
          candidat: {
            nom: "Marie Martin",
            email: "marie.martin@email.com",
            competences: ["UX Design", "Figma", "Adobe Creative Suite"],
            experience: "5 ans d'expérience en design UX/UI"
          },
          offre: {
            titre: "Designer UX/UI"
          },
          date_postulation: "2024-03-12",
          statut: "shortlisted",
          score_test: 92,
          lettre_motivation: "Passionnée par l'expérience utilisateur, je souhaite rejoindre votre équipe...",
          cv_url: "https://example.com/cv-marie-martin.pdf"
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

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const changerStatut = (id: string, nouveauStatut: string) => {
    setCandidatures(prev => prev.map(candidature => 
      candidature.id === id 
        ? { ...candidature, statut: nouveauStatut }
        : candidature
    ));
    
    const actions = {
      shortlisted: 'présélectionné',
      rejected: 'refusé',
      accepted: 'accepté',
      interview_scheduled: 'entretien planifié'
    };
    
    alert(`Candidat ${actions[nouveauStatut]} avec succès !`);
  };

  const candidaturesFiltrees = candidatures.filter(candidature => {
    if (filtres.statut && candidature.statut !== filtres.statut) return false;
    if (filtres.score_min && candidature.score_test < parseInt(filtres.score_min)) return false;
    if (filtres.offre && !candidature.offre.titre.toLowerCase().includes(filtres.offre.toLowerCase())) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des candidatures...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Candidatures Reçues</h1>
          <p className="text-gray-600">Gérez les candidatures pour vos offres d'emploi</p>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-2xl font-bold text-blue-600">{candidatures.length}</div>
            <div className="text-gray-600">Total candidatures</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-2xl font-bold text-yellow-600">
              {candidatures.filter(c => c.statut === 'pending').length}
            </div>
            <div className="text-gray-600">En attente</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-2xl font-bold text-purple-600">
              {candidatures.filter(c => c.statut === 'shortlisted').length}
            </div>
            <div className="text-gray-600">Présélectionnés</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-2xl font-bold text-green-600">
              {candidatures.filter(c => c.statut === 'accepted').length}
            </div>
            <div className="text-gray-600">Acceptés</div>
          </div>
        </div>

        {/* Filtres */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Filtrer les candidatures</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select
              value={filtres.statut}
              onChange={(e) => setFiltres({...filtres, statut: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Tous les statuts</option>
              <option value="pending">En attente</option>
              <option value="shortlisted">Présélectionnés</option>
              <option value="interview_scheduled">Entretien planifié</option>
              <option value="rejected">Refusés</option>
              <option value="accepted">Acceptés</option>
            </select>
            <input
              type="number"
              placeholder="Score minimum"
              value={filtres.score_min}
              onChange={(e) => setFiltres({...filtres, score_min: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
              max="100"
            />
            <input
              type="text"
              placeholder="Filtrer par offre..."
              value={filtres.offre}
              onChange={(e) => setFiltres({...filtres, offre: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {candidaturesFiltrees.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune candidature</h3>
            <p className="text-gray-600">
              {candidatures.length === 0 
                ? "Vous n'avez pas encore reçu de candidatures."
                : "Aucune candidature ne correspond à vos filtres."
              }
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {candidaturesFiltrees.map((candidature) => (
              <div key={candidature.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{candidature.candidat.nom}</h3>
                      {getStatusBadge(candidature.statut)}
                    </div>
                    <p className="text-blue-600 font-medium mb-1">{candidature.offre.titre}</p>
                    <p className="text-gray-600 mb-2">📧 {candidature.candidat.email}</p>
                    <p className="text-gray-600">
                      📅 Candidature du {new Date(candidature.date_postulation).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  <div className="text-right">
                    {candidature.score_test && (
                      <div className="mb-2">
                        <span className="text-sm text-gray-500">Score test</span>
                        <div className={`text-2xl font-bold ${getScoreColor(candidature.score_test)}`}>
                          {candidature.score_test}/100
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Compétences */}
                {candidature.candidat.competences && (
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">🛠️ Compétences</h4>
                    <div className="flex flex-wrap gap-2">
                      {candidature.candidat.competences.map((competence, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                        >
                          {competence}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Expérience */}
                {candidature.candidat.experience && (
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">💼 Expérience</h4>
                    <p className="text-gray-700">{candidature.candidat.experience}</p>
                  </div>
                )}

                {/* Lettre de motivation */}
                {candidature.lettre_motivation && (
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">✉️ Lettre de motivation</h4>
                    <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">
                      {candidature.lettre_motivation}
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  {candidature.cv_url && (
                    <a
                      href={candidature.cv_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
                    >
                      📄 Voir CV
                    </a>
                  )}

                  {candidature.statut === 'pending' && (
                    <>
                      <button
                        onClick={() => changerStatut(candidature.id, 'shortlisted')}
                        className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors"
                      >
                        ⭐ Présélectionner
                      </button>
                      <button
                        onClick={() => changerStatut(candidature.id, 'rejected')}
                        className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                      >
                        ❌ Refuser
                      </button>
                    </>
                  )}

                  {candidature.statut === 'shortlisted' && (
                    <>
                      <button
                        onClick={() => changerStatut(candidature.id, 'interview_scheduled')}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                      >
                        📅 Planifier entretien
                      </button>
                      <button
                        onClick={() => changerStatut(candidature.id, 'accepted')}
                        className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                      >
                        ✅ Accepter
                      </button>
                      <button
                        onClick={() => changerStatut(candidature.id, 'rejected')}
                        className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                      >
                        ❌ Refuser
                      </button>
                    </>
                  )}

                  {candidature.statut === 'interview_scheduled' && (
                    <button
                      onClick={() => changerStatut(candidature.id, 'accepted')}
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                    >
                      ✅ Accepter après entretien
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function CandidaturesRecuesPageProtegee() {
  return (
    <RouteProtegee rolesAutorises={["entreprise"]}>
      <CandidaturesRecuesPage />
    </RouteProtegee>
  );
}