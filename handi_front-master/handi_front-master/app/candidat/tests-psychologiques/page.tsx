"use client";

import { useAuth } from "@/hooks/useAuth";
import { Navbar } from "@/components/navbar";
import { RouteProtegee } from "@/components/route-protegee";
import { TestsPsychologiquesCandidatsSimple } from "@/components/tests-psychologiques-candidats-simple";

export default function TestsPsychologiquesCandidatPage() {
  const { utilisateur } = useAuth();

  return (
    <RouteProtegee rolesAutorises={["candidat"]}>
      <div className="min-h-screen bg-gray-50">
        {utilisateur && <Navbar utilisateur={utilisateur} />}
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Tests Psychologiques</h1>
                  <p className="text-gray-600 mt-2">
                    Évaluez vos soft skills et améliorez votre profil professionnel
                  </p>
                </div>
                <div className="text-right">
                  <div className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 text-blue-800">
                    🎯 CANDIDAT
                  </div>
                </div>
              </div>
            </div>

            {/* Composant candidat */}
            <TestsPsychologiquesCandidats />
          </div>
        </main>
      </div>
    </RouteProtegee>
  );
}