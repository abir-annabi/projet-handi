"use client";

import { useEffect, useState } from "react";
import { construireUrlApi } from "@/lib/config";

export function BlocActivation({ token }: { token: string | null }) {
  const [etat, setEtat] = useState<"chargement" | "succes" | "erreur">("chargement");
  const [message, setMessage] = useState("Activation de votre compte en cours...");

  useEffect(() => {
    if (!token) {
      setEtat("erreur");
      setMessage("Le token d'activation est manquant.");
      return;
    }

    const activer = async () => {
      try {
        const reponse = await fetch(construireUrlApi(`/api/auth/activer/${token}`));
        const resultat = await reponse.json();

        if (!reponse.ok) {
          throw new Error(resultat.message ?? "Activation impossible.");
        }

        setEtat("succes");
        setMessage(resultat.message);
      } catch (cause) {
        setEtat("erreur");
        setMessage(cause instanceof Error ? cause.message : "Une erreur est survenue.");
      }
    };

    void activer();
  }, [token]);

  return <p className={`message ${etat === "erreur" ? "message-erreur" : etat === "succes" ? "message-info" : "message-neutre"}`}>{message}</p>;
}
