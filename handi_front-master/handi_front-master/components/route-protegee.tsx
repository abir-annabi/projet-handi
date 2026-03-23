"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

interface RouteProtegeeProps {
  children: React.ReactNode;
  rolesAutorises?: string[];
}

export function RouteProtegee({ children, rolesAutorises }: RouteProtegeeProps) {
  const { utilisateur, chargement, estConnecte } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!chargement) {
      if (!estConnecte) {
        router.push("/connexion");
        return;
      }

      if (rolesAutorises && utilisateur && !rolesAutorises.includes(utilisateur.role)) {
        // Rediriger vers une page d'erreur ou la page d'accueil
        router.push("/home");
        return;
      }
    }
  }, [chargement, estConnecte, utilisateur, router, rolesAutorises]);

  if (chargement) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Chargement...</p>
        </div>
      </div>
    );
  }

  if (!estConnecte) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p>Redirection vers la page de connexion...</p>
        </div>
      </div>
    );
  }

  if (rolesAutorises && utilisateur && !rolesAutorises.includes(utilisateur.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p>Accès non autorisé. Redirection...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}