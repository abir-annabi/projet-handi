"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Navbar } from "@/components/navbar";
import { RouteProtegee } from "@/components/route-protegee";

export default function HomePage() {
  const router = useRouter();
  const { utilisateur } = useAuth();

  return (
    <RouteProtegee>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {utilisateur && <Navbar utilisateur={utilisateur} />}
      
        <main className="container mx-auto px-4 py-8">
          {/* Hero Section - Powerful & Inspiring */}
          <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 rounded-2xl shadow-2xl p-12 mb-12 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.4"%3E%3Ccircle cx="30" cy="30" r="4"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
            </div>
            
            <div className="relative z-10 text-center text-white">
              <div className="mb-6">
                <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight">
                  <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                    HANDI
                  </span>
                  <span className="text-white"> TALENTS</span>
                </h1>
                <div className="w-32 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto rounded-full mb-6"></div>
              </div>
              
              <h2 className="text-2xl md:text-4xl font-bold mb-6 leading-relaxed">
                🔥 Bienvenue <span className="text-yellow-300">{utilisateur?.nom || 'Champion'}</span> 🔥
              </h2>
              
              <p className="text-xl md:text-2xl font-semibold mb-8 max-w-4xl mx-auto leading-relaxed">
                💪 <strong>Votre différence est votre force.</strong> Ici, chaque talent compte, chaque compétence brille, 
                et chaque rêve devient réalité. Vous n'êtes pas juste un candidat - vous êtes un <strong>TALENT EXCEPTIONNEL</strong> ! 💪
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
                  <span className="text-lg font-bold">🏆 {utilisateur?.role === 'candidat' ? 'CANDIDAT CHAMPION' : utilisateur?.role === 'entreprise' ? 'ENTREPRISE INCLUSIVE' : 'ADMINISTRATEUR'}</span>
                </div>
                <div className="bg-green-500/90 px-6 py-3 rounded-full">
                  <span className="text-lg font-bold">✅ CONNECTÉ ET PRÊT</span>
                </div>
              </div>

              {/* Motivational Quote */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 max-w-3xl mx-auto">
                <p className="text-xl font-bold italic mb-2">
                  "Le handicap n'est pas une limitation, c'est une perspective unique qui enrichit le monde."
                </p>
                <p className="text-lg opacity-90">- Ensemble, nous construisons un avenir inclusif -</p>
              </div>
            </div>
          </div>

          {/* Action Cards - Dynamic based on role */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {utilisateur?.role === "candidat" && (
              <>
                <div className="group bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-l-4 border-blue-500">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">👤</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">MON PROFIL</h3>
                      <p className="text-blue-600 font-semibold">Montrez votre excellence</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-6 text-lg">
                    🌟 Mettez en valeur vos compétences uniques et votre parcours inspirant. 
                    Votre profil est votre vitrine de talents !
                  </p>
                  <button 
                    onClick={() => router.push("/profil")}
                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 text-lg"
                  >
                    🚀 OPTIMISER MON PROFIL
                  </button>
                </div>

                <div className="group bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-l-4 border-green-500">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">OPPORTUNITÉS</h3>
                      <p className="text-green-600 font-semibold">Votre futur vous attend</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-6 text-lg">
                    💼 Découvrez des entreprises qui valorisent la diversité et cherchent 
                    exactement VOS compétences exceptionnelles !
                  </p>
                  <button 
                    onClick={() => router.push("/offres")}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-6 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 text-lg"
                  >
                    🔍 EXPLORER LES OFFRES
                  </button>
                </div>

                <div className="group bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-l-4 border-purple-500">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🧠</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">TESTS TALENTS</h3>
                      <p className="text-purple-600 font-semibold">Révélez votre potentiel</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-6 text-lg">
                    ⚡ Passez nos tests psychologiques pour découvrir et prouver 
                    l'étendue de vos capacités extraordinaires !
                  </p>
                  <button 
                    onClick={() => router.push("/candidat/tests-psychologiques")}
                    className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white font-bold py-4 px-6 rounded-xl hover:from-purple-600 hover:to-purple-700 transition-all duration-300 text-lg"
                  >
                    🎯 PASSER LES TESTS
                  </button>
                </div>

                <div className="group bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-l-4 border-orange-500">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">📋</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">MES CANDIDATURES</h3>
                      <p className="text-orange-600 font-semibold">Suivez vos succès</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-6 text-lg">
                    📈 Suivez l'évolution de vos candidatures et préparez-vous 
                    à décrocher le poste de vos rêves !
                  </p>
                  <button 
                    onClick={() => router.push("/candidat/candidatures")}
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-4 px-6 rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300 text-lg"
                  >
                    📊 VOIR MES CANDIDATURES
                  </button>
                </div>
              </>
            )}

            {utilisateur?.role === "entreprise" && (
              <>
                <div className="group bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-l-4 border-blue-500">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">➕</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">PUBLIER OFFRE</h3>
                      <p className="text-blue-600 font-semibold">Trouvez vos talents</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-6 text-lg">
                    🌟 Créez une offre inclusive et découvrez des talents exceptionnels 
                    qui transformeront votre entreprise !
                  </p>
                  <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 text-lg">
                    🚀 CRÉER UNE OFFRE
                  </button>
                </div>

                <div className="group bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-l-4 border-green-500">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">📋</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">MES OFFRES</h3>
                      <p className="text-green-600 font-semibold">Gérez vos publications</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-6 text-lg">
                    📊 Gérez vos offres d'emploi et suivez les candidatures 
                    de talents extraordinaires !
                  </p>
                  <button 
                    onClick={() => router.push("/entreprise/offres")}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-6 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 text-lg"
                  >
                    📋 GÉRER MES OFFRES
                  </button>
                </div>

                <div className="group bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-l-4 border-purple-500">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">👥</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">CANDIDATURES</h3>
                      <p className="text-purple-600 font-semibold">Découvrez les talents</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-6 text-lg">
                    💎 Consultez les candidatures reçues et découvrez 
                    des profils uniques et talentueux !
                  </p>
                  <button 
                    onClick={() => router.push("/entreprise/candidatures")}
                    className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white font-bold py-4 px-6 rounded-xl hover:from-purple-600 hover:to-purple-700 transition-all duration-300 text-lg"
                  >
                    👀 VOIR CANDIDATURES
                  </button>
                </div>
              </>
            )}

            {utilisateur?.role === "admin" && (
              <>
                <div className="group bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-l-4 border-red-500">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">⏰</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">DEMANDES</h3>
                      <p className="text-red-600 font-semibold">Validez les inscriptions</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-6 text-lg">
                    🔍 Examinez et validez les demandes d'inscription 
                    pour agrandir notre communauté de talents !
                  </p>
                  <button 
                    onClick={() => router.push("/admin/demandes-en-attente")}
                    className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white font-bold py-4 px-6 rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 text-lg"
                  >
                    ⚡ GÉRER DEMANDES
                  </button>
                </div>

                <div className="group bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-l-4 border-blue-500">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">👥</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">UTILISATEURS</h3>
                      <p className="text-blue-600 font-semibold">Gérez la communauté</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-6 text-lg">
                    🌐 Administrez les utilisateurs et maintenez 
                    une communauté forte et inclusive !
                  </p>
                  <button 
                    onClick={() => router.push("/admin/utilisateurs")}
                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 text-lg"
                  >
                    🔧 GÉRER UTILISATEURS
                  </button>
                </div>

                <div className="group bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-l-4 border-green-500">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🧠</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">TESTS PSYCHO</h3>
                      <p className="text-green-600 font-semibold">Gérez les évaluations</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-6 text-lg">
                    🎯 Créez et gérez les tests psychologiques 
                    pour révéler les talents cachés !
                  </p>
                  <button 
                    onClick={() => router.push("/admin/tests-psychologiques")}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-6 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 text-lg"
                  >
                    🎯 GÉRER TESTS
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Powerful Stats Section */}
          <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-2xl p-12 text-white">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-black mb-4">
                🔥 NOTRE IMPACT EXTRAORDINAIRE 🔥
              </h2>
              <p className="text-xl md:text-2xl font-semibold text-gray-300">
                Ensemble, nous changeons le monde du travail !
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center group">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-3xl">👨‍💼</span>
                </div>
                <div className="text-4xl md:text-5xl font-black text-blue-400 mb-2">500+</div>
                <div className="text-lg font-bold text-gray-300">TALENTS EXCEPTIONNELS</div>
                <div className="text-sm text-gray-400">Candidats actifs et motivés</div>
              </div>
              
              <div className="text-center group">
                <div className="bg-gradient-to-br from-green-500 to-green-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-3xl">🏢</span>
                </div>
                <div className="text-4xl md:text-5xl font-black text-green-400 mb-2">150+</div>
                <div className="text-lg font-bold text-gray-300">ENTREPRISES INCLUSIVES</div>
                <div className="text-sm text-gray-400">Partenaires engagés</div>
              </div>
              
              <div className="text-center group">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-3xl">💼</span>
                </div>
                <div className="text-4xl md:text-5xl font-black text-purple-400 mb-2">800+</div>
                <div className="text-lg font-bold text-gray-300">OPPORTUNITÉS CRÉÉES</div>
                <div className="text-sm text-gray-400">Offres d'emploi publiées</div>
              </div>
              
              <div className="text-center group">
                <div className="bg-gradient-to-br from-yellow-500 to-orange-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-3xl">🎯</span>
                </div>
                <div className="text-4xl md:text-5xl font-black text-yellow-400 mb-2">98%</div>
                <div className="text-lg font-bold text-gray-300">TAUX DE RÉUSSITE</div>
                <div className="text-sm text-gray-400">Satisfaction utilisateurs</div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-12 p-8 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl border border-yellow-500/30">
              <h3 className="text-2xl md:text-3xl font-black mb-4">
                💪 PRÊT À FAIRE LA DIFFÉRENCE ? 💪
              </h3>
              <p className="text-lg md:text-xl mb-6 text-gray-300">
                Votre parcours vers le succès commence maintenant. Chaque clic vous rapproche de vos objectifs !
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-black py-4 px-8 rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all duration-300 text-lg">
                  🚀 COMMENCER MAINTENANT
                </button>
                <button className="border-2 border-white text-white font-bold py-4 px-8 rounded-xl hover:bg-white hover:text-gray-900 transition-all duration-300 text-lg">
                  📞 NOUS CONTACTER
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </RouteProtegee>
  );
}