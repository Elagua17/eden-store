import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata = {
  title: "EDÉN. — Estadísticas y Analíticas",
};

export default function AdminEstadisticasPage() {
  return <AdminShell initialTab="analytics" />;
}
