"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import "./home.css";

export default function AccueilPage() {
  const router = useRouter();

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    const token = localStorage.getItem("token_auth");
    const utilisateurData = localStorage.getItem("utilisateur_connecte");

    if (token && utilisateurData) {
      // Rediriger vers la page home si déjà connecté
      router.push("/home");
    }
  }, [router]);
  return (
    <div className="page-accueil">
      {/* Header / Navigation */}
      <header className="header-principal">
        <div className="conteneur-header">
          <Link href="/" className="logo">
            <span className="logo-texte">HANDITALENTS</span>
          </Link>
          
          <nav className="navigation-principale">
            <Link href="/" className="lien-nav">HOME</Link>
            <Link href="/about" className="lien-nav">ABOUT US</Link>
            <Link href="/contact" className="lien-nav">CONTACT</Link>
            <button className="bouton-langue">
              EN
            </button>
            <Link href="/connexion" className="bouton-login">LOGIN</Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="hero-section">
        <div className="conteneur-hero">
          <p className="hero-subtitle">SMART INCLUSIVE HIRING</p>
          <h1 className="hero-title">
            WHERE TALENT<br />
            MEETS<br />
            OPPORTUNITY<br />
            WITHOUT BARRIERS
          </h1>
          <p className="hero-description">Find & Post Jobs</p>
        </div>

        {/* Bouton d'accessibilité flottant */}
        <div className="icone-accessibilite">
          <span className="icone-handicap">♿</span>
        </div>
      </main>
    </div>
  );
}
