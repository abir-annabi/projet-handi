import Link from "next/link";
import { FormulaireInscriptionEntreprise } from "@/components/formulaire-inscription-entreprise";

export default function InscriptionEntreprisePage() {
  return (
    <main className="page-centree section-page">
      <header className="entete-page">
        <div>
          <p className="badge">Company Registration</p>
          <h1 style={{ margin: 0 }}>Company Sign Up</h1>
          <p className="texte-secondaire">
            Your request will be registered with pending status. You will not be able to log in until admin validation and email activation.
          </p>
        </div>
        <Link className="bouton-secondaire" href="/inscription">
          Back to choice
        </Link>
      </header>
      <FormulaireInscriptionEntreprise />
    </main>
  );
}
