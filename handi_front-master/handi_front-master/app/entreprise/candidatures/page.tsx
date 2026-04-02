"use client";

import { useState } from "react";
import { RouteProtegee } from "@/components/route-protegee";
import { GestionCandidaturesEntreprise } from "@/components/gestion-candidatures-entreprise";
import { StatistiquesCandidatures } from "@/components/statistiques-candidatures";

export default function CandidaturesEntreprisePage() {
  const [ongletActif, setOngletActif] = useState<'candidatures' | 'statistiques'>('candidatures');

  return (
    <RouteProtegee rolesAutorises={["entreprise"]}>
      <div className="min-h-screen bg-gray-50">
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-7xl mx-auto">
            {/* Header avec onglets */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Candidatures Reçues</h1>
                  <p className="text-gray-600 mt-2">
                    Gérez les candidatures pour vos offres d'emploi
                  </p>
                </div>
                <div className="text-right">
                  <div className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-green-100 text-green-800">
                    🏢 ENTREPRISE
                  </div>
                </div>
              </div>

              {/* Navigation par onglets */}
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                  <button
                    onClick={() => setOngletActif('candidatures')}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      ongletActif === 'candidatures'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    📋 Gestion des candidatures
                  </button>
                  <button
                    onClick={() => setOngletActif('statistiques')}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      ongletActif === 'statistiques'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    📊 Statistiques
                  </button>
                </nav>
              </div>
            </div>

            {/* Contenu des onglets */}
            {ongletActif === 'candidatures' && <GestionCandidaturesEntreprise />}
            {ongletActif === 'statistiques' && <StatistiquesCandidatures />}
          </div>
        </main>
      </div>
    </RouteProtegee>
  );
}