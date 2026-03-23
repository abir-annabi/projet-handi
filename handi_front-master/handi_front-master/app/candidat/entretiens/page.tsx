"use client";

import { useState, useEffect } from "react";
import { RouteProtegee } from "@/components/route-protegee";

function MesEntretiensPage() {
  const [entretiens, setEntretiens] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simuler le chargement des entretiens
    setTimeout(() => {
      setEntretiens([
        {
          id: "1",
          offre: {
            titre: "Designer UX/UI"
          },
          entreprise: {
            nom: "CreativeStudio",
            contact_rh_nom: "Marie Dubois",
            contact_rh_email: "marie.dubois@creativestudio.com"
          },
          date_heure: "2024-03-20T14:00:00",
          type: "visio",
          lieu_visio: "https://meet.google.com/abc-def-ghi",
          statut: "planifie",
          duree_prevue: "1 heure",
          notes: "Préparer votre portfolio et être prêt à présenter vos projets récents."
        },
        {
          id: "2",
          offre: {
            titre: "Développeur Full Stack"
          },
          entreprise: {
            nom: "TechCorp",
            contact_rh_nom: "Pierre Martin",
            contact_rh_email: "pierre.martin@techcorp.com"
          },
          date_heure: "2024-03-18T10:30:00",
          type: "presentiel",
          lieu: "123 Avenue des Champs-Élysées, 75008 Paris",
          statut: "confirme",
          duree_prevue: "45 minutes"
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

  const confirmerEntretien = (id: string) => {
    setEntretiens(prev => prev.map(entretien => 
      entretien.id === id 
        ? { ...entretien, statut: 'confirme' }
        : entretien
    ));
    alert('Entretien confirmé avec succès !');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement de vos entretiens...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes Entretiens</h1>
          <p className="text-gray-600">Gérez vos entretiens programmés</p>
        </div>

        {entretiens.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">🤝</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun entretien programmé</h3>
            <p className="text-gray-600">Vos entretiens apparaîtront ici une fois planifiés par les entreprises.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {entretiens.map((entretien) => {
              const dateTime = formatDateTime(entretien.date_heure);
              return (
                <div key={entretien.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{entretien.offre.titre}</h3>
                      <p className="text-blue-600 font-medium">{entretien.entreprise.nom}</p>
                    </div>
                    <div>
                      {getStatusBadge(entretien.statut)}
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

                  {/* Contact RH */}
                  {entretien.entreprise.contact_rh_nom && (
                    <div className="bg-gray-50 p-4 rounded-lg mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">👤 Contact RH</h4>
                      <p className="text-gray-700">{entretien.entreprise.contact_rh_nom}</p>
                      {entretien.entreprise.contact_rh_email && (
                        <a 
                          href={`mailto:${entretien.entreprise.contact_rh_email}`}
                          className="text-blue-600 hover:text-blue-800 underline"
                        >
                          {entretien.entreprise.contact_rh_email}
                        </a>
                      )}
                    </div>
                  )}

                  {/* Notes */}
                  {entretien.notes && (
                    <div className="bg-yellow-50 p-4 rounded-lg mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">📝 Notes importantes</h4>
                      <p className="text-gray-700">{entretien.notes}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    {entretien.statut === 'planifie' && (
                      <button
                        onClick={() => confirmerEntretien(entretien.id)}
                        className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                      >
                        ✅ Confirmer ma présence
                      </button>
                    )}
                    
                    {entretien.entreprise.contact_rh_email && (
                      <a
                        href={`mailto:${entretien.entreprise.contact_rh_email}`}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors inline-block"
                      >
                        📧 Contacter RH
                      </a>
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

export default function MesEntretiensPageProtegee() {
  return (
    <RouteProtegee rolesAutorises={["candidat"]}>
      <MesEntretiensPage />
    </RouteProtegee>
  );
}