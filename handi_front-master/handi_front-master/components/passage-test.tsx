"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { construireUrlApi } from "@/lib/config";

interface Question {
  id_question: string;
  contenu_question: string;
  type_question: 'choix_multiple' | 'vrai_faux' | 'echelle_likert' | 'texte_libre';
  ordre: number;
  obligatoire: boolean;
  options: Option[];
}

interface Option {
  id_option: string;
  texte_option: string;
  ordre: number;
}

interface Test {
  id_test: string;
  titre: string;
  description: string;
  duree_minutes: number;
  instructions: string;
  questions: Question[];
}

interface PassageTestProps {
  test: Test;
  onTerminer: () => void;
  onAnnuler: () => void;
}

export function PassageTest({ test, onTerminer, onAnnuler }: PassageTestProps) {
  const [reponses, setReponses] = useState<Record<string, any>>({});
  const [questionActuelle, setQuestionActuelle] = useState(0);
  const [tempsRestant, setTempsRestant] = useState(test.duree_minutes * 60); // en secondes
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [tempsDebut] = useState(Date.now());
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isSubmittedRef = useRef(false);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTempsRestant(prev => {
        if (prev <= 1) {
          if (!isSubmittedRef.current) {
            isSubmittedRef.current = true;
            soumettreTest();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const formatTemps = (secondes: number) => {
    const minutes = Math.floor(secondes / 60);
    const secs = secondes % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const enregistrerReponse = (idQuestion: string, reponse: any) => {
    setReponses(prev => ({
      ...prev,
      [idQuestion]: reponse
    }));
  };

  const questionSuivante = () => {
    if (questionActuelle < test.questions.length - 1) {
      setQuestionActuelle(prev => prev + 1);
    }
  };

  const questionPrecedente = () => {
    if (questionActuelle > 0) {
      setQuestionActuelle(prev => prev - 1);
    }
  };

  const allerALaQuestion = (index: number) => {
    setQuestionActuelle(index);
  };

  const soumettreTest = useCallback(async () => {
    if (isSubmittedRef.current) {
      return; // Prevent multiple submissions
    }
    
    isSubmittedRef.current = true;
    
    // Clear the timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    setChargement(true);
    setErreur(null);

    try {
      const token = localStorage.getItem("token_auth");
      const tempsPasseMinutes = Math.max(1, Math.round((Date.now() - tempsDebut) / (1000 * 60)));
      
      // Formater les réponses selon le format attendu par l'API
      const reponsesFormatees = Object.entries(reponses).map(([idQuestion, reponse]) => {
        const question = test.questions.find(q => q.id_question === idQuestion);
        
        if (question?.type_question === 'texte_libre') {
          return {
            id_question: idQuestion,
            reponse_texte: reponse
          };
        } else {
          return {
            id_question: idQuestion,
            id_option: reponse
          };
        }
      });

      const response = await fetch(
        construireUrlApi(`/api/tests-psychologiques/candidat/tests/${test.id_test}/soumettre`),
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            reponses: reponsesFormatees,
            temps_passe_minutes: tempsPasseMinutes
          })
        }
      );

      if (response.ok) {
        const resultat = await response.json();
        console.log("✅ Test soumis avec succès:", resultat);
        onTerminer();
      } else {
        const resultat = await response.json();
        console.error('❌ Erreur backend:', resultat);
        setErreur(resultat.message || "Erreur lors de la soumission du test");
      }
    } catch (error) {
      setErreur("Erreur de connexion");
    } finally {
      setChargement(false);
    }
  }, [test.id_test, reponses, test.questions, tempsDebut, onTerminer]);

  const validerReponses = () => {
    const questionsObligatoires = test.questions.filter(q => q.obligatoire);
    const reponsesManquantes = questionsObligatoires.filter(q => !reponses[q.id_question]);
    
    if (reponsesManquantes.length > 0) {
      setErreur(`Veuillez répondre aux questions obligatoires : ${reponsesManquantes.map(q => q.ordre).join(', ')}`);
      return false;
    }

    // Vérifier que le temps de passage est valide (au moins 1 minute)
    const tempsPasseMinutes = Math.max(1, Math.round((Date.now() - tempsDebut) / (1000 * 60)));
    if (tempsPasseMinutes <= 0) {
      setErreur("Temps de passage invalide. Veuillez patienter au moins une minute avant de soumettre.");
      return false;
    }
    
    return true;
  };

  const handleSoumettre = () => {
    if (isSubmittedRef.current) {
      return; // Prevent multiple submissions
    }
    
    if (validerReponses()) {
      if (confirm("Êtes-vous sûr de vouloir soumettre votre test ? Cette action est irréversible.")) {
        soumettreTest();
      }
    }
  };

  const question = test.questions[questionActuelle];
  const progression = ((questionActuelle + 1) / test.questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header fixe */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">{test.titre}</h1>
              <p className="text-sm text-gray-600">
                Question {questionActuelle + 1} sur {test.questions.length}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`text-lg font-mono ${tempsRestant < 300 ? 'text-red-600' : 'text-gray-700'}`}>
                ⏱️ {formatTemps(tempsRestant)}
              </div>
              <button
                onClick={() => {
                  if (confirm("Êtes-vous sûr de vouloir abandonner le test ?")) {
                    onAnnuler();
                  }
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Abandonner
              </button>
            </div>
          </div>
          
          {/* Barre de progression */}
          <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progression}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Navigation des questions */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-4 sticky top-24">
                <h3 className="font-medium text-gray-900 mb-3">Navigation</h3>
                <div className="grid grid-cols-5 lg:grid-cols-3 gap-2">
                  {test.questions.map((q, index) => (
                    <button
                      key={q.id_question}
                      onClick={() => allerALaQuestion(index)}
                      className={`w-8 h-8 rounded text-sm font-medium ${
                        index === questionActuelle
                          ? 'bg-blue-600 text-white'
                          : reponses[q.id_question]
                          ? 'bg-green-100 text-green-800'
                          : q.obligatoire
                          ? 'bg-red-50 text-red-600 border border-red-200'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
                <div className="mt-4 text-xs text-gray-500">
                  <div className="flex items-center mb-1">
                    <div className="w-3 h-3 bg-green-100 rounded mr-2"></div>
                    Répondu
                  </div>
                  <div className="flex items-center mb-1">
                    <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
                    Actuelle
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-50 border border-red-200 rounded mr-2"></div>
                    Obligatoire
                  </div>
                </div>
              </div>
            </div>

            {/* Question actuelle */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-lg shadow-md p-6">
                {erreur && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md mb-6">
                    {erreur}
                  </div>
                )}

                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-sm font-medium text-gray-500">
                      Question {question.ordre}
                    </span>
                    {question.obligatoire && (
                      <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                        Obligatoire
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-medium text-gray-900 mb-4">
                    {question.contenu_question}
                  </h2>
                </div>

                {/* Options de réponse */}
                <div className="space-y-3">
                  {question.type_question === 'choix_multiple' && (
                    <div className="space-y-2">
                      {question.options.map((option) => (
                        <label key={option.id_option} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="radio"
                            name={`question_${question.id_question}`}
                            value={option.id_option}
                            checked={reponses[question.id_question] === option.id_option}
                            onChange={(e) => enregistrerReponse(question.id_question, e.target.value)}
                            className="mr-3"
                          />
                          <span className="text-gray-900">{option.texte_option}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {question.type_question === 'vrai_faux' && (
                    <div className="space-y-2">
                      {question.options.map((option) => (
                        <label key={option.id_option} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="radio"
                            name={`question_${question.id_question}`}
                            value={option.id_option}
                            checked={reponses[question.id_question] === option.id_option}
                            onChange={(e) => enregistrerReponse(question.id_question, e.target.value)}
                            className="mr-3"
                          />
                          <span className="text-gray-900">{option.texte_option}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {question.type_question === 'echelle_likert' && (
                    <div className="space-y-2">
                      {question.options.map((option) => (
                        <label key={option.id_option} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="radio"
                            name={`question_${question.id_question}`}
                            value={option.id_option}
                            checked={reponses[question.id_question] === option.id_option}
                            onChange={(e) => enregistrerReponse(question.id_question, e.target.value)}
                            className="mr-3"
                          />
                          <span className="text-gray-900">{option.texte_option}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {question.type_question === 'texte_libre' && (
                    <textarea
                      value={reponses[question.id_question] || ''}
                      onChange={(e) => enregistrerReponse(question.id_question, e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Saisissez votre réponse..."
                    />
                  )}
                </div>

                {/* Navigation */}
                <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
                  <button
                    onClick={questionPrecedente}
                    disabled={questionActuelle === 0}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ← Précédent
                  </button>

                  <div className="text-sm text-gray-500">
                    {Object.keys(reponses).length} / {test.questions.length} réponses
                  </div>

                  {questionActuelle === test.questions.length - 1 ? (
                    <button
                      onClick={handleSoumettre}
                      disabled={chargement}
                      className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                    >
                      {chargement ? "Soumission..." : "🏁 Terminer le test"}
                    </button>
                  ) : (
                    <button
                      onClick={questionSuivante}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Suivant →
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}