"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore, useUIStore } from "@/store";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import NotificationPanel from "@/components/layout/NotificationPanel";
import CmdK from "@/components/layout/CmdK";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useAuthStore();
  const { sidebarCollapsed } = useUIStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) router.replace("/login");
    else if (user?.role !== "ADMIN" && user?.role !== "SUPER_ADMIN") router.replace("/dashboard");
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || (user?.role !== "ADMIN" && user?.role !== "SUPER_ADMIN")) return null;

  return (
    <div className="min-h-screen" style={{ background: "var(--color-bg-primary)" }}>
      <div className="noise-overlay" />
      <div className="mesh-bg" />
      <Navbar />
      <Sidebar />
      <NotificationPanel />
      <CmdK />
      <main
        className="relative z-10 transition-all duration-300"
        style={{ marginLeft: sidebarCollapsed ? "72px" : "260px", paddingTop: "64px", minHeight: "100vh" }}
      >
        <div className="p-6 md:p-8">{children}</div>
      </main>
    </div>
  );
}
