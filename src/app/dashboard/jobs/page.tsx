"use client";
import { motion } from "framer-motion";
import { Plus, Search } from "lucide-react";
import { useAppData } from "@/lib/useAppData";
import JobCard from "@/components/jobs/JobCard";
import { useState } from "react";
import type { JobType } from "@/types";

const JOB_TYPES: JobType[] = ["FULLTIME", "INTERNSHIP", "CONTRACT", "PARTTIME"];

export default function JobsPage() {
  const { data } = useAppData();
  const jobs = data.jobs;
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<JobType | "ALL">("ALL");
  const [remoteOnly, setRemoteOnly] = useState(false);

  const filtered = jobs.filter((j) => {
    const q = search.toLowerCase();
    const matchQ = !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.skills.some((s) => s.toLowerCase().includes(q));
    const matchType = typeFilter === "ALL" || j.type === typeFilter;
    const matchRemote = !remoteOnly || j.isRemote;
    return matchQ && matchType && matchRemote;
  });

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>Job Board</h1>
          <p className="mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
            Exclusive opportunities posted by your alumni network
          </p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Post a Job
        </button>
      </motion.div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#00D4C8" }} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title, company, skill..."
          className="input-dark pl-11"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(["ALL", ...JOB_TYPES] as const).map((type) => (
          <button
            key={type}
            onClick={() => setTypeFilter(type)}
            className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
            style={typeFilter === type ? { background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" } : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}
          >
            {type === "ALL" ? "All Types" : type}
          </button>
        ))}
        <button
          onClick={() => setRemoteOnly(!remoteOnly)}
          className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
          style={remoteOnly ? { background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)", color: "#22C55E" } : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}
        >
          Remote Only 🌍
        </button>
      </div>

      <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
        <span className="font-semibold text-white">{filtered.length}</span> jobs available
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((job, i) => (
          <JobCard key={job.id} job={job} index={i} />
        ))}
      </div>
    </div>
  );
}
