"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, SlidersHorizontal, Grid, List, MapPin, X } from "lucide-react";
import AlumniCard from "@/components/alumni/AlumniCard";
import { useAppData } from "@/lib/useAppData";

const BRANCHES = ["All", "Computer Science", "Electrical Engineering", "Information Technology", "Mechanical Engineering", "Civil Engineering"];
const INDUSTRIES = ["All", "Technology", "Finance", "Healthcare", "Manufacturing", "Consulting", "Fintech", "AI Research"];
const YEARS = ["All", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022"];

export default function AlumniPage() {
  const { data } = useAppData();
  const alumni = data.alumni;
  const [query, setQuery] = useState("");
  const [branch, setBranch] = useState("All");
  const [industry, setIndustry] = useState("All");
  const [year, setYear] = useState("All");
  const [mentorOnly, setMentorOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = alumni.filter((a) => {
    const q = query.toLowerCase();
    const matchesQ =
      !q ||
      `${a.user.profile.firstName} ${a.user.profile.lastName}`.toLowerCase().includes(q) ||
      a.currentCompany?.toLowerCase().includes(q) ||
      a.branch.toLowerCase().includes(q) ||
      a.user.profile.skills.some((s) => s.toLowerCase().includes(q));
    const matchesBranch = branch === "All" || a.branch === branch;
    const matchesIndustry = industry === "All" || a.industry === industry;
    const matchesYear = year === "All" || a.graduationYear.toString() === year;
    const matchesMentor = !mentorOnly || a.isOpenToMentor;
    const matchesVerified = !verifiedOnly || a.verificationStatus === "VERIFIED";
    return matchesQ && matchesBranch && matchesIndustry && matchesYear && matchesMentor && matchesVerified;
  });

  const activeFilters = [
    branch !== "All" && branch,
    industry !== "All" && industry,
    year !== "All" && `Class of ${year}`,
    mentorOnly && "Open to Mentor",
    verifiedOnly && "Verified Only",
  ].filter(Boolean) as string[];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>
          Discover Alumni
        </h1>
        <p className="mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
          Connect with {alumni.length.toLocaleString()} verified alumni from your institution
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#00D4C8" }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, company, skill, branch..."
            className="input-dark pl-11"
          />
        </div>
        <div className="flex gap-2">
          <button
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)" }}
          >
            <SlidersHorizontal size={15} />
            Filters
          </button>
          <div className="flex rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <button
              onClick={() => setViewMode("grid")}
              className="p-2.5 transition-all"
              style={{ background: viewMode === "grid" ? "rgba(0,212,200,0.15)" : "transparent", color: viewMode === "grid" ? "#00D4C8" : "rgba(255,255,255,0.3)" }}
            >
              <Grid size={16} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className="p-2.5 transition-all"
              style={{ background: viewMode === "list" ? "rgba(0,212,200,0.15)" : "transparent", color: viewMode === "list" ? "#00D4C8" : "rgba(255,255,255,0.3)" }}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Filter Row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex flex-wrap gap-2"
      >
        {/* Branch */}
        <select
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          className="text-sm px-3 py-2 rounded-xl outline-none cursor-pointer"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}
        >
          {BRANCHES.map((b) => <option key={b} value={b}>{b === "All" ? "All Branches" : b}</option>)}
        </select>

        {/* Industry */}
        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="text-sm px-3 py-2 rounded-xl outline-none cursor-pointer"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}
        >
          {INDUSTRIES.map((ind) => <option key={ind} value={ind}>{ind === "All" ? "All Industries" : ind}</option>)}
        </select>

        {/* Graduation Year */}
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="text-sm px-3 py-2 rounded-xl outline-none cursor-pointer"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}
        >
          {YEARS.map((y) => <option key={y} value={y}>{y === "All" ? "All Years" : `Class of ${y}`}</option>)}
        </select>

        {/* Toggle: Mentor */}
        <button
          onClick={() => setMentorOnly(!mentorOnly)}
          className="flex items-center gap-2 text-sm px-3 py-2 rounded-xl font-medium transition-all"
          style={
            mentorOnly
              ? { background: "rgba(0,212,200,0.15)", border: "1px solid rgba(0,212,200,0.3)", color: "#00D4C8" }
              : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }
          }
        >
          Open to Mentor
        </button>

        {/* Toggle: Verified */}
        <button
          onClick={() => setVerifiedOnly(!verifiedOnly)}
          className="flex items-center gap-2 text-sm px-3 py-2 rounded-xl font-medium transition-all"
          style={
            verifiedOnly
              ? { background: "rgba(245,166,35,0.15)", border: "1px solid rgba(245,166,35,0.3)", color: "#F5A623" }
              : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }
          }
        >
          Verified Only
        </button>
      </motion.div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>Active filters:</span>
          {activeFilters.map((f) => (
            <span
              key={f}
              className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full"
              style={{ background: "rgba(0,212,200,0.1)", color: "#00D4C8", border: "1px solid rgba(0,212,200,0.2)" }}
            >
              {f}
              <X size={10} className="cursor-pointer" />
            </span>
          ))}
        </div>
      )}

      {/* Results Count */}
      <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
        Showing <span className="font-semibold text-white">{filtered.length}</span> alumni
        {query && <> for &quot;<span className="text-teal-400">{query}</span>&quot;</>}
      </p>

      {/* Grid / List */}
      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="font-bold text-xl mb-2">No alumni found</h3>
          <p style={{ color: "rgba(255,255,255,0.4)" }}>Try adjusting your filters or search query</p>
        </motion.div>
      ) : (
        <div className={`grid gap-5 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"}`}>
          {filtered.map((alumni, i) => (
            <AlumniCard key={alumni.id} alumni={alumni} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
