"use client";
import { motion } from "framer-motion";
import { MapPin, Clock, DollarSign, Briefcase, ExternalLink, BookmarkPlus, BookmarkCheck } from "lucide-react";
import type { Job, JobType } from "@/types";
import { formatDate, getInitials, getAvatarColor } from "@/lib/utils";
import { useState } from "react";

const JOB_TYPE_COLORS: Record<JobType, { bg: string; text: string }> = {
  FULLTIME: { bg: "rgba(0,212,200,0.15)", text: "#00D4C8" },
  INTERNSHIP: { bg: "rgba(245,166,35,0.15)", text: "#F5A623" },
  CONTRACT: { bg: "rgba(124,58,237,0.15)", text: "#a78bfa" },
  PARTTIME: { bg: "rgba(59,130,246,0.15)", text: "#60a5fa" },
};

interface JobCardProps {
  job: Job;
  index?: number;
}

export default function JobCard({ job, index = 0 }: JobCardProps) {
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);
  const color = JOB_TYPE_COLORS[job.type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="rounded-2xl p-5 glass-card-hover"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getAvatarColor(job.company)} flex items-center justify-center text-white font-bold text-sm`}
          >
            {getInitials(job.company)}
          </div>
          <div>
            <h3 className="font-bold text-sm leading-tight" style={{ fontFamily: "Inter, sans-serif" }}>
              {job.title}
            </h3>
            <p className="text-sm mt-0.5 font-medium" style={{ color: "#00D4C8" }}>
              {job.company}
            </p>
          </div>
        </div>
        <button
          onClick={() => setSaved(!saved)}
          className="p-2 rounded-lg transition-all hover:bg-white/5"
          style={{ color: saved ? "#F5A623" : "rgba(255,255,255,0.3)" }}
        >
          {saved ? <BookmarkCheck size={18} /> : <BookmarkPlus size={18} />}
        </button>
      </div>

      {/* Meta info */}
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-4">
        <div className="flex items-center gap-1.5">
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ background: color.bg, color: color.text }}
          >
            {job.type}
          </span>
        </div>
        {job.location && (
          <div className="flex items-center gap-1" style={{ color: "rgba(255,255,255,0.4)" }}>
            <MapPin size={12} />
            <span className="text-xs">{job.location}</span>
            {job.isRemote && <span className="text-xs" style={{ color: "#22C55E" }}>· Remote OK</span>}
          </div>
        )}
        {job.salary && (
          <div className="flex items-center gap-1" style={{ color: "rgba(255,255,255,0.4)" }}>
            <DollarSign size={12} />
            <span className="text-xs font-semibold" style={{ color: "#22C55E" }}>{job.salary}</span>
          </div>
        )}
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {job.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
        {job.skills.length > 4 && (
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)", padding: "3px 6px" }}>
            +{job.skills.length - 4} more
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2" style={{ color: "rgba(255,255,255,0.35)" }}>
          <div
            className={`w-5 h-5 rounded-full bg-gradient-to-br ${getAvatarColor(job.postedBy.user.profile.firstName)} flex items-center justify-center text-white`}
            style={{ fontSize: "8px", fontWeight: "bold" }}
          >
            {getInitials(`${job.postedBy.user.profile.firstName} ${job.postedBy.user.profile.lastName}`)}
          </div>
          <span className="text-xs">{job.postedBy.user.profile.firstName} · {formatDate(job.createdAt)}</span>
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>· {job.applicationCount} applicants</span>
        </div>

        <button
          onClick={() => setApplied(!applied)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
          style={
            applied
              ? { background: "rgba(34,197,94,0.15)", color: "#4ade80" }
              : { background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" }
          }
        >
          {applied ? "Applied ✓" : <>Apply <ExternalLink size={11} /></>}
        </button>
      </div>
    </motion.div>
  );
}
