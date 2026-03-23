"use client";

import Link from "next/link";

export default function InscriptionPage() {
  return (
    <main className="page-inscription">
      <div className="conteneur-inscription">
        <Link href="/" className="logo-retour">
          <span className="logo-texte">HANDITALENTS</span>
        </Link>
        
        <h1 className="titre-principal">Choose Your Account Type</h1>
        
        <div className="grille-cartes">
          {/* Carte Candidat */}
          <div className="carte-choix">
            <div className="icone-carte">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <h2 className="titre-carte">Job Seeker</h2>
            <p className="description-carte">
              Looking for your next career opportunity? Access job opportunities and connect with employers.
            </p>
            <Link href="/inscription/candidat" className="bouton-carte">
              Sign up as Job Seeker
            </Link>
          </div>

          {/* Carte Entreprise */}
          <div className="carte-choix">
            <div className="icone-carte">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="4" y="2" width="16" height="20" rx="2" />
                <path d="M9 6h6M9 10h6M9 14h6M9 18h6" />
              </svg>
            </div>
            <h2 className="titre-carte">Company & Staff</h2>
            <p className="description-carte">
              Recruiters and support staff. Post jobs, conduct interviews, and find talented candidates.
            </p>
            <Link href="/inscription/entreprise" className="bouton-carte">
              Sign up as Company/Staff
            </Link>
          </div>
        </div>

        <p className="lien-connexion">
          Already have an account? <Link href="/connexion">Sign in here</Link>
        </p>
      </div>

      <style jsx>{`
        .page-inscription {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: linear-gradient(135deg, #C4D4D4 0%, #7F9999 100%);
        }

        .conteneur-inscription {
          max-width: 900px;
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

        .titre-principal {
          font-size: clamp(2rem, 5vw, 2.5rem);
          font-weight: 700;
          text-align: center;
          color: #2C5F5F;
          margin-bottom: 3rem;
        }

        .grille-cartes {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .carte-choix {
          background: white;
          border-radius: 20px;
          padding: 2.5rem;
          box-shadow: 0 4px 20px rgba(44, 95, 95, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .carte-choix:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(27, 127, 127, 0.15);
        }

        .icone-carte {
          width: 64px;
          height: 64px;
          background: rgba(27, 127, 127, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #1B7F7F;
          margin-bottom: 1.5rem;
        }

        .titre-carte {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2C5F5F;
          margin: 0 0 1rem 0;
        }

        .description-carte {
          color: #7F9999;
          line-height: 1.6;
          margin-bottom: 2rem;
          font-size: 0.95rem;
        }

        .bouton-carte {
          display: block;
          width: 100%;
          background: #1B7F7F;
          color: white;
          text-align: center;
          padding: 1rem;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 600;
          transition: background 0.3s ease;
        }

        .bouton-carte:hover {
          background: #2C5F5F;
        }

        .lien-connexion {
          text-align: center;
          color: #2C5F5F;
          font-size: 0.95rem;
        }

        .lien-connexion a {
          color: #1B7F7F;
          font-weight: 600;
          text-decoration: none;
        }

        .lien-connexion a:hover {
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .grille-cartes {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}
