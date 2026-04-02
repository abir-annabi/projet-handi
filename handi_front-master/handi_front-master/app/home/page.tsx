"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { RouteProtegee } from "@/components/route-protegee";

export default function HomePage() {
  const router = useRouter();
  const { utilisateur } = useAuth();

  const navigateTo = (path: string) => {
    router.push(path);
  };

  return (
    <RouteProtegee>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
          <div className="relative container mx-auto px-4 py-16 lg:py-24">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                Connecté en tant que {utilisateur?.role || 'utilisateur'}
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Bienvenue sur{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Handi Talents
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 mb-8 leading-relaxed">
                Bonjour <span className="font-semibold text-gray-900">{utilisateur?.nom || 'Utilisateur'}</span>,<br />
                <span className="text-blue-600 font-medium">Révélez votre potentiel, connectez-vous aux opportunités</span>
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                {utilisateur?.role === "candidat" && (
                  <>
                    <button
                      onClick={() => navigateTo("/offres")}
                      className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      🚀 Explorer les opportunités
                    </button>
                    <button
                      onClick={() => navigateTo("/profil")}
                      className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl border-2 border-blue-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200"
                    >
                      ✨ Optimiser mon profil
                    </button>
                  </>
                )}
                
                {utilisateur?.role === "entreprise" && (
                  <>
                    <button
                      onClick={() => navigateTo("/entreprise/offres")}
                      className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-xl hover:from-green-700 hover:to-green-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      📝 Publier une offre
                    </button>
                    <button
                      onClick={() => navigateTo("/entreprise/candidatures")}
                      className="w-full sm:w-auto px-8 py-4 bg-white text-green-600 font-semibold rounded-xl border-2 border-green-200 hover:border-green-300 hover:bg-green-50 transition-all duration-200"
                    >
                      👥 Voir les candidatures
                    </button>
                  </>
                )}
                
                {utilisateur?.role === "admin" && (
                  <>
                    <button
                      onClick={() => navigateTo("/admin/demandes-en-attente")}
                      className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-purple-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      ⚡ Gérer les demandes
                    </button>
                    <button
                      onClick={() => navigateTo("/admin/utilisateurs")}
                      className="w-full sm:w-auto px-8 py-4 bg-white text-purple-600 font-semibold rounded-xl border-2 border-purple-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200"
                    >
                      📊 Tableau de bord
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Notre Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Nous croyons que chaque talent mérite sa chance. Notre plateforme connecte 
                les compétences exceptionnelles aux opportunités professionnelles, 
                en valorisant la diversité comme source d'innovation et de performance.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Révéler les Talents</h3>
                <p className="text-gray-600">
                  Mettre en lumière les compétences uniques et le potentiel de chaque candidat
                </p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Connecter les Opportunités</h3>
                <p className="text-gray-600">
                  Faciliter les rencontres entre talents exceptionnels et entreprises visionnaires
                </p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Construire l'Inclusion</h3>
                <p className="text-gray-600">
                  Créer un environnement professionnel où la diversité est célébrée et valorisée
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Fonctionnalités Clés
              </h2>
              <p className="text-lg text-gray-600">
                Des outils conçus pour maximiser votre potentiel et faciliter vos démarches
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Évaluation des Compétences</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Tests psychologiques et évaluations personnalisées pour identifier et valoriser 
                      vos soft skills et compétences techniques uniques.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Recherche Intelligente</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Algorithme de matching avancé qui connecte automatiquement vos compétences 
                      aux opportunités les plus pertinentes.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Accompagnement Personnalisé</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Conseils et ressources adaptés à votre profil pour optimiser vos candidatures 
                      et développer vos compétences.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Suivi en Temps Réel</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Tableau de bord intuitif pour suivre vos candidatures, entretiens 
                      et progresser dans votre parcours professionnel.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Comment ça marche
              </h2>
              <p className="text-lg text-gray-600">
                Un processus simple et efficace pour révéler votre potentiel
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <span className="text-2xl font-bold text-white">1</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Créez votre profil</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Renseignez vos informations, compétences et aspirations professionnelles 
                    pour créer un profil qui vous ressemble.
                  </p>
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-blue-300 to-green-300 transform -translate-y-1/2"></div>
                </div>
                
                <div className="text-center relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <span className="text-2xl font-bold text-white">2</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Évaluez vos talents</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Passez nos tests personnalisés pour identifier vos forces 
                    et mettre en valeur vos compétences uniques.
                  </p>
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-green-300 to-purple-300 transform -translate-y-1/2"></div>
                </div>
                
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <span className="text-2xl font-bold text-white">3</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Connectez-vous aux opportunités</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Découvrez les offres qui correspondent à votre profil 
                    et postulez en toute confiance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Notre Impact
              </h2>
              <p className="text-xl text-blue-100">
                Des résultats qui parlent d'eux-mêmes
              </p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">2,500+</div>
                <div className="text-blue-100 font-medium">Talents connectés</div>
              </div>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">850+</div>
                <div className="text-blue-100 font-medium">Entreprises partenaires</div>
              </div>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">1,200+</div>
                <div className="text-blue-100 font-medium">Emplois trouvés</div>
              </div>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">96%</div>
                <div className="text-blue-100 font-medium">Satisfaction</div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Prêt à révéler votre potentiel ?
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Rejoignez une communauté qui croit en vos talents et vous accompagne 
                vers la réussite professionnelle que vous méritez.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                {utilisateur?.role === "candidat" && (
                  <>
                    <button
                      onClick={() => navigateTo("/candidat/tests-psychologiques")}
                      className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      🎯 Évaluer mes compétences
                    </button>
                    <button
                      onClick={() => navigateTo("/offres")}
                      className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl border-2 border-blue-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200"
                    >
                      🔍 Explorer les opportunités
                    </button>
                  </>
                )}
                
                {utilisateur?.role === "entreprise" && (
                  <>
                    <button
                      onClick={() => navigateTo("/entreprise/offres")}
                      className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      🚀 Recruter des talents
                    </button>
                    <button
                      onClick={() => navigateTo("/entreprise/candidatures")}
                      className="w-full sm:w-auto px-8 py-4 bg-white text-green-600 font-semibold rounded-xl border-2 border-green-200 hover:border-green-300 hover:bg-green-50 transition-all duration-200"
                    >
                      📊 Gérer mes recrutements
                    </button>
                  </>
                )}
                
                {utilisateur?.role === "admin" && (
                  <>
                    <button
                      onClick={() => navigateTo("/admin/utilisateurs")}
                      className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      ⚡ Administrer la plateforme
                    </button>
                    <button
                      onClick={() => navigateTo("/admin/tests-psychologiques")}
                      className="w-full sm:w-auto px-8 py-4 bg-white text-purple-600 font-semibold rounded-xl border-2 border-purple-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200"
                    >
                      🎯 Gérer les évaluations
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </RouteProtegee>
  );
}