"use client";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Clock, Upload, Download, Search, RefreshCw, Eye } from "lucide-react";
import { useAppData } from "@/lib/useAppData";
import { useState } from "react";
import { getInitials, getAvatarColor } from "@/lib/utils";

const STATUSES = ["ALL", "PENDING", "UNDER_REVIEW", "VERIFIED", "REJECTED"] as const;

export default function AdminAlumniPage() {
  const { data } = useAppData();
  const alumni = data.alumni;
  const [statusFilter, setStatusFilter] = useState<typeof STATUSES[number]>("ALL");
  const [search, setSearch] = useState("");
  const [importing, setImporting] = useState(false);

  const filtered = alumni.filter((a) => {
    const q = search.toLowerCase();
    const matchQ = !q || `${a.user.profile.firstName} ${a.user.profile.lastName}`.toLowerCase().includes(q) || a.user.email.toLowerCase().includes(q);
    const matchStatus = statusFilter === "ALL" || a.verificationStatus === statusFilter;
    return matchQ && matchStatus;
  });

  const STATUS_STYLE = {
    PENDING: { color: "#F59E0B", bg: "rgba(245,158,11,0.15)", icon: <Clock size={12} /> },
    UNDER_REVIEW: { color: "#3B82F6", bg: "rgba(59,130,246,0.15)", icon: <Eye size={12} /> },
    VERIFIED: { color: "#22C55E", bg: "rgba(34,197,94,0.15)", icon: <CheckCircle size={12} /> },
    REJECTED: { color: "#EF4444", bg: "rgba(239,68,68,0.15)", icon: <XCircle size={12} /> },
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>Alumni Management</h1>
          <p className="mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>Manage, verify, and import alumni profiles</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setImporting(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{ background: "rgba(245,166,35,0.15)", border: "1px solid rgba(245,166,35,0.3)", color: "#F5A623" }}
          >
            <Upload size={15} /> Import CSV
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)" }}
          >
            <Download size={15} /> Export
          </button>
        </div>
      </motion.div>

      {/* Bulk Import Banner */}
      {importing && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl"
          style={{ background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.2)" }}
        >
          <h3 className="font-bold mb-4 flex items-center gap-2" style={{ color: "#F5A623" }}>
            <Upload size={18} /> Bulk Import Alumni
          </h3>
          <div
            className="border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all hover:bg-white/5"
            style={{ borderColor: "rgba(245,166,35,0.3)" }}
          >
            <Upload size={32} className="mx-auto mb-3 opacity-40" style={{ color: "#F5A623" }} />
            <p className="font-semibold mb-1">Drop your Excel/CSV file here</p>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Supports: .xlsx, .csv — Max 10MB</p>
            <p className="text-xs mt-3" style={{ color: "rgba(255,255,255,0.3)" }}>
              Required columns: name, email, roll_number, graduation_year, branch, degree
            </p>
            <button className="mt-5 btn-primary text-sm px-6 py-2.5">Browse Files</button>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={() => setImporting(false)} className="btn-ghost text-sm">Cancel</button>
          </div>
        </motion.div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total", count: alumni.length, color: "rgba(255,255,255,0.6)" },
          { label: "Verified", count: alumni.filter((a) => a.verificationStatus === "VERIFIED").length, color: "#22C55E" },
          { label: "Pending", count: alumni.filter((a) => a.verificationStatus === "PENDING").length, color: "#F59E0B" },
          { label: "Rejected", count: alumni.filter((a) => a.verificationStatus === "REJECTED").length, color: "#EF4444" },
        ].map(({ label, count, color }) => (
          <div key={label} className="p-4 rounded-xl text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-2xl font-extrabold" style={{ color, fontFamily: "Syne, sans-serif" }}>{count}</p>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Filter + Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#00D4C8" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search alumni by name or email..."
            className="input-dark pl-11"
          />
        </div>
        <div className="flex gap-2">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className="px-3 py-2 rounded-xl text-xs font-semibold transition-all"
              style={statusFilter === s ? { background: "rgba(0,212,200,0.15)", color: "#00D4C8", border: "1px solid rgba(0,212,200,0.3)" } : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}
            >
              {s === "ALL" ? "All" : s.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="grid grid-cols-12 gap-4 px-5 py-3 text-xs font-bold uppercase tracking-widest" style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.3)", fontFamily: "Inter, sans-serif" }}>
          <div className="col-span-3">Alumni</div>
          <div className="col-span-2">Branch · Year</div>
          <div className="col-span-2">Current Role</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-3 text-right">Actions</div>
        </div>
        {filtered.map((alumni, i) => {
          const sStyle = STATUS_STYLE[alumni.verificationStatus];
          return (
            <motion.div
              key={alumni.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              className="grid grid-cols-12 gap-4 px-5 py-4 items-center border-t hover:bg-white/3 transition-all"
              style={{ borderColor: "rgba(255,255,255,0.05)" }}
            >
              <div className="col-span-3 flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${getAvatarColor(alumni.user.profile.firstName)} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                  {getInitials(`${alumni.user.profile.firstName} ${alumni.user.profile.lastName}`)}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">{alumni.user.profile.firstName} {alumni.user.profile.lastName}</p>
                  <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.35)" }}>{alumni.user.email}</p>
                </div>
              </div>
              <div className="col-span-2 text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                <p>{alumni.branch.split(" ")[0]}</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>Class of {alumni.graduationYear}</p>
              </div>
              <div className="col-span-2 text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                <p className="truncate">{alumni.currentRole || "—"}</p>
                <p className="text-xs truncate" style={{ color: "#00D4C8" }}>{alumni.currentCompany || "—"}</p>
              </div>
              <div className="col-span-2">
                <span
                  className="flex items-center gap-1.5 w-fit text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ background: sStyle.bg, color: sStyle.color }}
                >
                  {sStyle.icon}
                  {alumni.verificationStatus.replace("_", " ")}
                </span>
              </div>
              <div className="col-span-3 flex justify-end gap-2">
                {alumni.verificationStatus === "PENDING" && (
                  <>
                    <button className="px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: "rgba(34,197,94,0.15)", color: "#22C55E" }}>
                      Verify
                    </button>
                    <button className="px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: "rgba(239,68,68,0.1)", color: "#EF4444" }}>
                      Reject
                    </button>
                  </>
                )}
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.6)" }}>
                  View
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
