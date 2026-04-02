"use client";

import { RouteProtegee } from "@/components/route-protegee";
import { MesCandidatures } from "@/components/mes-candidatures";

export default function CandidaturesCandidatPage() {
  return (
    <RouteProtegee rolesAutorises={["candidat"]}>
      <div className="min-h-screen bg-gray-50">
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <MesCandidatures />
          </div>
        </main>
      </div>
    </RouteProtegee>
  );
}