"use client";

import { useState } from "react";
import { construireUrlApi } from "@/lib/config";
import { QuestionEditor } from "./question-editor";

interface Question {
  contenu_question: string;
  type_question: 'choix_multiple' | 'vrai_faux' | 'echelle_likert' | 'texte_libre';
  score_question: number;
  ordre: number;
  obligatoire: boolean;
  options: Option[];
}

interface Option {
  texte_option: string;
  est_correcte: boolean;
  score_option: number;
  ordre: number;
}

interface ModalCreationTestProps {
  onSave: () => void;
  onCancel: () => void;
}

export function ModalCreationTest({ onSave, onCancel }: ModalCreationTestProps) {
  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    type_test: "soft_skills",
    duree_minutes: 30,
    date_debut_validite: new Date().toISOString().split('T')[0],
    date_fin_validite: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    instructions: ""
  });

  const [questions, setQuestions] = useState<Question[]>([]);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [etapeActuelle, setEtapeActuelle] = useState(1); // 1: Info générale, 2: Questions

  const ajouterQuestion = () => {
    const nouvelleQuestion: Question = {
      contenu_question: "",
      type_question: "choix_multiple",
      score_question: 10,
      ordre: questions.length + 1,
      obligatoire: true,
      options: []
    };
    setQuestions([...questions, nouvelleQuestion]);
  };

  const modifierQuestion = (index: number, question: Partial<Question>) => {
    const nouvellesQuestions = [...questions];
    nouvellesQuestions[index] = { ...nouvellesQuestions[index], ...question };
    setQuestions(nouvellesQuestions);
  };

  const supprimerQuestion = (index: number) => {
    const nouvellesQuestions = questions.filter((_, i) => i !== index);
    // Réorganiser les ordres
    nouvellesQuestions.forEach((q, i) => q.ordre = i + 1);
    setQuestions(nouvellesQuestions);
  };

  const ajouterOption = (questionIndex: number) => {
    const nouvellesQuestions = [...questions];
    const nouvelleOption: Option = {
      texte_option: "",
      est_correcte: false,
      score_option: 0,
      ordre: nouvellesQuestions[questionIndex].options.length + 1
    };
    nouvellesQuestions[questionIndex].options.push(nouvelleOption);
    setQuestions(nouvellesQuestions);
  };

  const modifierOption = (questionIndex: number, optionIndex: number, option: Partial<Option>) => {
    const nouvellesQuestions = [...questions];
    nouvellesQuestions[questionIndex].options[optionIndex] = {
      ...nouvellesQuestions[questionIndex].options[optionIndex],
      ...option
    };
    setQuestions(nouvellesQuestions);
  };

  const supprimerOption = (questionIndex: number, optionIndex: number) => {
    const nouvellesQuestions = [...questions];
    nouvellesQuestions[questionIndex].options = nouvellesQuestions[questionIndex].options.filter((_, i) => i !== optionIndex);
    // Réorganiser les ordres
    nouvellesQuestions[questionIndex].options.forEach((o, i) => o.ordre = i + 1);
    setQuestions(nouvellesQuestions);
  };

  const validerEtape1 = () => {
    if (!formData.titre || !formData.description) {
      setErreur("Titre et description sont requis");
      return false;
    }
    if (new Date(formData.date_fin_validite) <= new Date(formData.date_debut_validite)) {
      setErreur("La date de fin doit être postérieure à la date de début");
      return false;
    }
    return true;
  };

  const validerEtape2 = () => {
    if (questions.length === 0) {
      setErreur("Au moins une question est requise");
      return false;
    }

    for (let i = 0; i < questions.length; i++) {
      const question = questions[i];
      if (!question.contenu_question) {
        setErreur(`La question ${i + 1} doit avoir un contenu`);
        return false;
      }

      if (['choix_multiple', 'vrai_faux'].includes(question.type_question)) {
        if (question.options.length === 0) {
          setErreur(`La question ${i + 1} doit avoir au moins une option`);
          return false;
        }

        const optionsCorrectes = question.options.filter(o => o.est_correcte);
        if (optionsCorrectes.length === 0) {
          setErreur(`La question ${i + 1} doit avoir au moins une option correcte`);
          return false;
        }
      }
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validerEtape2()) return;

    setChargement(true);
    setErreur(null);

    try {
      const token = localStorage.getItem("token_auth");
      const testData = {
        ...formData,
        date_debut_validite: new Date(formData.date_debut_validite).toISOString(),
        date_fin_validite: new Date(formData.date_fin_validite).toISOString(),
        questions
      };

      const response = await fetch(construireUrlApi("/api/tests-psychologiques/admin/tests"), {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(testData)
      });

      if (response.ok) {
        onSave();
      } else {
        const resultat = await response.json();
        setErreur(resultat.message || "Erreur lors de la création");
      }
    } catch (error) {
      setErreur("Erreur de connexion");
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">
              Créer un nouveau test - Étape {etapeActuelle}/2
            </h3>
            <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
              ✕
            </button>
          </div>
          
          {/* Indicateur d'étapes */}
          <div className="flex mt-4">
            <div className={`flex-1 h-2 rounded-l ${etapeActuelle >= 1 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            <div className={`flex-1 h-2 rounded-r ${etapeActuelle >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
          </div>
        </div>

        <div className="p-6">
          {erreur && (
            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md mb-4">
              {erreur}
            </div>
          )}

          {etapeActuelle === 1 ? (
            <div className="space-y-4">
              <h4 className="text-lg font-medium">Informations générales</h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Titre du test</label>
                <input
                  type="text"
                  value={formData.titre}
                  onChange={(e) => setFormData(prev => ({ ...prev, titre: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ex: Test de Communication"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Décrivez l'objectif du test..."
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Durée (minutes)</label>
                  <input
                    type="number"
                    value={formData.duree_minutes}
                    onChange={(e) => setFormData(prev => ({ ...prev, duree_minutes: parseInt(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="5"
                    max="180"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date de début</label>
                  <input
                    type="date"
                    value={formData.date_debut_validite}
                    onChange={(e) => setFormData(prev => ({ ...prev, date_debut_validite: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date de fin</label>
                  <input
                    type="date"
                    value={formData.date_fin_validite}
                    onChange={(e) => setFormData(prev => ({ ...prev, date_fin_validite: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Instructions</label>
                <textarea
                  value={formData.instructions}
                  onChange={(e) => setFormData(prev => ({ ...prev, instructions: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Instructions pour les candidats..."
                />
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h4 className="text-lg font-medium">Questions du test</h4>
                <button
                  onClick={ajouterQuestion}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  ➕ Ajouter une question
                </button>
              </div>

              {questions.map((question, questionIndex) => (
                <QuestionEditor
                  key={questionIndex}
                  question={question}
                  questionIndex={questionIndex}
                  onModifier={(q) => modifierQuestion(questionIndex, q)}
                  onSupprimer={() => supprimerQuestion(questionIndex)}
                  onAjouterOption={() => ajouterOption(questionIndex)}
                  onModifierOption={(optionIndex, option) => modifierOption(questionIndex, optionIndex, option)}
                  onSupprimerOption={(optionIndex) => supprimerOption(questionIndex, optionIndex)}
                />
              ))}

              {questions.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  Aucune question ajoutée. Cliquez sur "Ajouter une question" pour commencer.
                </div>
              )}
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex justify-between">
          <div>
            {etapeActuelle === 2 && (
              <button
                onClick={() => setEtapeActuelle(1)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              >
                ← Précédent
              </button>
            )}
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            >
              Annuler
            </button>
            
            {etapeActuelle === 1 ? (
              <button
                onClick={() => {
                  if (validerEtape1()) {
                    setErreur(null);
                    setEtapeActuelle(2);
                  }
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Suivant →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={chargement}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {chargement ? "Création..." : "Créer le test"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}