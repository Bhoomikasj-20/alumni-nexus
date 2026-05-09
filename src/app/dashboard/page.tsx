"use client";
import { motion } from "framer-motion";
import {
  Users, Calendar, Briefcase, TrendingUp, GraduationCap,
  Heart, MessageSquare, CheckCircle, ArrowRight, Clock
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import { useAuthStore } from "@/store";
import { useAppData } from "@/lib/useAppData";
import KPICard from "@/components/analytics/KPICard";
import AlumniCard from "@/components/alumni/AlumniCard";
import EventCard from "@/components/events/EventCard";
import { formatNumber } from "@/lib/utils";

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { data } = useAppData();
  const { alumni, events, sessions, kpi, engagement, industryData } = data;
  const isAdmin = user?.role === "ADMIN";
  const isAlumni = user?.role === "ALUMNI";

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>
            Good morning, {user?.name?.split(" ")[0]} 👋
          </h1>
          <p className="mt-1" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "DM Sans, sans-serif" }}>
            {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })} · {user?.institution}
          </p>
        </div>
        {isAdmin && (
          <button className="btn-primary flex items-center gap-2 self-start sm:self-auto">
            Export Report <ArrowRight size={16} />
          </button>
        )}
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        <KPICard
          title="Total Alumni"
          value={kpi.totalAlumni}
          change={12}
          icon={GraduationCap}
          iconColor="#00D4C8"
          iconBg="rgba(0,212,200,0.15)"
          index={0}
        />
        <KPICard
          title="Verified Alumni"
          value={kpi.verifiedAlumni}
          change={8}
          icon={CheckCircle}
          iconColor="#22C55E"
          iconBg="rgba(34,197,94,0.15)"
          index={1}
        />
        <KPICard
          title="Active Users (7d)"
          value={kpi.activeUsers}
          change={23}
          icon={TrendingUp}
          iconColor="#7C3AED"
          iconBg="rgba(124,58,237,0.15)"
          index={2}
        />
        <KPICard
          title="Mentoring Sessions"
          value={kpi.mentoringSessions}
          change={18}
          icon={Users}
          iconColor="#F5A623"
          iconBg="rgba(245,166,35,0.15)"
          index={3}
        />
      </div>

      {/* Second Row KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        <KPICard
          title="Events This Month"
          value={kpi.totalEvents}
          change={5}
          icon={Calendar}
          iconColor="#3B82F6"
          iconBg="rgba(59,130,246,0.15)"
          index={4}
        />
        <KPICard
          title="Active Jobs"
          value={kpi.activeJobs}
          change={15}
          icon={Briefcase}
          iconColor="#EC4899"
          iconBg="rgba(236,72,153,0.15)"
          index={5}
        />
        <KPICard
          title="Chat Messages"
          value={48291}
          change={31}
          icon={MessageSquare}
          iconColor="#06B6D4"
          iconBg="rgba(6,182,212,0.15)"
          index={6}
        />
        <KPICard
          title="Funds Raised"
          value={kpi.fundraisingTotal}
          prefix="₹"
          displayValue={`${formatNumber(kpi.fundraisingTotal)}`}
          change={42}
          icon={Heart}
          iconColor="#F97316"
          iconBg="rgba(249,115,22,0.15)"
          index={7}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Engagement Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-lg" style={{ fontFamily: "Syne, sans-serif" }}>
                Platform Engagement
              </h3>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                Monthly active users — 2024
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(34,197,94,0.15)" }}>
              <TrendingUp size={12} className="text-green-400" />
              <span className="text-xs font-semibold text-green-400">+142% YoY</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={engagement}>
              <defs>
                <linearGradient id="engagementGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00D4C8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00D4C8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="date"
                tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "rgba(15,22,41,0.95)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                  color: "#fff",
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#00D4C8"
                strokeWidth={2}
                fill="url(#engagementGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Industry Pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h3 className="font-bold text-lg mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
            Alumni by Industry
          </h3>
          <p className="text-sm mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>Distribution</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={industryData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {industryData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "rgba(15,22,41,0.95)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "10px",
                  color: "#fff",
                  fontSize: "12px",
                }}
                formatter={(v) => [`${v}%`]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {industryData.slice(0, 4).map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  <span style={{ color: "rgba(255,255,255,0.6)" }}>{d.name}</span>
                </div>
                <span className="font-semibold">{d.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity & Pending Mentoring */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Featured Alumni */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-xl" style={{ fontFamily: "Syne, sans-serif" }}>
              {isAlumni ? "Alumni You May Know" : "Featured Mentors"}
            </h2>
            <button className="text-sm font-medium flex items-center gap-1" style={{ color: "#00D4C8" }}>
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {alumni.slice(0, 2).map((a, i) => (
              <AlumniCard key={a.id} alumni={a} index={i} />
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-xl" style={{ fontFamily: "Syne, sans-serif" }}>
              Upcoming Events
            </h2>
            <button className="text-sm font-medium flex items-center gap-1" style={{ color: "#00D4C8" }}>
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {events.slice(0, 2).map((e, i) => (
              <EventCard key={e.id} event={e} index={i} />
            ))}
          </div>
        </div>
      </div>

      {/* Pending Mentoring Sessions */}
      {(isAlumni || user?.role === "STUDENT") && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-xl" style={{ fontFamily: "Syne, sans-serif" }}>
              Mentoring Sessions
            </h2>
            <button className="text-sm font-medium flex items-center gap-1" style={{ color: "#00D4C8" }}>
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {sessions.map((session, i) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center justify-between p-4 rounded-xl"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                    style={{ background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" }}
                  >
                    {session.mentor.user.profile.firstName[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{session.topic}</p>
                    <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                      Mentor: {session.mentor.user.profile.firstName} {session.mentor.user.profile.lastName} · {session.type}
                    </p>
                    {session.scheduledAt && (
                      <p className="text-xs flex items-center gap-1 mt-0.5" style={{ color: "#00D4C8" }}>
                        <Clock size={10} /> {new Date(session.scheduledAt).toLocaleDateString("en-IN", { month: "short", day: "numeric" })} at {new Date(session.scheduledAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      session.status === "ACCEPTED"
                        ? "badge-success"
                        : session.status === "PENDING"
                        ? "badge-warning"
                        : "badge-gold"
                    }`}
                  >
                    {session.status}
                  </span>
                  {session.status === "ACCEPTED" && session.meetingLink && (
                    <button
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg"
                      style={{ background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" }}
                    >
                      Join Call
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

