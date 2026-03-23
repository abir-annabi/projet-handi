"use client";

import { useState, useEffect } from "react";
import { RouteProtegee } from "@/components/route-protegee";

function EntretiensEntreprisePage() {
  const [entretiens, setEntretiens] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simuler le chargement des entretiens
    setTimeout(() => {
      setEntretiens([
        {
          id: "1",
          candidat: {
            nom: "Marie Martin",
            email: "marie.martin@email.com"
          },
          offre: {
            titre: "Designer UX/UI"
          },
          date_heure: "2024-03-20T14:00:00",
          type: "visio",
          lieu_visio: "https://meet.google.com/abc-def-ghi",
          statut: "planifie",
          duree_prevue: "1 heure",
          contact_entreprise: "pierre.martin@entreprise.com",
          notes: "Préparer les questions sur l'expérience UX et demander de présenter le portfolio."
        },
        {
          id: "2",
          candidat: {
            nom: "Jean Dupont",
            email: "jean.dupont@email.com"
          },
          offre: {
            titre: "Développeur Full Stack"
          },
          date_heure: "2024-03-18T10:30:00",
          type: "presentiel",
          lieu: "123 Avenue des Champs-Élysées, 75008 Paris",
          statut: "confirme",
          duree_prevue: "45 minutes",
          contact_entreprise: "marie.dubois@entreprise.com"
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      time: date.toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    };
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      visio: '💻',
      presentiel: '🏢',
      telephonique: '📞'
    };
    return icons[type] || '📅';
  };

  const getStatusBadge = (statut: string) => {
    const statusConfig = {
      planifie: { label: 'Planifié', class: 'bg-yellow-100 text-yellow-800', icon: '📅' },
      confirme: { label: 'Confirmé', class: 'bg-green-100 text-green-800', icon: '✅' },
      reporte: { label: 'Reporté', class: 'bg-orange-100 text-orange-800', icon: '⏰' },
      annule: { label: 'Annulé', class: 'bg-red-100 text-red-800', icon: '❌' },
      termine: { label: 'Terminé', class: 'bg-gray-100 text-gray-800', icon: '✔️' }
    };
    const config = statusConfig[statut] || statusConfig.planifie;
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config.class}`}>
        {config.icon} {config.label}
      </span>
    );
  };

  const changerStatut = (id: string, nouveauStatut: string) => {
    setEntretiens(prev => prev.map(entretien => 
      entretien.id === id 
        ? { ...entretien, statut: nouveauStatut }
        : entretien
    ));
    
    const actions = {
      reporte: 'reporté',
      annule: 'annulé',
      termine: 'terminé'
    };
    
    alert(`Entretien ${actions[nouveauStatut]} avec succès !`);
  };

  const planifierNouvelEntretien = () => {
    alert('Fonctionnalité de planification à implémenter');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des entretiens...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des Entretiens</h1>
            <p className="text-gray-600">Planifiez et gérez vos entretiens avec les candidats</p>
          </div>
          <button 
            onClick={planifierNouvelEntretien}
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <span>📅</span>
            <span>Planifier un entretien</span>
          </button>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-2xl font-bold text-blue-600">{entretiens.length}</div>
            <div className="text-gray-600">Total entretiens</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-2xl font-bold text-yellow-600">
              {entretiens.filter(e => e.statut === 'planifie').length}
            </div>
            <div className="text-gray-600">Planifiés</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-2xl font-bold text-green-600">
              {entretiens.filter(e => e.statut === 'confirme').length}
            </div>
            <div className="text-gray-600">Confirmés</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-2xl font-bold text-gray-600">
              {entretiens.filter(e => e.statut === 'termine').length}
            </div>
            <div className="text-gray-600">Terminés</div>
          </div>
        </div>

        {entretiens.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun entretien planifié</h3>
            <p className="text-gray-600 mb-6">Commencez par planifier votre premier entretien.</p>
            <button 
              onClick={planifierNouvelEntretien}
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
            >
              Planifier un entretien
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {entretiens.map((entretien) => {
              const dateTime = formatDateTime(entretien.date_heure);
              return (
                <div key={entretien.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{entretien.candidat.nom}</h3>
                        {getStatusBadge(entretien.statut)}
                      </div>
                      <p className="text-blue-600 font-medium mb-1">{entretien.offre.titre}</p>
                      <p className="text-gray-600">📧 {entretien.candidat.email}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-2xl mb-2">📅</div>
                      <div className="text-sm text-gray-600">Date</div>
                      <div className="font-medium">{dateTime.date}</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="text-2xl mb-2">🕐</div>
                      <div className="text-sm text-gray-600">Heure</div>
                      <div className="font-medium">{dateTime.time}</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="text-2xl mb-2">{getTypeIcon(entretien.type)}</div>
                      <div className="text-sm text-gray-600">Type</div>
                      <div className="font-medium capitalize">{entretien.type}</div>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <div className="text-2xl mb-2">⏱️</div>
                      <div className="text-sm text-gray-600">Durée</div>
                      <div className="font-medium">{entretien.duree_prevue}</div>
                    </div>
                  </div>

                  {/* Informations de lieu */}
                  {entretien.type === 'visio' && entretien.lieu_visio && (
                    <div className="bg-blue-50 p-4 rounded-lg mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">🔗 Lien de visioconférence</h4>
                      <a 
                        href={entretien.lieu_visio} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 underline break-all"
                      >
                        {entretien.lieu_visio}
                      </a>
                    </div>
                  )}

                  {entretien.type === 'presentiel' && entretien.lieu && (
                    <div className="bg-green-50 p-4 rounded-lg mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">📍 Adresse</h4>
                      <p className="text-gray-700">{entretien.lieu}</p>
                    </div>
                  )}

                  {/* Contact */}
                  {entretien.contact_entreprise && (
                    <div className="bg-gray-50 p-4 rounded-lg mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">👤 Contact entreprise</h4>
                      <a 
                        href={`mailto:${entretien.contact_entreprise}`}
                        className="text-blue-600 hover:text-blue-800 underline"
                      >
                        {entretien.contact_entreprise}
                      </a>
                    </div>
                  )}

                  {/* Notes */}
                  {entretien.notes && (
                    <div className="bg-yellow-50 p-4 rounded-lg mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">📝 Notes de préparation</h4>
                      <p className="text-gray-700">{entretien.notes}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                      ✏️ Modifier
                    </button>
                    
                    {entretien.statut === 'planifie' && (
                      <button 
                        onClick={() => changerStatut(entretien.id, 'reporte')}
                        className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 transition-colors"
                      >
                        ⏰ Reporter
                      </button>
                    )}
                    
                    {['planifie', 'confirme'].includes(entretien.statut) && (
                      <>
                        <button 
                          onClick={() => changerStatut(entretien.id, 'termine')}
                          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                        >
                          ✔️ Marquer terminé
                        </button>
                        <button 
                          onClick={() => changerStatut(entretien.id, 'annule')}
                          className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                        >
                          ❌ Annuler
                        </button>
                      </>
                    )}

                    {entretien.type === 'visio' && entretien.lieu_visio && (
                      <a
                        href={entretien.lieu_visio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors inline-block"
                      >
                        💻 Rejoindre la visio
                      </a>
                    )}

                    <a
                      href={`mailto:${entretien.candidat.email}`}
                      className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors inline-block"
                    >
                      📧 Contacter candidat
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function EntretiensEntreprisePageProtegee() {
  return (
    <RouteProtegee rolesAutorises={["entreprise"]}>
      <EntretiensEntreprisePage />
    </RouteProtegee>
  );
}