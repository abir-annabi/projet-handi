"use client";

import { useState, useEffect } from 'react';
import { CandidatureAPI } from '@/lib/candidature-api';
import { Candidature, ReponsePaginee } from '@/types/api';

interface ModalActionProps {
  candidature: Candidature;
  action: 'preselectionner' | 'refuser' | 'accepter';
  onClose: () => void;
  onSuccess: () => void;
}

function ModalAction({ candidature, action, onClose, onSuccess }: ModalActionProps) {
  const [notes, setNotes] = useState('');
  const [motifRefus, setMotifRefus] = useState('');
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setChargement(true);
    setErreur('');

    try {
      switch (action) {
        case 'preselectionner':
          await CandidatureAPI.preselectionner(candidature.id_candidature, notes);
          break;
        case 'refuser':
          if (!motifRefus.trim()) {
            setErreur('Le motif de refus est obligatoire');
            return;
          }
          await CandidatureAPI.refuser(candidature.id_candidature, motifRefus, notes);
          break;
        case 'accepter':
          await CandidatureAPI.accepter(candidature.id_candidature, notes);
          break;
      }
      onSuccess();
    } catch (error) {
      setErreur(error instanceof Error ? error.message : 'Erreur lors de l\'action');
    } finally {
      setChargement(false);
    }
  };

  const getActionLabel = () => {
    switch (action) {
      case 'preselectionner': return 'Présélectionner';
      case 'refuser': return 'Refuser';
      case 'accepter': return 'Accepter';
    }
  };

  const getActionColor = () => {
    switch (action) {
      case 'preselectionner': return 'blue';
      case 'refuser': return 'red';
      case 'accepter': return 'green';
    }
  };

  const color = getActionColor();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              {getActionLabel()} la candidature
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mb-4 p-3 bg-gray-50 rounded-md">
            <p className="text-sm text-gray-600">
              <span className="font-medium">Candidat:</span> {candidature.candidat?.nom}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Offre:</span> {candidature.offre?.titre}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {action === 'refuser' && (
              <div>
                <label htmlFor="motif-refus" className="block text-sm font-medium text-gray-700 mb-1">
                  Motif du refus *
                </label>
                <textarea
                  id="motif-refus"
                  value={motifRefus}
                  onChange={(e) => setMotifRefus(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Expliquez pourquoi cette candidature est refusée..."
                  required
                />
              </div>
            )}

            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                Notes internes (optionnel)
              </label>
              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-${color}-500 focus:border-${color}-500`}
                placeholder="Notes pour votre équipe..."
              />
            </div>

            {erreur && (
              <div className="bg-red-50 border border-red-200 rounded-md p-3">
                <p className="text-sm text-red-700">{erreur}</p>
              </div>
            )}

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                disabled={chargement}
              >
                Annuler
              </button>
              <button
                type="submit"
                className={`px-4 py-2 text-sm font-medium text-white bg-${color}-600 border border-transparent rounded-md hover:bg-${color}-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center`}
                disabled={chargement}
              >
                {chargement && (
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                {chargement ? 'En cours...' : getActionLabel()}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export function GestionCandidaturesEntreprise() {
  const [candidatures, setCandidatures] = useState<Candidature[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filtres, setFiltres] = useState({
    statut: '',
    id_offre: '',
    score_min: ''
  });
  const [modalAction, setModalAction] = useState<{
    candidature: Candidature;
    action: 'preselectionner' | 'refuser' | 'accepter';
  } | null>(null);
  const [candidatureSelectionnee, setCandidatureSelectionnee] = useState<Candidature | null>(null);

  const chargerCandidatures = async () => {
    try {
      setChargement(true);
      const filtersForAPI = {
        ...filtres,
        score_min: filtres.score_min ? parseInt(filtres.score_min) : undefined
      };
      
      const response = await CandidatureAPI.getCandidaturesEntreprise(
        page,
        10,
        filtersForAPI
      );
      
      if (response.donnees) {
        setCandidatures(response.donnees.donnees);
        setTotalPages(response.donnees.meta.totalPages);
      }
    } catch (error) {
      setErreur(error instanceof Error ? error.message : 'Erreur lors du chargement');
    } finally {
      setChargement(false);
    }
  };

  useEffect(() => {
    chargerCandidatures();
  }, [page, filtres]);

  const getStatutBadge = (statut: string) => {
    const styles = {
      en_attente: 'bg-yellow-100 text-yellow-800',
      preselectionne: 'bg-blue-100 text-blue-800',
      refuse: 'bg-red-100 text-red-800',
      accepte: 'bg-green-100 text-green-800'
    };

    const labels = {
      en_attente: 'En attente',
      preselectionne: 'Présélectionné',
      refuse: 'Refusé',
      accepte: 'Accepté'
    };

    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${styles[statut as keyof typeof styles] || 'bg-gray-100 text-gray-800'}`}>
        {labels[statut as keyof typeof labels] || statut}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const handleActionSuccess = () => {
    setModalAction(null);
    chargerCandidatures();
  };

  if (chargement && candidatures.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header avec filtres */}
      <div className="flex flex-col space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Candidatures</h2>
          <p className="text-gray-600">Gérez les candidatures reçues pour vos offres</p>
        </div>
        
        <div className="flex flex-wrap gap-4">
          <select
            value={filtres.statut}
            onChange={(e) => {
              setFiltres(prev => ({ ...prev, statut: e.target.value }));
              setPage(1);
            }}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Tous les statuts</option>
            <option value="en_attente">En attente</option>
            <option value="preselectionne">Présélectionné</option>
            <option value="refuse">Refusé</option>
            <option value="accepte">Accepté</option>
          </select>

          <input
            type="number"
            placeholder="Score minimum"
            value={filtres.score_min}
            onChange={(e) => {
              setFiltres(prev => ({ ...prev, score_min: e.target.value }));
              setPage(1);
            }}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            min="0"
            max="100"
          />
        </div>
      </div>

      {erreur && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-red-700">{erreur}</p>
          </div>
        </div>
      )}

      {/* Liste des candidatures */}
      {candidatures.length === 0 ? (
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune candidature</h3>
          <p className="mt-1 text-sm text-gray-500">
            Aucune candidature ne correspond aux filtres sélectionnés.
          </p>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {candidatures.map((candidature) => (
              <li key={candidature.id_candidature}>
                <div className="px-4 py-4 sm:px-6 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <h3 className="text-lg font-medium text-gray-900">
                            {candidature.candidat?.nom || 'Candidat inconnu'}
                          </h3>
                          {getStatutBadge(candidature.statut)}
                        </div>
                        
                        {candidature.score_compatibilite && (
                          <div className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            candidature.score_compatibilite >= 80 ? 'bg-green-100 text-green-800' :
                            candidature.score_compatibilite >= 60 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            Score: {candidature.score_compatibilite}%
                          </div>
                        )}
                      </div>
                      
                      <div className="mt-2 flex items-center text-sm text-gray-500 space-x-4">
                        <div className="flex items-center">
                          <svg className="flex-shrink-0 mr-1.5 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m-8 0h8" />
                          </svg>
                          {candidature.offre?.titre || 'Offre non disponible'}
                        </div>
                        
                        <div className="flex items-center">
                          <svg className="flex-shrink-0 mr-1.5 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h6m-6 0l-2 9a2 2 0 002 2h8a2 2 0 002-2l-2-9" />
                          </svg>
                          Candidature du {formatDate(candidature.date_candidature)}
                        </div>
                      </div>
                      
                      {candidature.lettre_motivation && (
                        <div className="mt-2">
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {candidature.lettre_motivation}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center space-x-2 ml-4">
                      <button
                        onClick={() => setCandidatureSelectionnee(candidature)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Détails
                      </button>
                      
                      {candidature.statut === 'en_attente' && (
                        <>
                          <button
                            onClick={() => setModalAction({ candidature, action: 'preselectionner' })}
                            className="px-3 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded-full hover:bg-blue-200"
                          >
                            Présélectionner
                          </button>
                          <button
                            onClick={() => setModalAction({ candidature, action: 'refuser' })}
                            className="px-3 py-1 text-xs font-medium text-red-700 bg-red-100 rounded-full hover:bg-red-200"
                          >
                            Refuser
                          </button>
                        </>
                      )}
                      
                      {candidature.statut === 'preselectionne' && (
                        <button
                          onClick={() => setModalAction({ candidature, action: 'accepter' })}
                          className="px-3 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full hover:bg-green-200"
                        >
                          Accepter
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex flex-1 justify-between sm:hidden">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Précédent
            </button>
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Suivant
            </button>
          </div>
          
          <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Page <span className="font-medium">{page}</span> sur{' '}
                <span className="font-medium">{totalPages}</span>
              </p>
            </div>
            <div>
              <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
                  </svg>
                </button>
                
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = Math.max(1, Math.min(totalPages - 4, page - 2)) + i;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                        pageNum === page
                          ? 'z-10 bg-blue-600 text-white focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'
                          : 'text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                  </svg>
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Modal d'action */}
      {modalAction && (
        <ModalAction
          candidature={modalAction.candidature}
          action={modalAction.action}
          onClose={() => setModalAction(null)}
          onSuccess={handleActionSuccess}
        />
      )}

      {/* Modal détails candidature */}
      {candidatureSelectionnee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Détails de la candidature</h2>
                <button
                  onClick={() => setCandidatureSelectionnee(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Candidat</h3>
                    <p className="mt-1 text-sm text-gray-900">{candidatureSelectionnee.candidat?.nom}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Email</h3>
                    <p className="mt-1 text-sm text-gray-900">{candidatureSelectionnee.candidat?.email}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Statut</h3>
                    <div className="mt-1">{getStatutBadge(candidatureSelectionnee.statut)}</div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Date de candidature</h3>
                    <p className="mt-1 text-sm text-gray-900">{formatDate(candidatureSelectionnee.date_candidature)}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500">Lettre de motivation</h3>
                  <div className="mt-1 p-3 bg-gray-50 rounded-md">
                    <p className="text-sm text-gray-900 whitespace-pre-wrap">
                      {candidatureSelectionnee.lettre_motivation}
                    </p>
                  </div>
                </div>

                {candidatureSelectionnee.notes_internes && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Notes internes</h3>
                    <div className="mt-1 p-3 bg-yellow-50 rounded-md">
                      <p className="text-sm text-gray-900 whitespace-pre-wrap">
                        {candidatureSelectionnee.notes_internes}
                      </p>
                    </div>
                  </div>
                )}

                {candidatureSelectionnee.motif_refus && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Motif du refus</h3>
                    <div className="mt-1 p-3 bg-red-50 rounded-md">
                      <p className="text-sm text-red-700 whitespace-pre-wrap">
                        {candidatureSelectionnee.motif_refus}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}