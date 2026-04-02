"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { UtilisateurConnecte } from '@/types/api';

export function useAuth() {
  const [utilisateur, setUtilisateur] = useState<UtilisateurConnecte | null>(null);
  const [chargement, setChargement] = useState(true);
  const [estConnecte, setEstConnecte] = useState(false);
  const router = useRouter();

  useEffect(() => {
    verifierAuthentification();
  }, []);

  const verifierAuthentification = () => {
    console.log('🔍 Vérification de l\'authentification...');
    try {
      const token = localStorage.getItem('token_auth');
      const utilisateurData = localStorage.getItem('utilisateur_connecte');

      console.log('📋 Données localStorage:', {
        hasToken: !!token,
        hasUserData: !!utilisateurData,
        tokenPreview: token ? token.substring(0, 20) + '...' : null
      });

      if (token && utilisateurData) {
        const utilisateurParse = JSON.parse(utilisateurData);
        console.log('✅ Utilisateur trouvé:', {
          nom: utilisateurParse.nom,
          role: utilisateurParse.role,
          email: utilisateurParse.email
        });
        setUtilisateur(utilisateurParse);
        setEstConnecte(true);
      } else {
        console.log('❌ Pas d\'authentification trouvée');
        setUtilisateur(null);
        setEstConnecte(false);
        // Ne pas rediriger automatiquement ici pour éviter les boucles
      }
    } catch (error) {
      console.error('❌ Erreur lors de la vérification de l\'authentification:', error);
      setUtilisateur(null);
      setEstConnecte(false);
      // Nettoyer le localStorage en cas d'erreur
      localStorage.removeItem('token_auth');
      localStorage.removeItem('utilisateur_connecte');
    } finally {
      setChargement(false);
      console.log('🏁 Vérification terminée');
    }
  };

  const connexion = (token: string, utilisateurData: UtilisateurConnecte) => {
    console.log('🔐 Hook useAuth - Connexion appelée:', { 
      token: token.substring(0, 20) + '...', 
      utilisateur: utilisateurData.nom,
      role: utilisateurData.role 
    });
    
    try {
      localStorage.setItem('token_auth', token);
      localStorage.setItem('utilisateur_connecte', JSON.stringify(utilisateurData));
      
      // Mettre à jour l'état immédiatement
      setUtilisateur(utilisateurData);
      setEstConnecte(true);
      
      console.log('✅ État d\'authentification mis à jour:', {
        utilisateurNom: utilisateurData.nom,
        estConnecte: true,
        localStorage: {
          token: !!localStorage.getItem('token_auth'),
          utilisateur: !!localStorage.getItem('utilisateur_connecte')
        }
      });
      
      // Forcer une re-vérification pour s'assurer que tout est cohérent
      setTimeout(() => {
        verifierAuthentification();
      }, 50);
      
    } catch (error) {
      console.error('❌ Erreur lors de la sauvegarde de l\'authentification:', error);
    }
  };

  const deconnexion = () => {
    localStorage.removeItem('token_auth');
    localStorage.removeItem('utilisateur_connecte');
    setUtilisateur(null);
    setEstConnecte(false);
    router.push('/connexion');
  };

  const estAdmin = () => utilisateur?.role === 'admin';
  const estCandidat = () => utilisateur?.role === 'candidat';
  const estEntreprise = () => utilisateur?.role === 'entreprise';

  return {
    utilisateur,
    chargement,
    estConnecte,
    connexion,
    deconnexion,
    verifierAuthentification,
    estAdmin,
    estCandidat,
    estEntreprise
  };
}