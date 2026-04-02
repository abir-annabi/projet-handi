"use client";

import { useAuth } from "@/hooks/useAuth";

export default function DebugAuthPage() {
  const { utilisateur, chargement, estConnecte } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-6">🔍 Debug Authentification</h1>
        
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h2 className="font-semibold text-blue-900 mb-2">État d'authentification</h2>
            <div className="space-y-2 text-sm">
              <p><strong>Chargement:</strong> {chargement ? '✅ Oui' : '❌ Non'}</p>
              <p><strong>Est connecté:</strong> {estConnecte ? '✅ Oui' : '❌ Non'}</p>
              <p><strong>Utilisateur:</strong> {utilisateur ? '✅ Présent' : '❌ Absent'}</p>
            </div>
          </div>

          {utilisateur && (
            <div className="p-4 bg-green-50 rounded-lg">
              <h2 className="font-semibold text-green-900 mb-2">Données utilisateur</h2>
              <div className="space-y-2 text-sm">
                <p><strong>Nom:</strong> {utilisateur.nom}</p>
                <p><strong>Email:</strong> {utilisateur.email}</p>
                <p><strong>Rôle:</strong> {utilisateur.role}</p>
                <p><strong>ID:</strong> {utilisateur.id_utilisateur}</p>
              </div>
            </div>
          )}

          <div className="p-4 bg-yellow-50 rounded-lg">
            <h2 className="font-semibold text-yellow-900 mb-2">LocalStorage</h2>
            <div className="space-y-2 text-sm">
              <p><strong>Token:</strong> {typeof window !== 'undefined' && localStorage.getItem('token_auth') ? '✅ Présent' : '❌ Absent'}</p>
              <p><strong>Utilisateur:</strong> {typeof window !== 'undefined' && localStorage.getItem('utilisateur_connecte') ? '✅ Présent' : '❌ Absent'}</p>
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <h2 className="font-semibold text-gray-900 mb-2">Actions de test</h2>
            <div className="space-y-2">
              <button 
                onClick={() => window.location.href = '/home'}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                🏠 Aller à /home
              </button>
              <button 
                onClick={() => window.location.href = '/connexion'}
                className="w-full px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
              >
                🔐 Retour à /connexion
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}