"use client";

import Link from "next/link";
import { FormulaireConnexion } from "@/components/formulaire-connexion";

export default function ConnexionPage() {
  return (
    <main className="page-connexion">
      <div className="conteneur-connexion">
        <Link href="/" className="logo-retour">
          <span className="logo-texte">HANDITALENTS</span>
        </Link>
        
        <div className="carte-connexion">
          <h1 className="titre-connexion">Welcome Back</h1>
          <p className="sous-titre-connexion">Sign in to access your account</p>
          
          <FormulaireConnexion />
          
          <p className="lien-inscription">
            Don't have an account? <Link href="/inscription">Create one here</Link>
          </p>
        </div>
      </div>

      <style jsx>{`
        .page-connexion {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: linear-gradient(135deg, #C4D4D4 0%, #7F9999 100%);
        }

        .conteneur-connexion {
          max-width: 480px;
          width: 100%;
        }

        .logo-retour {
          display: inline-block;
          text-decoration: none;
          margin-bottom: 2rem;
          transition: transform 0.3s ease;
        }

        .logo-retour:hover {
          transform: translateX(-5px);
        }

        .logo-texte {
          font-size: 1.5rem;
          font-weight: 800;
          color: #2C5F5F;
          letter-spacing: 0.05em;
          font-family: 'Georgia', 'Times New Roman', serif;
          text-transform: uppercase;
        }

        .carte-connexion {
          background: white;
          border-radius: 20px;
          padding: 3rem;
          box-shadow: 0 8px 30px rgba(44, 95, 95, 0.15);
        }

        .titre-connexion {
          font-size: 2rem;
          font-weight: 700;
          text-align: center;
          color: #2C5F5F;
          margin: 0 0 0.5rem 0;
        }

        .sous-titre-connexion {
          text-align: center;
          color: #7F9999;
          margin-bottom: 2rem;
          font-size: 0.95rem;
        }

        .lien-inscription {
          text-align: center;
          color: #2C5F5F;
          font-size: 0.95rem;
          margin-top: 1.5rem;
        }

        .lien-inscription a {
          color: #1B7F7F;
          font-weight: 600;
          text-decoration: none;
        }

        .lien-inscription a:hover {
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .carte-connexion {
            padding: 2rem;
          }
        }
      `}</style>
    </main>
  );
}
