"use client";

import { FormEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { construireUrlApi } from "@/lib/config";
import { ReponseApi, UtilisateurConnecte } from "@/types/api";
import { useAuth } from "@/hooks/useAuth";

export function FormulaireConnexion() {
  const router = useRouter();
  const { connexion, estConnecte, utilisateur } = useAuth();
  const [email, setEmail] = useState("");
  const [mdp, setMdp] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [chargement, setChargement] = useState(false);
  const [redirectionEnCours, setRedirectionEnCours] = useState(false);

  // Gérer la redirection après connexion réussie
  useEffect(() => {
    console.log('🔍 useEffect redirection - État actuel:', {
      estConnecte,
      utilisateur: utilisateur?.nom,
      role: utilisateur?.role,
      redirectionEnCours
    });

    if (estConnecte && utilisateur && redirectionEnCours) {
      console.log('🔄 useEffect - Redirection après connexion:', {
        estConnecte,
        utilisateur: utilisateur.nom,
        role: utilisateur.role
      });

      const role = utilisateur.role;
      let redirectUrl = '/home';
      
      if (role === 'admin') {
        redirectUrl = '/admin/demandes-en-attente';
      } else if (role === 'entreprise') {
        redirectUrl = '/entreprise/candidatures';
      } else {
        redirectUrl = '/home';
      }

      console.log('➡️ Redirection vers:', redirectUrl);
      
      // Utiliser setTimeout pour s'assurer que l'état est complètement mis à jour
      setTimeout(() => {
        console.log('🚀 Exécution de la redirection maintenant...');
        window.location.href = redirectUrl;
      }, 200);
    }
  }, [estConnecte, utilisateur, redirectionEnCours]);

  const soumettre = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setChargement(true);
    setMessage(null);
    setErreur(null);
    setRedirectionEnCours(false);

    try {
      console.log('🔄 Tentative de connexion:', { email, hasPassword: !!mdp });
      
      const reponse = await fetch(construireUrlApi("/api/auth/connexion"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, mdp }),
      });

      console.log('📡 Réponse serveur:', reponse.status, reponse.statusText);

      const resultat = (await reponse.json()) as ReponseApi<{
        token?: string;
        utilisateur?: UtilisateurConnecte;
      }>;

      console.log('📦 Données reçues:', resultat);

      if (!reponse.ok) {
        throw new Error(resultat.message ?? "Échec de la connexion");
      }

      if (resultat.donnees?.token && resultat.donnees?.utilisateur) {
        console.log('✅ Connexion réussie, mise à jour de l\'état...');
        
        // Utiliser le hook d'authentification pour gérer l'état
        connexion(resultat.donnees.token, resultat.donnees.utilisateur);
        
        setMessage("Connexion réussie ! Redirection...");
        setRedirectionEnCours(true);
        
        return;
      } else {
        console.error('❌ Données manquantes:', { 
          hasToken: !!resultat.donnees?.token, 
          hasUser: !!resultat.donnees?.utilisateur 
        });
        throw new Error("Données de connexion manquantes dans la réponse");
      }
    } catch (cause) {
      console.error('❌ Erreur de connexion:', cause);
      setErreur(cause instanceof Error ? cause.message : "Une erreur s'est produite");
      setRedirectionEnCours(false);
    } finally {
      setChargement(false);
    }
  };

  return (
    <form className="carte bloc-principal" onSubmit={soumettre}>
      <div className="grille-formulaire">
        <div className="groupe-champ">
          <label htmlFor="email">Email</label>
          <input 
            id="email" 
            className="champ" 
            type="email" 
            value={email} 
            onChange={(event) => setEmail(event.target.value)} 
            required 
            disabled={chargement}
            placeholder="demo@candidat.com"
          />
        </div>
        <div className="groupe-champ">
          <label htmlFor="mdp">Mot de passe</label>
          <input 
            id="mdp" 
            className="champ" 
            type="password" 
            value={mdp} 
            onChange={(event) => setMdp(event.target.value)} 
            required 
            disabled={chargement}
            placeholder="demo"
          />
        </div>
      </div>
      
      {/* Comptes de test */}
      {/* <div className="mt-4 p-3 bg-blue-50 rounded-md text-sm">
        <p className="font-medium text-blue-900 mb-2">Comptes de test disponibles :</p>
        <div className="space-y-1 text-blue-700">
          <p><strong>Candidat:</strong> demo@candidat.com / demo</p>
          <p><strong>Entreprise:</strong> demo@entreprise.com / demo</p>
          <p><strong>Admin:</strong> admin@test.com / admin123</p>
          <p><strong>Abir:</strong> abir@gmail.com / abir123</p>
        </div>
      </div> */}
      
      <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
        <button className="bouton-primaire" disabled={chargement} type="submit">
          {chargement ? "Connexion en cours..." : "Se connecter"}
        </button>
      </div>
      
      {message ? <p className="message message-info">{message}</p> : null}
      {erreur ? <p className="message message-erreur">{erreur}</p> : null}
    </form>
  );
}
