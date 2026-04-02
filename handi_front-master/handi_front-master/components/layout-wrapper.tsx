"use client";

import { useAuth } from '@/hooks/useAuth';
import { usePathname } from 'next/navigation';
import { Navbar } from './navbar';

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  const { utilisateur, chargement, estConnecte } = useAuth();
  const pathname = usePathname();

  // Pages où la navbar ne doit pas apparaître
  const pagesPubliques = ['/connexion', '/inscription', '/activer', '/'];

  const afficherNavbar = estConnecte && utilisateur && !pagesPubliques.includes(pathname);

  if (chargement) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <>
      {afficherNavbar && <Navbar utilisateur={utilisateur} />}
      <main className={afficherNavbar ? "pt-0" : ""}>
        {children}
      </main>
    </>
  );
}