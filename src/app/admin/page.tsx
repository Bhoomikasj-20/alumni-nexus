"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Users, GraduationCap, Calendar, Briefcase, BookOpen,
  MessageSquare, BarChart3, Upload, HeadphonesIcon, Shield,
  Settings, Send, ArrowRight
} from "lucide-react";
import { useAppData } from "@/lib/useAppData";
import { formatNumber } from "@/lib/utils";

const ADMIN_CARDS = [
  { title: "User Management", desc: "Manage all users, roles, and access levels", icon: Users, color: "#00D4C8", bg: "rgba(0,212,200,0.1)", href: "/admin/alumni" },
  { title: "Alumni Verification", desc: "Review and approve pending alumni verifications", icon: GraduationCap, color: "#F5A623", bg: "rgba(245,166,35,0.1)", href: "/admin/alumni" },
  { title: "Event Management", desc: "Create, manage, and track all events", icon: Calendar, color: "#7C3AED", bg: "rgba(124,58,237,0.1)", href: "/admin/events" },
  { title: "Job Posts", desc: "Manage job postings and applications", icon: Briefcase, color: "#22C55E", bg: "rgba(34,197,94,0.1)", href: "/admin/jobs" },
  { title: "Newsletters", desc: "Compose, schedule, and track newsletters", icon: BookOpen, color: "#3B82F6", bg: "rgba(59,130,246,0.1)", href: "/admin/newsletters" },
  { title: "Chat Moderation", desc: "Manage chat rooms and moderation", icon: MessageSquare, color: "#EC4899", bg: "rgba(236,72,153,0.1)", href: "/admin/chat" },
  { title: "Analytics", desc: "Deep insights and engagement metrics", icon: BarChart3, color: "#06B6D4", bg: "rgba(6,182,212,0.1)", href: "/dashboard/analytics" },
  { title: "Bulk Import", desc: "Import alumni from Excel or CSV files", icon: Upload, color: "#84CC16", bg: "rgba(132,204,22,0.1)", href: "/admin/alumni" },
  { title: "Email Campaigns", desc: "Send targeted emails to alumni segments", icon: Send, color: "#F97316", bg: "rgba(249,115,22,0.1)", href: "/admin/email-campaigns" },
  { title: "Support Tickets", desc: "Manage and respond to support requests", icon: HeadphonesIcon, color: "#8B5CF6", bg: "rgba(139,92,246,0.1)", href: "/admin/tickets" },
  { title: "Audit Logs", desc: "Track all admin actions and changes", icon: Shield, color: "#EF4444", bg: "rgba(239,68,68,0.1)", href: "/admin/audit-logs" },
  { title: "Settings", desc: "Institution settings, SMTP, integrations", icon: Settings, color: "#6B7280", bg: "rgba(107,114,128,0.1)", href: "/admin/settings" },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const { data } = useAppData();
  const { kpi, alumni } = data;

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>Admin Dashboard</h1>
            <p className="mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>Institution: IIT Bombay · Super Admin Portal</p>
          </div>
          <div
            className="px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-semibold"
            style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)", color: "#a78bfa" }}
          >
            <Shield size={14} /> ADMIN
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Alumni", value: formatNumber(kpi.totalAlumni), color: "#00D4C8", sub: `${formatNumber(kpi.verifiedAlumni)} verified` },
          { label: "Active (30d)", value: formatNumber(kpi.activeUsers), color: "#22C55E", sub: "Platform users" },
          { label: "New This Month", value: `+${kpi.newRegistrations}`, color: "#F5A623", sub: "New registrations" },
          { label: "Pending Verification", value: alumni.filter((a) => a.verificationStatus !== "VERIFIED").length.toString(), color: "#EF4444", sub: "Needs review" },
        ].map(({ label, value, color, sub }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
          >
            <p className="text-2xl font-extrabold mb-1" style={{ fontFamily: "Syne, sans-serif", color }}>{value}</p>
            <p className="text-sm font-semibold">{label}</p>
            <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.35)" }}>{sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Admin Module Cards */}
      <div>
        <h2 className="text-xl font-bold mb-5" style={{ fontFamily: "Syne, sans-serif" }}>Administration Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {ADMIN_CARDS.map((card, i) => (
            <motion.button
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => router.push(card.href)}
              className="p-5 rounded-2xl text-left glass-card-hover w-full"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: card.bg }}
              >
                <card.icon size={18} style={{ color: card.color }} />
              </div>
              <h3 className="font-bold text-sm mb-1" style={{ fontFamily: "Inter, sans-serif" }}>{card.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>{card.desc}</p>
              <div className="flex items-center gap-1 mt-3" style={{ color: card.color }}>
                <span className="text-xs font-semibold">Open</span>
                <ArrowRight size={12} />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
