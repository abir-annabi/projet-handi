import Link from "next/link";
import { FormulaireInscriptionCandidat } from "@/components/formulaire-inscription-candidat";

export default function InscriptionCandidatPage() {
  return (
    <main className="page-centree section-page">
      <header className="entete-page">
        <div>
          <p className="badge">Job Seeker Registration</p>
          <h1 style={{ margin: 0 }}>Job Seeker Sign Up</h1>
          <p className="texte-secondaire">
            Your request will be registered with pending status. You will not be able to log in until admin validation and email activation.
          </p>
        </div>
        <Link className="bouton-secondaire" href="/inscription">
          Back to choice
        </Link>
      </header>
      <FormulaireInscriptionCandidat />
    </main>
  );
}
