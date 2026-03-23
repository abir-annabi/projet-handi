"use client";

import { useAuth } from "@/hooks/useAuth";
import { Navbar } from "@/components/navbar";
import { RouteProtegee } from "@/components/route-protegee";
import { ProfilCandidat } from "@/components/profil-candidat";
import { ProfilEntreprise } from "@/components/profil-entreprise";
import { ProfilAdmin } from "@/components/profil-admin";

export default function ProfilPage() {
  const { utilisateur } = useAuth();

  const renderProfilComponent = () => {
    if (!utilisateur) return null;

    switch (utilisateur.role) {
      case "candidat":
        return <ProfilCandidat utilisateur={utilisateur} />;
      case "entreprise":
        return <ProfilEntreprise utilisateur={utilisateur} />;
      case "admin":
        return <ProfilAdmin utilisateur={utilisateur} />;
      default:
        return (
          <div className="text-center py-8">
            <p className="text-gray-600">Type d'utilisateur non reconnu</p>
          </div>
        );
    }
  };

  return (
    <RouteProtegee>
      <div className="min-h-screen bg-gray-50">
        {utilisateur && <Navbar utilisateur={utilisateur} />}
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Mon Profil</h1>
                  <p className="text-gray-600 mt-2">
                    Gérez vos informations personnelles et préférences
                  </p>
                </div>
                <div className="text-right">
                  <div className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                    utilisateur?.role === "admin" 
                      ? "bg-red-100 text-red-800"
                      : utilisateur?.role === "entreprise"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-green-100 text-green-800"
                  }`}>
                    {utilisateur?.role?.toUpperCase()}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    Statut: {utilisateur?.statut}
                  </p>
                </div>
              </div>
            </div>

            {/* Contenu du profil selon le rôle */}
            {renderProfilComponent()}
          </div>
        </main>
      </div>
    </RouteProtegee>
  );
}