"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Loader2,
  Lock,
  LogOut,
  Package,
  ShieldCheck,
} from "lucide-react";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import { BRAND_NAME } from "@/lib/constants";
import { AnalyticsDashboard } from "@/components/admin/AnalyticsDashboard";
import { ProductsManager } from "@/components/admin/ProductsManager";

export function AdminShell({
  initialTab = "analytics",
}: {
  initialTab?: "analytics" | "products";
}) {
  const supabaseEnabled = isSupabaseConfigured();

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"analytics" | "products">(
    initialTab
  );

  // Login form state
  const [email, setEmail] = useState(supabaseEnabled ? "" : "admin@eden.com");
  const [password, setPassword] = useState(supabaseEnabled ? "" : "eden2027");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const check = async () => {
      if (supabaseEnabled) {
        const supabase = createSupabaseBrowserClient();
        if (supabase) {
          const {
            data: { user },
          } = await supabase.auth.getUser();
          if (user && user.app_metadata?.role === "admin") {
            setAuthenticated(true);
            setUserEmail(user.email || null);
          }
        }
      } else {
        const demoLogged = sessionStorage.getItem("eden_demo_admin") === "1";
        if (demoLogged) {
          setAuthenticated(true);
          setUserEmail("admin@eden.com (Demo)");
        }
      }
      setCheckingAuth(false);
    };
    check();
  }, [supabaseEnabled]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);

    try {
      if (supabaseEnabled) {
        const supabase = createSupabaseBrowserClient();
        if (!supabase) throw new Error("Cliente Supabase no disponible");

        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw new Error(error.message);

        if (data.user?.app_metadata?.role !== "admin") {
          await supabase.auth.signOut();
          throw new Error(
            "Tu usuario no posee rol administrador en app_metadata."
          );
        }

        setAuthenticated(true);
        setUserEmail(data.user.email || email);
      } else {
        if (email === "admin@eden.com" && password === "eden2027") {
          sessionStorage.setItem("eden_demo_admin", "1");
          setAuthenticated(true);
          setUserEmail("admin@eden.com (Demo)");
        } else {
          throw new Error("Credenciales demo: admin@eden.com / eden2027");
        }
      }
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : "Error de autenticación"
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    if (supabaseEnabled) {
      const supabase = createSupabaseBrowserClient();
      await supabase?.auth.signOut();
    } else {
      sessionStorage.removeItem("eden_demo_admin");
    }
    setAuthenticated(false);
    setUserEmail(null);
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F3EE]">
        <Loader2 className="h-6 w-6 animate-spin text-[#111111]" strokeWidth={1.5} />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F3EE] px-5 py-12">
        <div className="w-full max-w-md border border-[#EAE8E3] bg-white p-8 sm:p-10">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="font-display text-2xl font-black uppercase tracking-[-0.04em] text-[#111111]"
            >
              {BRAND_NAME}
            </Link>
            <Lock className="h-4 w-4 text-[#4A4A4A]" strokeWidth={1.5} />
          </div>

          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A4A4A]">
            Acceso Restringido
          </p>
          <h1 className="mt-1 font-display text-xl font-bold uppercase tracking-[0.02em] text-[#111111]">
            Panel de Administrador
          </h1>

          {!supabaseEnabled && (
            <div className="mt-4 border border-[#C99A49]/40 bg-[#C99A49]/10 p-3.5 text-[11px] leading-relaxed text-[#4A4A4A]">
              <strong className="text-[#111111]">Modo Demo Local:</strong>{" "}
              Configurá{" "}
              <code className="bg-white px-1 py-0.5 text-[10px]">
                .env.local
              </code>{" "}
              para conectar Supabase Auth. Credenciales de prueba precargadas (
              <strong>admin@eden.com</strong> / <strong>eden2027</strong>).
            </div>
          )}

          {authError && (
            <div className="mt-4 border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#D6D4CE] px-3.5 py-2.5 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4A4A] mb-1.5">
                Contraseña
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[#D6D4CE] px-3.5 py-2.5 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="flex w-full items-center justify-center gap-2 bg-[#111111] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white hover:bg-[#223D30] transition-colors disabled:opacity-60"
            >
              {authLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              Ingresar al Panel
            </button>
          </form>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#4A4A4A] hover:text-[#111111]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            Volver a la tienda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#EAE8E3] bg-white">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="font-display text-xl font-black uppercase tracking-[-0.04em] text-[#111111]"
            >
              {BRAND_NAME}
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1.5 bg-[#223D30] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-white">
              <ShieldCheck className="h-3 w-3" strokeWidth={1.6} />
              Admin
            </span>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-2">
            <Link
              href="/admin/estadisticas"
              onClick={() => setActiveTab("analytics")}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                activeTab === "analytics"
                  ? "bg-[#111111] text-white"
                  : "text-[#4A4A4A] hover:text-[#111111]"
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Estadísticas</span>
            </Link>
            <Link
              href="/admin"
              onClick={() => setActiveTab("products")}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                activeTab === "products"
                  ? "bg-[#111111] text-white"
                  : "text-[#4A4A4A] hover:text-[#111111]"
              }`}
            >
              <Package className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Prendas</span>
            </Link>
          </nav>

          {/* Right User + Logout */}
          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-[11px] text-[#4A4A4A]">
              {userEmail}
            </span>
            <Link
              href="/"
              className="text-[11px] uppercase tracking-[0.16em] text-[#4A4A4A] hover:text-[#111111]"
            >
              Tienda
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#4A4A4A] hover:text-[#111111]"
              title="Cerrar sesión"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-10">
        {activeTab === "analytics" ? (
          <AnalyticsDashboard />
        ) : (
          <ProductsManager />
        )}
      </div>
    </div>
  );
}
