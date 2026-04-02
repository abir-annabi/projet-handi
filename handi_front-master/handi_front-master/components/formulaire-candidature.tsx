"use client";

import { useState } from 'react';
import { CandidatureAPI } from '@/lib/candidature-api';
import { OffreEmploi } from '@/types/api';

interface FormulaireCandidatureProps {
  offre: OffreEmploi;
  onSuccess: () => void;
  onCancel: () => void;
}

export function FormulaireCandidature({ offre, onSuccess, onCancel }: FormulaireCandidatureProps) {
  const [lettreMotivation, setLettreMotivation] = useState('');
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!lettreMotivation.trim()) {
      setErreur('La lettre de motivation est obligatoire');
      return;
    }

    if (lettreMotivation.length < 50) {
      setErreur('La lettre de motivation doit contenir au moins 50 caractères');
      return;
    }

    setChargement(true);
    setErreur('');

    try {
      await CandidatureAPI.postuler(offre.id_offre, lettreMotivation);
      onSuccess();
    } catch (error) {
      setErreur(error instanceof Error ? error.message : 'Erreur lors de la candidature');
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Postuler à l'offre</h2>
            <button
              onClick={onCancel}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Informations de l'offre */}
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-blue-900 mb-2">{offre.titre}</h3>
            <div className="text-sm text-blue-700 space-y-1">
              <p><span className="font-medium">Entreprise:</span> {offre.entreprise}</p>
              <p><span className="font-medium">Localisation:</span> {offre.localisation}</p>
              <p><span className="font-medium">Type de contrat:</span> {offre.type_contrat}</p>
              {offre.salaire_min && offre.salaire_max && (
                <p><span className="font-medium">Salaire:</span> {offre.salaire_min}€ - {offre.salaire_max}€</p>
              )}
            </div>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="lettre-motivation" className="block text-sm font-medium text-gray-700 mb-2">
                Lettre de motivation *
              </label>
              <textarea
                id="lettre-motivation"
                value={lettreMotivation}
                onChange={(e) => setLettreMotivation(e.target.value)}
                rows={8}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Expliquez pourquoi vous êtes le candidat idéal pour ce poste..."
                disabled={chargement}
              />
              <div className="mt-1 text-sm text-gray-500">
                {lettreMotivation.length}/500 caractères (minimum 50)
              </div>
            </div>

            {erreur && (
              <div className="bg-red-50 border border-red-200 rounded-md p-3">
                <div className="flex">
                  <svg className="w-5 h-5 text-red-400 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-sm text-red-700">{erreur}</p>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                disabled={chargement}
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                disabled={chargement || lettreMotivation.length < 50}
              >
                {chargement && (
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                {chargement ? 'Envoi en cours...' : 'Envoyer ma candidature'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}