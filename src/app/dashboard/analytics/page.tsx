"use client";
import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import {
  Users, TrendingUp, Calendar, Briefcase, GraduationCap,
  CheckCircle, Heart, MessageSquare, Download, Globe, BarChart3
} from "lucide-react";
import { useAppData } from "@/lib/useAppData";
import KPICard from "@/components/analytics/KPICard";
import { formatNumber } from "@/lib/utils";

const TOOLTIP_STYLE = {
  background: "rgba(15,22,41,0.97)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "12px",
  color: "#fff",
  fontSize: "12px",
};

const BATCH_DATA = [
  { batch: "2015", engagement: 45, alumni: 892 },
  { batch: "2016", engagement: 58, alumni: 934 },
  { batch: "2017", engagement: 62, alumni: 1021 },
  { batch: "2018", engagement: 71, alumni: 1143 },
  { batch: "2019", engagement: 84, alumni: 1287 },
  { batch: "2020", engagement: 78, alumni: 1345 },
  { batch: "2021", engagement: 91, alumni: 1520 },
  { batch: "2022", engagement: 88, alumni: 1678 },
];

export default function AnalyticsPage() {
  const { data } = useAppData();
  const { kpi, engagement, alumniGrowth, industryData } = data;
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>Analytics Dashboard</h1>
          <p className="mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
            Real-time insights into your alumni network · IIT Bombay
          </p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Download size={16} /> Export Report
        </button>
      </motion.div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        <KPICard title="Total Alumni" value={kpi.totalAlumni} change={12} icon={GraduationCap} iconColor="#00D4C8" iconBg="rgba(0,212,200,0.15)" index={0} />
        <KPICard title="Verified" value={kpi.verifiedAlumni} change={8} icon={CheckCircle} iconColor="#22C55E" iconBg="rgba(34,197,94,0.15)" index={1} />
        <KPICard title="Active (30d)" value={kpi.activeUsers} change={23} icon={TrendingUp} iconColor="#7C3AED" iconBg="rgba(124,58,237,0.15)" index={2} />
        <KPICard title="New This Month" value={kpi.newRegistrations} change={34} icon={Users} iconColor="#F5A623" iconBg="rgba(245,166,35,0.15)" index={3} />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Engagement */}
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="font-bold text-lg mb-1" style={{ fontFamily: "Syne, sans-serif" }}>Monthly Active Users</h3>
          <p className="text-xs mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>Platform engagement over 2024</p>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={engagement}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00D4C8" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#00D4C8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Area type="monotone" dataKey="value" stroke="#00D4C8" strokeWidth={2.5} fill="url(#g1)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Industry Breakdown */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-lg mb-1" style={{ fontFamily: "Syne, sans-serif" }}>Industry Breakdown</h3>
          <p className="text-xs mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>Alumni by sector</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={industryData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {industryData.map((e) => <Cell key={e.name} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v) => [`${v}%`]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {industryData.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  <span style={{ color: "rgba(255,255,255,0.6)" }}>{d.name}</span>
                </div>
                <span className="font-bold">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Alumni Growth */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-lg mb-1" style={{ fontFamily: "Syne, sans-serif" }}>Alumni Growth</h3>
          <p className="text-xs mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>Cumulative registrations by year</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={alumniGrowth}>
              <defs>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Area type="monotone" dataKey="value" stroke="#7C3AED" strokeWidth={2.5} fill="url(#g2)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Batch Cohort */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-lg mb-1" style={{ fontFamily: "Syne, sans-serif" }}>Batch Cohort Engagement</h3>
          <p className="text-xs mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>Engagement % by graduation year</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={BATCH_DATA}>
              <XAxis dataKey="batch" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v) => [`${v}%`, "Engagement"]} />
              <Bar dataKey="engagement" fill="#F5A623" radius={[6, 6, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Secondary KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        <KPICard title="Events This Month" value={47} change={15} icon={Calendar} iconColor="#3B82F6" iconBg="rgba(59,130,246,0.15)" index={8} />
        <KPICard title="Active Job Posts" value={128} change={22} icon={Briefcase} iconColor="#EC4899" iconBg="rgba(236,72,153,0.15)" index={9} />
        <KPICard title="Sessions Completed" value={kpi.mentoringSessions} change={31} icon={Users} iconColor="#22C55E" iconBg="rgba(34,197,94,0.15)" index={10} />
        <KPICard title="Funds Raised" value={0} prefix="₹" displayValue={formatNumber(kpi.fundraisingTotal)} change={42} icon={Heart} iconColor="#F97316" iconBg="rgba(249,115,22,0.15)" index={11} />
      </div>

      {/* Geography placeholder */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Globe size={20} style={{ color: "#00D4C8" }} />
          <h3 className="font-bold text-lg" style={{ fontFamily: "Syne, sans-serif" }}>Alumni Geography</h3>
        </div>
        <div
          className="rounded-2xl h-52 flex items-center justify-center relative overflow-hidden"
          style={{ background: "rgba(0,212,200,0.05)", border: "1px solid rgba(0,212,200,0.1)" }}
        >
          {/* Simulated world map with dots */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-full">
              {[
                { label: "India", count: 8200, left: "60%", top: "45%" },
                { label: "USA", count: 2100, left: "20%", top: "35%" },
                { label: "UK", count: 800, left: "45%", top: "28%" },
                { label: "Singapore", count: 450, left: "72%", top: "52%" },
                { label: "Canada", count: 320, left: "16%", top: "28%" },
                { label: "Australia", count: 280, left: "78%", top: "68%" },
              ].map((loc, index) => (
                <motion.div
                  key={loc.label}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 + (index % 3) * 0.6 }}
                  className="absolute flex flex-col items-center"
                  style={{ left: loc.left, top: loc.top, transform: "translate(-50%, -50%)" }}
                >
                  <div
                    className="rounded-full"
                    style={{
                      width: `${Math.sqrt(loc.count / 100)}rem`,
                      height: `${Math.sqrt(loc.count / 100)}rem`,
                      maxWidth: "2.5rem",
                      maxHeight: "2.5rem",
                      minWidth: "0.75rem",
                      minHeight: "0.75rem",
                      background: "rgba(0,212,200,0.6)",
                      boxShadow: "0 0 20px rgba(0,212,200,0.4)",
                    }}
                  />
                  <span className="text-xs mt-1 font-semibold whitespace-nowrap" style={{ color: "rgba(255,255,255,0.6)", fontSize: "9px" }}>
                    {loc.label} ({formatNumber(loc.count)})
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center" style={{ pointerEvents: "none" }}>
            <p className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.1)", letterSpacing: "0.2em" }}>
              WORLD MAP VISUALIZATION
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 mt-4">
          {[
            { label: "India", value: "8,200" },
            { label: "USA", value: "2,100" },
            { label: "UK", value: "800" },
            { label: "Singapore", value: "450" },
            { label: "Other", value: "1,297" },
          ].map((loc) => (
            <div key={loc.label} className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
              <div className="w-1.5 h-1.5 rounded-full bg-teal-400" />
              <span style={{ color: "rgba(255,255,255,0.6)" }}>{loc.label}</span>
              <span className="font-bold">{loc.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

