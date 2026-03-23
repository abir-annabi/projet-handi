"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { construireUrlApi } from "@/lib/config";
import { ReponseApi, UtilisateurConnecte } from "@/types/api";

export function FormulaireConnexion() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [mdp, setMdp] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [chargement, setChargement] = useState(false);

  const soumettre = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setChargement(true);
    setMessage(null);
    setErreur(null);

    try {
      const reponse = await fetch(construireUrlApi("/api/auth/connexion"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, mdp }),
      });

      const resultat = (await reponse.json()) as ReponseApi<{
        token?: string;
        utilisateur?: UtilisateurConnecte;
      }>;

      if (!reponse.ok) {
        throw new Error(resultat.message ?? "Login failed.");
      }

      if (typeof window !== "undefined" && resultat.donnees?.token) {
        localStorage.setItem("token_auth", resultat.donnees.token);
        localStorage.setItem("utilisateur_connecte", JSON.stringify(resultat.donnees.utilisateur ?? null));
        
        // Redirection immédiate vers la page home
        setMessage("Connexion réussie. Redirection...");
        router.push("/home");
        return;
      }
    } catch (cause) {
      setErreur(cause instanceof Error ? cause.message : "An error occurred.");
    } finally {
      setChargement(false);
    }
  };

  return (
    <form className="carte bloc-principal" onSubmit={soumettre}>
      <div className="grille-formulaire">
        <div className="groupe-champ">
          <label htmlFor="email">Email</label>
          <input id="email" className="champ" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </div>
        <div className="groupe-champ">
          <label htmlFor="mdp">Password</label>
          <input id="mdp" className="champ" type="password" value={mdp} onChange={(event) => setMdp(event.target.value)} required />
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
        <button className="bouton-primaire" disabled={chargement} type="submit">
          {chargement ? "Signing in..." : "Sign In"}
        </button>
      </div>
      {message ? <p className="message message-info">{message}</p> : null}
      {erreur ? <p className="message message-erreur">{erreur}</p> : null}
    </form>
  );
}
