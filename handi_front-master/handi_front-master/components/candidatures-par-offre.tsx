"use client";

import { useState, useEffect } from 'react';
import { CandidatureAPI } from '@/lib/candidature-api';
import { Candidature, ReponsePaginee } from '@/types/api';

interface CandidaturesParOffreProps {
  idOffre: string;
  titreOffre: string;
  onClose: () => void;
}

export function CandidaturesParOffre({ idOffre, titreOffre, onClose }: CandidaturesParOffreProps) {
  const [candidatures, setCandidatures] = useState<Candidature[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filtreStatut, setFiltreStatut] = useState('');

  const chargerCandidatures = async () => {
    try {
      setChargement(true);
      const response = await CandidatureAPI.getCandidaturesParOffre(
        idOffre,
        page,
        10,
        filtreStatut || undefined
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
  }, [page, filtreStatut, idOffre]);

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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Candidatures pour l'offre</h2>
              <p className="text-gray-600 mt-1">{titreOffre}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Filtres */}
          <div className="mt-4 flex items-center space-x-4">
            <select
              value={filtreStatut}
              onChange={(e) => {
                setFiltreStatut(e.target.value);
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
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {chargement ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : erreur ? (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="flex">
                <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-red-700">{erreur}</p>
              </div>
            </div>
          ) : candidatures.length === 0 ? (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune candidature</h3>
              <p className="mt-1 text-sm text-gray-500">
                Aucune candidature n'a été reçue pour cette offre.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {candidatures.map((candidature) => (
                <div key={candidature.id_candidature} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                  <div className="flex items-center justify-between mb-3">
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
                  
                  <div className="text-sm text-gray-600 mb-3">
                    <p><span className="font-medium">Email:</span> {candidature.candidat?.email}</p>
                    <p><span className="font-medium">Date de candidature:</span> {formatDate(candidature.date_candidature)}</p>
                  </div>
                  
                  {candidature.lettre_motivation && (
                    <div className="mb-3">
                      <h4 className="text-sm font-medium text-gray-700 mb-1">Lettre de motivation:</h4>
                      <p className="text-sm text-gray-600 bg-white p-3 rounded border line-clamp-3">
                        {candidature.lettre_motivation}
                      </p>
                    </div>
                  )}
                  
                  {candidature.notes_internes && (
                    <div className="mb-3">
                      <h4 className="text-sm font-medium text-gray-700 mb-1">Notes internes:</h4>
                      <p className="text-sm text-gray-600 bg-yellow-50 p-2 rounded border">
                        {candidature.notes_internes}
                      </p>
                    </div>
                  )}
                  
                  {candidature.motif_refus && (
                    <div className="mb-3">
                      <h4 className="text-sm font-medium text-gray-700 mb-1">Motif du refus:</h4>
                      <p className="text-sm text-red-700 bg-red-50 p-2 rounded border">
                        {candidature.motif_refus}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4">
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
        </div>
      </div>
    </div>
  );
}