"use client";

import { DashboardStatistiques } from "@/components/dashboard-statistiques";

export default function StatistiquesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <DashboardStatistiques />
      </div>
    </div>
  );
}