"use client";

import { useState, useEffect } from "react";
import { construireUrlApi } from "@/lib/config";

interface TestPsychologique {
  id_test: string;
  titre: string;
  description: string;
  type_test: string;
  duree_minutes: number;
  statut: string;
  score_total: number;
  date_debut_validite: string;
  date_fin_validite: string;
  created_at: string;
  createur: string;
}

interface ModalEditionTestProps {
  test: TestPsychologique;
  onSave: () => void;
  onCancel: () => void;
}

export function ModalEditionTest({ test, onSave, onCancel }: ModalEditionTestProps) {
  const [formData, setFormData] = useState({
    titre: test.titre,
    description: test.description,
    type_test: test.type_test,
    duree_minutes: test.duree_minutes,
    statut: test.statut,
    date_debut_validite: new Date(test.date_debut_validite).toISOString().split('T')[0],
    date_fin_validite: new Date(test.date_fin_validite).toISOString().split('T')[0],
    instructions: ""
  });

  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (new Date(formData.date_fin_validite) <= new Date(formData.date_debut_validite)) {
      setErreur("La date de fin doit être postérieure à la date de début");
      return;
    }

    setChargement(true);
    setErreur(null);

    try {
      const token = localStorage.getItem("token_auth");
      const testData = {
        ...formData,
        date_debut_validite: new Date(formData.date_debut_validite).toISOString(),
        date_fin_validite: new Date(formData.date_fin_validite).toISOString()
      };

      const response = await fetch(
        construireUrlApi(`/api/tests-psychologiques/admin/tests/${test.id_test}`),
        {
          method: "PUT",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify(testData)
        }
      );

      if (response.ok) {
        onSave();
      } else {
        const resultat = await response.json();
        setErreur(resultat.message || "Erreur lors de la modification");
      }
    } catch (error) {
      setErreur("Erreur de connexion");
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Modifier le test</h3>
            <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
              ✕
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {erreur && (
            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md mb-4">
              {erreur}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre du test</label>
              <input
                type="text"
                value={formData.titre}
                onChange={(e) => setFormData(prev => ({ ...prev, titre: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type de test</label>
                <select
                  value={formData.type_test}
                  onChange={(e) => setFormData(prev => ({ ...prev, type_test: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="soft_skills">Soft Skills</option>
                  <option value="personnalite">Personnalité</option>
                  <option value="competences">Compétences</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
                <select
                  value={formData.statut}
                  onChange={(e) => setFormData(prev => ({ ...prev, statut: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="actif">Actif</option>
                  <option value="inactif">Inactif</option>
                  <option value="brouillon">Brouillon</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Durée (minutes)</label>
              <input
                type="number"
                value={formData.duree_minutes}
                onChange={(e) => setFormData(prev => ({ ...prev, duree_minutes: parseInt(e.target.value) }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="5"
                max="180"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date de début</label>
                <input
                  type="date"
                  value={formData.date_debut_validite}
                  onChange={(e) => setFormData(prev => ({ ...prev, date_debut_validite: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date de fin</label>
                <input
                  type="date"
                  value={formData.date_fin_validite}
                  onChange={(e) => setFormData(prev => ({ ...prev, date_fin_validite: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-6 mt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={chargement}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {chargement ? "Modification..." : "Modifier"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}