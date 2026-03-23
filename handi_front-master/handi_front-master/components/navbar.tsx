"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UtilisateurConnecte } from "@/types/api";

interface NavbarProps {
  utilisateur: UtilisateurConnecte;
}

export function Navbar({ utilisateur }: NavbarProps) {
  const router = useRouter();
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [profilMenuOuvert, setProfilMenuOuvert] = useState(false);

  const deconnexion = () => {
    localStorage.removeItem("token_auth");
    localStorage.removeItem("utilisateur_connecte");
    router.push("/connexion");
  };

  const naviguerVers = (chemin: string) => {
    router.push(chemin);
    setMenuOuvert(false);
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo et titre */}
          <div className="flex items-center space-x-4">
            <div 
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => naviguerVers("/home")}
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Handi Talents</span>
            </div>
          </div>

          {/* Menu desktop */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => naviguerVers("/home")}
              className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Accueil
            </button>

            {utilisateur.role === "candidat" && (
              <>
                <button
                  onClick={() => naviguerVers("/profil")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Mon Profil
                </button>
                <button
                  onClick={() => naviguerVers("/candidat/tests-psychologiques")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1"
                >
                  <span>📝</span>
                  <span>Tests Psychologiques</span>
                </button>
                <button
                  onClick={() => naviguerVers("/offres")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1"
                >
                  <span>💼</span>
                  <span>Offres d'Emploi</span>
                </button>
                <button
                  onClick={() => naviguerVers("/candidat/candidatures")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1"
                >
                  <span>📋</span>
                  <span>Mes Candidatures</span>
                </button>
                <button
                  onClick={() => naviguerVers("/candidat/entretiens")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1"
                >
                  <span>🤝</span>
                  <span>Mes Entretiens</span>
                </button>
              </>
            )}

            {utilisateur.role === "entreprise" && (
              <>
                <button
                  onClick={() => naviguerVers("/entreprise/offres")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1"
                >
                  <span>📝</span>
                  <span>Mes Offres</span>
                </button>
                <button
                  onClick={() => naviguerVers("/entreprise/candidatures")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1"
                >
                  <span>👥</span>
                  <span>Candidatures Reçues</span>
                </button>
                <button
                  onClick={() => naviguerVers("/entreprise/entretiens")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1"
                >
                  <span>📅</span>
                  <span>Entretiens</span>
                </button>
                <button
                  onClick={() => naviguerVers("/entreprise/profil")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Profil Entreprise
                </button>
              </>
            )}

            {utilisateur.role === "admin" && (
              <>
                <button
                  onClick={() => naviguerVers("/admin/demandes-en-attente")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Demandes
                </button>
                <button
                  onClick={() => naviguerVers("/admin/utilisateurs")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Utilisateurs
                </button>
                <button
                  onClick={() => naviguerVers("/admin/candidatures")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1"
                >
                  <span>🔍</span>
                  <span>Supervision Candidatures</span>
                </button>
                <button
                  onClick={() => naviguerVers("/admin/tests-psychologiques")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1"
                >
                  <span>🧠</span>
                  <span>Tests Psychologiques</span>
                </button>
                <button
                  onClick={() => naviguerVers("/admin/statistiques")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Statistiques
                </button>
              </>
            )}
          </div>

          {/* Menu profil */}
          <div className="relative">
            <button
              onClick={() => setProfilMenuOuvert(!profilMenuOuvert)}
              className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-medium text-sm">
                  {utilisateur.nom.charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="hidden md:block text-sm font-medium">{utilisateur.nom}</span>
              <svg
                className={`w-4 h-4 transition-transform ${profilMenuOuvert ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown menu profil */}
            {profilMenuOuvert && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                <div className="px-4 py-2 text-sm text-gray-500 border-b border-gray-100">
                  <div className="font-medium text-gray-900">{utilisateur.nom}</div>
                  <div className="text-xs">{utilisateur.email}</div>
                  <div className="text-xs capitalize">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full mt-1 ${
                      utilisateur.role === "admin" 
                        ? "bg-red-100 text-red-800"
                        : utilisateur.role === "entreprise"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-green-100 text-green-800"
                    }`}>
                      {utilisateur.role}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setProfilMenuOuvert(false);
                    naviguerVers("/profil");
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Mon Profil
                </button>
                <button
                  onClick={() => {
                    setProfilMenuOuvert(false);
                    naviguerVers("/parametres");
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Paramètres
                </button>
                <hr className="my-1" />
                <button
                  onClick={() => {
                    setProfilMenuOuvert(false);
                    deconnexion();
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  Déconnexion
                </button>
              </div>
            )}
          </div>

          {/* Menu mobile hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOuvert(!menuOuvert)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOuvert ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {menuOuvert && (
          <div className="md:hidden border-t border-gray-200 py-2">
            <button
              onClick={() => naviguerVers("/home")}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Accueil
            </button>

            {utilisateur.role === "candidat" && (
              <>
                <button
                  onClick={() => naviguerVers("/profil")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Mon Profil
                </button>
                <button
                  onClick={() => naviguerVers("/candidat/tests-psychologiques")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                >
                  <span>📝</span>
                  <span>Tests Psychologiques</span>
                </button>
                <button
                  onClick={() => naviguerVers("/offres")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                >
                  <span>💼</span>
                  <span>Offres d'Emploi</span>
                </button>
                <button
                  onClick={() => naviguerVers("/candidat/candidatures")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                >
                  <span>📋</span>
                  <span>Mes Candidatures</span>
                </button>
                <button
                  onClick={() => naviguerVers("/candidat/entretiens")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                >
                  <span>🤝</span>
                  <span>Mes Entretiens</span>
                </button>
              </>
            )}

            {utilisateur.role === "entreprise" && (
              <>
                <button
                  onClick={() => naviguerVers("/entreprise/offres")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                >
                  <span>📝</span>
                  <span>Mes Offres</span>
                </button>
                <button
                  onClick={() => naviguerVers("/entreprise/candidatures")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                >
                  <span>👥</span>
                  <span>Candidatures Reçues</span>
                </button>
                <button
                  onClick={() => naviguerVers("/entreprise/entretiens")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                >
                  <span>📅</span>
                  <span>Entretiens</span>
                </button>
                <button
                  onClick={() => naviguerVers("/entreprise/profil")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Profil Entreprise
                </button>
              </>
            )}

            {utilisateur.role === "admin" && (
              <>
                <button
                  onClick={() => naviguerVers("/admin/demandes-en-attente")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Demandes
                </button>
                <button
                  onClick={() => naviguerVers("/admin/utilisateurs")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Utilisateurs
                </button>
                <button
                  onClick={() => naviguerVers("/admin/candidatures")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                >
                  <span>🔍</span>
                  <span>Supervision Candidatures</span>
                </button>
                <button
                  onClick={() => naviguerVers("/admin/tests-psychologiques")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                >
                  <span>🧠</span>
                  <span>Tests Psychologiques</span>
                </button>
                <button
                  onClick={() => naviguerVers("/admin/statistiques")}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Statistiques
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}