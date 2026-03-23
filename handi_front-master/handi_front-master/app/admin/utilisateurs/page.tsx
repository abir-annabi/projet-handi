"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Navbar } from "@/components/navbar";
import { RouteProtegee } from "@/components/route-protegee";
import { GestionUtilisateurs } from "@/components/gestion-utilisateurs";

export default function UtilisateursAdminPage() {
  const { utilisateur } = useAuth();

  return (
    <RouteProtegee rolesAutorises={["admin"]}>
      <div className="min-h-screen bg-gray-50">
        {utilisateur && <Navbar utilisateur={utilisateur} />}
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Gestion des Utilisateurs</h1>
                  <p className="text-gray-600 mt-2">
                    Gérez tous les utilisateurs de la plateforme
                  </p>
                </div>
                <div className="text-right">
                  <div className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-red-100 text-red-800">
                    ADMIN ONLY
                  </div>
                </div>
              </div>
            </div>

            {/* Composant de gestion */}
            <GestionUtilisateurs />
          </div>
        </main>
      </div>
    </RouteProtegee>
  );
}