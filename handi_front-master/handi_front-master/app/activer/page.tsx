import Link from "next/link";
import { BlocActivation } from "@/components/bloc-activation";

export default async function ActiverPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const parametres = await searchParams;
  const token = parametres.token ?? null;

  return (
    <main className="page-centree section-page">
      <header className="entete-page">
        <div>
          <p className="badge">Activation</p>
          <h1 style={{ margin: 0 }}>Activation de votre compte</h1>
          <p className="texte-secondaire">
            Cette page appelle l&apos;endpoint backend avec le token present dans l&apos;URL puis confirme l&apos;activation.
          </p>
        </div>
        <Link className="bouton-secondaire" href="/connexion">
          Aller a la connexion
        </Link>
      </header>
      <div className="carte bloc-principal">
        <BlocActivation token={token} />
      </div>
    </main>
  );
}
