"use client";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, Users, GraduationCap, Calendar, Briefcase,
  MessageSquare, Heart, BarChart3, Shield, Settings, UserPlus,
  BookOpen, HeadphonesIcon, ChevronLeft, ChevronRight, Zap, FileUp,
} from "lucide-react";
import { useAuthStore, useUIStore } from "@/store";
import { getInitials, getAvatarColor, cn } from "@/lib/utils";

const NAV_ITEMS = {
  STUDENT: [
    { icon: LayoutDashboard, label: "Home Feed", href: "/dashboard" },
    { icon: GraduationCap, label: "Discover Alumni", href: "/dashboard/alumni" },
    { icon: Users, label: "Mentoring", href: "/dashboard/mentoring" },
    { icon: Calendar, label: "Events", href: "/dashboard/events" },
    { icon: Briefcase, label: "Jobs", href: "/dashboard/jobs" },
    { icon: FileUp, label: "Document Ranking", href: "/dashboard/candidate-ranking" },
    { icon: MessageSquare, label: "Chat", href: "/dashboard/chat" },
    { icon: Heart, label: "Fundraising", href: "/dashboard/fundraising" },
    { icon: BookOpen, label: "Forum", href: "/dashboard/forum" },
    { icon: HeadphonesIcon, label: "Support", href: "/dashboard/support" },
  ],
  ALUMNI: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: GraduationCap, label: "My Profile", href: "/dashboard/profile" },
    { icon: Users, label: "Mentoring", href: "/dashboard/mentoring" },
    { icon: Briefcase, label: "Post Jobs", href: "/dashboard/jobs" },
    { icon: FileUp, label: "Candidate Ranking", href: "/dashboard/candidate-ranking" },
    { icon: Calendar, label: "Events", href: "/dashboard/events" },
    { icon: MessageSquare, label: "Chat", href: "/dashboard/chat" },
    { icon: Users, label: "Network", href: "/dashboard/alumni" },
    { icon: Heart, label: "Fundraising", href: "/dashboard/fundraising" },
    { icon: BarChart3, label: "My Stats", href: "/dashboard/analytics" },
  ],
  ADMIN: [
    { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
    { icon: Users, label: "Users", href: "/admin/users" },
    { icon: GraduationCap, label: "Alumni", href: "/admin/alumni" },
    { icon: Calendar, label: "Events", href: "/admin/events" },
    { icon: Briefcase, label: "Jobs", href: "/admin/jobs" },
    { icon: FileUp, label: "Candidate Ranking", href: "/dashboard/candidate-ranking" },
    { icon: BookOpen, label: "Newsletters", href: "/admin/newsletters" },
    { icon: MessageSquare, label: "Chat Rooms", href: "/admin/chat" },
    { icon: BarChart3, label: "Analytics", href: "/admin/analytics" },
    { icon: UserPlus, label: "Import Alumni", href: "/admin/import" },
    { icon: HeadphonesIcon, label: "Tickets", href: "/admin/tickets" },
    { icon: Shield, label: "Audit Logs", href: "/admin/audit-logs" },
    { icon: Settings, label: "Settings", href: "/admin/settings" },
  ],
  FACULTY: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: GraduationCap, label: "My Profile", href: "/dashboard/profile" },
    { icon: Users, label: "Alumni Network", href: "/dashboard/alumni" },
    { icon: Calendar, label: "Events", href: "/dashboard/events" },
    { icon: FileUp, label: "Document Ranking", href: "/dashboard/candidate-ranking" },
    { icon: MessageSquare, label: "Chat", href: "/dashboard/chat" },
  ],
  RECRUITER: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: GraduationCap, label: "Talent Pool", href: "/dashboard/alumni" },
    { icon: Briefcase, label: "Job Posts", href: "/dashboard/jobs" },
    { icon: FileUp, label: "Candidate Ranking", href: "/dashboard/candidate-ranking" },
  ],
  SUPER_ADMIN: [
    { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
    { icon: Users, label: "Institutions", href: "/admin/users" },
    { icon: BarChart3, label: "Analytics", href: "/admin/analytics" },
    { icon: Settings, label: "Settings", href: "/admin/settings" },
  ],
};

export default function Sidebar() {
  const { user } = useAuthStore();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const pathname = usePathname();
  const router = useRouter();
  const role = user?.role || "STUDENT";
  const items = NAV_ITEMS[role] || NAV_ITEMS.STUDENT;

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 72 : 260 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-0 top-0 h-screen z-40 flex flex-col overflow-hidden"
      style={{
        background: "var(--color-bg-secondary)",
        borderRight: "1px solid rgba(255,255,255,0.06)",
        paddingTop: "64px",
      }}
    >
      {/* Collapse Toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full flex items-center justify-center z-50 transition-all hover:scale-110"
        style={{
          background: "var(--color-bg-secondary)",
          border: "1px solid rgba(255,255,255,0.1)",
          color: "rgba(255,255,255,0.5)",
        }}
      >
        {sidebarCollapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {/* Role Badge */}
        {!sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mx-2 mb-4 px-3 py-2 rounded-lg"
            style={{ background: "rgba(0,212,200,0.08)", border: "1px solid rgba(0,212,200,0.15)" }}
          >
            <p className="text-xs font-semibold" style={{ color: "#00D4C8", fontFamily: "Inter, sans-serif" }}>
              {user?.institution}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
              {role} Portal
            </p>
          </motion.div>
        )}

        {items.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              title={sidebarCollapsed ? item.label : undefined}
              className={cn(
                "sidebar-item w-full",
                isActive && "active",
                sidebarCollapsed && "justify-center"
              )}
            >
              <Icon size={18} className="flex-shrink-0" />
              <AnimatePresence>
                {!sidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    className="text-sm overflow-hidden whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </nav>

      {/* User profile mini card */}
      <div
        className="p-3 border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className={cn("flex items-center gap-3", sidebarCollapsed && "justify-center")}>
          <div
            className={`w-9 h-9 rounded-full bg-gradient-to-br ${getAvatarColor(user?.name || "A")} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
          >
            {getInitials(user?.name || "AN")}
          </div>
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="overflow-hidden"
              >
                <p className="text-sm font-semibold truncate" style={{ color: "rgba(255,255,255,0.9)", maxWidth: "140px" }}>
                  {user?.name}
                </p>
                <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.35)", maxWidth: "140px" }}>
                  {user?.email}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}
