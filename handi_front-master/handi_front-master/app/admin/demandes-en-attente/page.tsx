"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { TableauDemandesAdmin } from "@/components/tableau-demandes-admin";
import { UtilisateurConnecte } from "@/types/api";

export default function DemandesEnAttentePage() {
  const router = useRouter();
  const [utilisateur, setUtilisateur] = useState<UtilisateurConnecte | null>(null);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté et est admin
    const utilisateurStr = localStorage.getItem("utilisateur_connecte");
    const token = localStorage.getItem("token_auth");

    if (!utilisateurStr || !token) {
      router.push("/connexion");
      return;
    }

    const utilisateurData = JSON.parse(utilisateurStr) as UtilisateurConnecte;

    if (utilisateurData.role !== "admin") {
      alert("Accès refusé. Cette page est réservée aux administrateurs.");
      router.push("/");
      return;
    }

    setUtilisateur(utilisateurData);
    setChargement(false);
  }, [router]);

  if (chargement) {
    return (
      <main className="page-centree section-page">
        <p>Vérification des permissions...</p>
      </main>
    );
  }

  if (!utilisateur) {
    return null;
  }

  return (
    <main className="page-centree section-page">
      <header className="entete-page">
        <div>
          <p className="badge">Administration</p>
          <h1 style={{ margin: 0 }}>Demandes en attente</h1>
          <p className="texte-secondaire">
            Bienvenue {utilisateur.nom}. Vous pouvez approuver ou refuser les demandes d&apos;inscription.
          </p>
        </div>
        <button 
          className="bouton-secondaire" 
          onClick={() => {
            localStorage.removeItem("token_auth");
            localStorage.removeItem("utilisateur_connecte");
            router.push("/connexion");
          }}
        >
          Déconnexion
        </button>
      </header>
      <TableauDemandesAdmin />
    </main>
  );
}
