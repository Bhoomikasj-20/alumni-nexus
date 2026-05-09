"use client";
import { motion } from "framer-motion";
import { Bell, Search, Menu, X, ChevronDown, LogOut, Settings, User, Zap } from "lucide-react";
import { useAuthStore, useUIStore } from "@/store";
import { getInitials, getAvatarColor } from "@/lib/utils";
import { useAppData } from "@/lib/useAppData";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const { toggleSidebar, toggleNotificationPanel, toggleCmdK } = useUIStore();
  const { data } = useAppData();
  const [profileOpen, setProfileOpen] = useState(false);
  const router = useRouter();
  const unreadCount = data.notifications.filter((n) => !n.isRead).length;

  return (
    <nav
      className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-6 py-3"
      style={{
        background: "rgba(10, 15, 30, 0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        height: "64px",
      }}
    >
      {/* Left: Logo + Toggle */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-white/5 text-white/60 hover:text-white transition-all"
        >
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.push("/dashboard")}>
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #00D4C8, #0084ff)" }}
          >
            <Zap size={16} className="text-[#0A0F1E]" fill="currentColor" />
          </div>
          <span
            className="font-bold text-lg hidden sm:block"
            style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-0.5px" }}
          >
            Alumni<span className="text-gradient-teal">Nexus</span>
          </span>
        </div>
      </div>

      {/* Center: Search */}
      <button
        onClick={toggleCmdK}
        className="hidden md:flex items-center gap-3 px-4 py-2 rounded-xl text-sm transition-all"
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "rgba(255,255,255,0.4)",
          minWidth: "280px",
        }}
      >
        <Search size={14} />
        <span>Search alumni, events, jobs...</span>
        <span
          className="ml-auto text-xs px-2 py-0.5 rounded"
          style={{ background: "rgba(255,255,255,0.08)", fontFamily: "JetBrains Mono, monospace" }}
        >
          ⌘K
        </span>
      </button>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <button
          onClick={toggleNotificationPanel}
          className="relative p-2 rounded-lg hover:bg-white/5 text-white/60 hover:text-white transition-all"
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span
              className="absolute -top-1 -right-1 text-xs font-bold rounded-full flex items-center justify-center"
              style={{
                width: "18px",
                height: "18px",
                background: "linear-gradient(135deg, #00D4C8, #0084ff)",
                color: "#0A0F1E",
                fontSize: "10px",
              }}
            >
              {unreadCount}
            </span>
          )}
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-white/5 transition-all"
          >
            <div
              className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarColor(user?.name || "A")} flex items-center justify-center text-white text-sm font-bold`}
            >
              {getInitials(user?.name || "AN")}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium leading-none" style={{ color: "rgba(255,255,255,0.9)" }}>
                {user?.name}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                {user?.role}
              </p>
            </div>
            <ChevronDown size={14} className="text-white/40 hidden sm:block" />
          </button>

          {profileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="absolute right-0 top-full mt-2 w-48 rounded-xl overflow-hidden z-50"
              style={{
                background: "rgba(15,22,41,0.95)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              }}
            >
              <div className="p-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                <p className="text-sm font-semibold">{user?.name}</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{user?.email}</p>
              </div>
              {[
                { icon: User, label: "Profile", action: () => { router.push("/dashboard/profile"); setProfileOpen(false); } },
                { icon: Settings, label: "Settings", action: () => { router.push("/dashboard/settings"); setProfileOpen(false); } },
              ].map(({ icon: Icon, label, action }) => (
                <button
                  key={label}
                  onClick={action}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-white/5 transition-all text-left"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                >
                  <Icon size={14} />
                  {label}
                </button>
              ))}
              <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                <button
                  onClick={() => { logout(); router.push("/"); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-red-500/10 transition-all"
                  style={{ color: "#EF4444" }}
                >
                  <LogOut size={14} />
                  Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </nav>
  );
}
