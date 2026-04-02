"use client";

import { useState, useEffect } from "react";
import { construireUrlApi } from "@/lib/config";

interface StatistiquesGenerales {
  total_candidats: number;
  total_entreprises: number;
  offres_actives: number;
  total_candidatures: number;
  candidatures_en_attente: number;
  candidatures_acceptees: number;
  total_tests_psychologiques: number;
  total_resultats_tests: number;
}

interface StatistiqueUtilisateur {
  role: string;
  statut: string;
  count: number;
}

interface StatistiqueCandidature {
  statut: string;
  count: number;
  mois: string;
}

interface StatistiqueOffre {
  statut: string;
  count: number;
  avg_candidatures: number;
}

interface StatistiqueTest {
  total_tests: number;
  total_resultats: number;
  score_moyen: number;
}

interface EvolutionInscription {
  mois: string;
  role: string;
  count: number;
}

interface TopOffre {
  titre: string;
  localisation: string;
  entreprise: string;
  candidatures_count: number;
  vues_count: number;
}

interface Statistiques {
  generales: StatistiquesGenerales;
  utilisateurs: StatistiqueUtilisateur[];
  candidatures: StatistiqueCandidature[];
  offres: StatistiqueOffre[];
  tests: StatistiqueTest;
  evolution_inscriptions: EvolutionInscription[];
  top_offres: TopOffre[];
}

export function DashboardStatistiques() {
  const [statistiques, setStatistiques] = useState<Statistiques | null>(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);

  useEffect(() => {
    chargerStatistiques();
  }, []);

  const chargerStatistiques = async () => {
    setChargement(true);
    try {
      const token = localStorage.getItem("token_auth");
      const response = await fetch(construireUrlApi("/api/admin/statistiques"), {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      if (response.ok) {
        const data = await response.json();
        setStatistiques(data.donnees);
      } else {
        setErreur("Erreur lors du chargement des statistiques");
      }
    } catch (error) {
      setErreur("Erreur de connexion");
    } finally {
      setChargement(false);
    }
  };

  const formatNombre = (nombre: number) => {
    return new Intl.NumberFormat('fr-FR').format(nombre);
  };

  const formatPourcentage = (nombre: number) => {
    return `${nombre.toFixed(1)}%`;
  };

  const formatMois = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long'
    });
  };

  if (chargement) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (erreur) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-4">
        <div className="flex">
          <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-red-700">{erreur}</p>
        </div>
      </div>
    );
  }

  if (!statistiques) {
    return <div>Aucune donnée disponible</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard Statistiques</h2>
          <p className="text-gray-600">Vue d'ensemble de la plateforme HandiTalents</p>
        </div>
        <button
          onClick={chargerStatistiques}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Actualiser
        </button>
      </div>

      {/* Statistiques générales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Candidats</p>
              <p className="text-2xl font-semibold text-gray-900">{formatNombre(statistiques.generales.total_candidats)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h3M9 7h6m-6 4h6m-6 4h6" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Entreprises</p>
              <p className="text-2xl font-semibold text-gray-900">{formatNombre(statistiques.generales.total_entreprises)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Offres Actives</p>
              <p className="text-2xl font-semibold text-gray-900">{formatNombre(statistiques.generales.offres_actives)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Candidatures</p>
              <p className="text-2xl font-semibold text-gray-900">{formatNombre(statistiques.generales.total_candidatures)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques des candidatures */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">État des Candidatures</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">En attente</span>
              <div className="flex items-center">
                <span className="text-sm font-medium text-gray-900 mr-2">
                  {formatNombre(statistiques.generales.candidatures_en_attente)}
                </span>
                <div className="w-20 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-yellow-500 h-2 rounded-full" 
                    style={{ 
                      width: `${(statistiques.generales.candidatures_en_attente / statistiques.generales.total_candidatures) * 100}%` 
                    }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Acceptées</span>
              <div className="flex items-center">
                <span className="text-sm font-medium text-gray-900 mr-2">
                  {formatNombre(statistiques.generales.candidatures_acceptees)}
                </span>
                <div className="w-20 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ 
                      width: `${(statistiques.generales.candidatures_acceptees / statistiques.generales.total_candidatures) * 100}%` 
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tests Psychologiques</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Tests disponibles</span>
              <span className="text-sm font-medium text-gray-900">
                {formatNombre(statistiques.generales.total_tests_psychologiques)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Résultats enregistrés</span>
              <span className="text-sm font-medium text-gray-900">
                {formatNombre(statistiques.generales.total_resultats_tests)}
              </span>
            </div>
            {statistiques.tests.score_moyen && (
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Score moyen</span>
                <span className="text-sm font-medium text-gray-900">
                  {formatPourcentage(statistiques.tests.score_moyen)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Top des offres */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top 5 des Offres les Plus Populaires</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Offre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Entreprise
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Localisation
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Candidatures
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vues
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {statistiques.top_offres.map((offre, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{offre.titre}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{offre.entreprise}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{offre.localisation}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {formatNombre(offre.candidatures_count)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-500">{formatNombre(offre.vues_count)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Évolution des inscriptions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution des Inscriptions (12 derniers mois)</h3>
        <div className="space-y-4">
          {statistiques.evolution_inscriptions
            .reduce((acc: any[], curr) => {
              const existingMonth = acc.find(item => item.mois === curr.mois);
              if (existingMonth) {
                existingMonth[curr.role] = curr.count;
              } else {
                acc.push({
                  mois: curr.mois,
                  [curr.role]: curr.count
                });
              }
              return acc;
            }, [])
            .slice(0, 6)
            .map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-900">
                  {formatMois(item.mois)}
                </span>
                <div className="flex space-x-4">
                  <div className="text-sm text-gray-600">
                    Candidats: <span className="font-medium text-blue-600">{item.candidat || 0}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    Entreprises: <span className="font-medium text-green-600">{item.entreprise || 0}</span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Répartition des utilisateurs par statut */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition des Utilisateurs</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['candidat', 'entreprise', 'admin'].map(role => {
            const utilisateursRole = statistiques.utilisateurs.filter(u => u.role === role);
            const totalRole = utilisateursRole.reduce((sum, u) => sum + u.count, 0);
            
            return (
              <div key={role} className="text-center">
                <h4 className="text-lg font-medium text-gray-900 capitalize mb-3">{role}s</h4>
                <div className="text-3xl font-bold text-blue-600 mb-2">{formatNombre(totalRole)}</div>
                <div className="space-y-1">
                  {utilisateursRole.map((stat, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="text-gray-600 capitalize">{stat.statut}</span>
                      <span className="font-medium">{stat.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}