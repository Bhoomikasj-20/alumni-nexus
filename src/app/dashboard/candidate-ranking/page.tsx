"use client";

import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Award, FileUp, Loader2, Search, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import { useAppData } from "@/lib/useAppData";
import type { StudentCandidate } from "@/types";

export default function CandidateRankingPage() {
  const { data, refresh } = useAppData();
  const [candidateName, setCandidateName] = useState("");
  const [query, setQuery] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const students = useMemo(() => {
    const q = query.toLowerCase();
    return data.students
      .filter((student) => !q || student.name.toLowerCase().includes(q) || student.branch.toLowerCase().includes(q) || student.skills.some((skill) => skill.toLowerCase().includes(q)))
      .sort((a, b) => a.rank - b.rank);
  }, [data.students, query]);

  const topThree = students.slice(0, 3);

  async function uploadDocument(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) {
      setMessage("Choose a student document first.");
      return;
    }

    setUploading(true);
    setMessage("");
    const formData = new FormData();
    formData.append("document", file);
    formData.append("candidateName", candidateName);

    try {
      const response = await fetch("/api/candidate-rankings", { method: "POST", body: formData });
      if (!response.ok) throw new Error("Upload failed");
      await refresh();
      setCandidateName("");
      setFile(null);
      setMessage("Document scored and ranking updated.");
    } catch {
      setMessage("Could not score this document. Try a text, CSV, or resume-style file.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>Document Scoring & Ranking</h1>
          <p className="mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
            Upload student documents, generate readiness scores, and move strongest candidates to the top.
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold" style={{ background: "rgba(34,197,94,0.12)", color: "#22C55E", border: "1px solid rgba(34,197,94,0.25)" }}>
          <ShieldCheck size={16} /> {data.students.length} database candidates
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-[420px_1fr] gap-6">
        <motion.form
          onSubmit={uploadDocument}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl space-y-5"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,212,200,0.12)", color: "#00D4C8" }}>
              <FileUp size={20} />
            </div>
            <div>
              <h2 className="font-bold" style={{ fontFamily: "Syne, sans-serif" }}>Upload Student Document</h2>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Resume, transcript notes, CSV, or profile text</p>
            </div>
          </div>

          <input
            value={candidateName}
            onChange={(event) => setCandidateName(event.target.value)}
            placeholder="Student name"
            className="input-dark"
          />

          <label
            className="block rounded-2xl p-8 text-center cursor-pointer transition-all hover:bg-white/5"
            style={{ border: "1px dashed rgba(0,212,200,0.35)", background: "rgba(0,212,200,0.05)" }}
          >
            <input
              type="file"
              accept=".txt,.csv,.md,.json,.rtf"
              className="hidden"
              onChange={(event) => setFile(event.target.files?.[0] || null)}
            />
            <FileUp size={34} className="mx-auto mb-3" style={{ color: "#00D4C8" }} />
            <p className="font-semibold">{file ? file.name : "Choose document"}</p>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>The backend reads the document and calculates a score.</p>
          </label>

          <button disabled={uploading} className="w-full btn-primary py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-60">
            {uploading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            Generate Score & Rank
          </button>

          {message && <p className="text-sm" style={{ color: message.includes("updated") ? "#22C55E" : "#F59E0B" }}>{message}</p>}
        </motion.form>

        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topThree.map((student, index) => (
              <TopCandidate key={student.id} student={student} index={index} />
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3" style={{ background: "rgba(255,255,255,0.04)" }}>
              <div>
                <h2 className="font-bold" style={{ fontFamily: "Syne, sans-serif" }}>Ranked Candidate Queue</h2>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>Highest scores appear first automatically.</p>
              </div>
              <div className="relative md:w-72">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#00D4C8" }} />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search ranked candidates..." className="input-dark pl-9 py-2 text-sm" />
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 px-5 py-3 text-xs font-bold uppercase tracking-widest" style={{ background: "rgba(255,255,255,0.025)", color: "rgba(255,255,255,0.3)", fontFamily: "Inter, sans-serif" }}>
              <div className="col-span-1">Rank</div>
              <div className="col-span-3">Candidate</div>
              <div className="col-span-2">Branch</div>
              <div className="col-span-2">Criteria</div>
              <div className="col-span-2">Skills</div>
              <div className="col-span-2 text-right">Score</div>
            </div>

            {students.map((student, index) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: Math.min(index * 0.015, 0.25) }}
                className="grid grid-cols-12 gap-4 px-5 py-4 items-center border-t"
                style={{ borderColor: "rgba(255,255,255,0.05)" }}
              >
                <div className="col-span-1 font-extrabold" style={{ color: student.rank <= 3 ? "#F5A623" : "rgba(255,255,255,0.7)" }}>#{student.rank}</div>
                <div className="col-span-3 min-w-0">
                  <p className="font-semibold text-sm truncate">{student.name}</p>
                  <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.35)" }}>{student.rollNumber}</p>
                </div>
                <div className="col-span-2 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>{student.branch}</div>
                <div className="col-span-2 text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
                  GPA {student.gpa} · {student.projects} projects · {student.internships} internships
                </div>
                <div className="col-span-2 flex flex-wrap gap-1">
                  {student.skills.slice(0, 2).map((skill) => <span key={skill} className="skill-tag">{skill}</span>)}
                </div>
                <div className="col-span-2 text-right">
                  <span className="text-lg font-extrabold" style={{ color: student.score >= 86 ? "#22C55E" : student.score >= 70 ? "#00D4C8" : "#F59E0B", fontFamily: "Syne, sans-serif" }}>{student.score}</span>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{student.status}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TopCandidate({ student, index }: { student: StudentCandidate; index: number }) {
  return (
    <div className="p-5 rounded-2xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: index === 0 ? "rgba(245,166,35,0.16)" : "rgba(0,212,200,0.12)", color: index === 0 ? "#F5A623" : "#00D4C8" }}>
          {index === 0 ? <Trophy size={18} /> : <Award size={18} />}
        </div>
        <span className="font-extrabold" style={{ color: "#F5A623" }}>#{student.rank}</span>
      </div>
      <h3 className="font-bold truncate">{student.name}</h3>
      <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>{student.branch} · GPA {student.gpa}</p>
      <div className="mt-4 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
        <div className="h-full rounded-full" style={{ width: `${student.score}%`, background: "linear-gradient(90deg, #00D4C8, #22C55E)" }} />
      </div>
      <p className="text-xs mt-2" style={{ color: "#00D4C8" }}>{student.score}/100 readiness score</p>
    </div>
  );
}
