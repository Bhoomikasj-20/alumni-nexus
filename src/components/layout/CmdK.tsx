"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useUIStore } from "@/store";
import { useAppData } from "@/lib/useAppData";
import { Search, X, Calendar, Briefcase } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function CmdK() {
  const { cmdKOpen, closeCmdK } = useUIStore();
  const { data } = useAppData();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (cmdKOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [cmdKOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        useUIStore.getState().toggleCmdK();
      }
      if (e.key === "Escape") closeCmdK();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [closeCmdK]);

  const filteredAlumni = data.alumni.filter(
    (a) =>
      query &&
      (a.user.profile.firstName.toLowerCase().includes(query.toLowerCase()) ||
        a.currentCompany?.toLowerCase().includes(query.toLowerCase()) ||
        a.branch.toLowerCase().includes(query.toLowerCase()))
  ).slice(0, 3);

  const filteredEvents = data.events.filter(
    (e) => query && e.title.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 2);

  const filteredJobs = data.jobs.filter(
    (j) =>
      query &&
      (j.title.toLowerCase().includes(query.toLowerCase()) ||
        j.company.toLowerCase().includes(query.toLowerCase()))
  ).slice(0, 2);

  const hasResults = filteredAlumni.length || filteredEvents.length || filteredJobs.length;

  return (
    <AnimatePresence>
      {cmdKOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
            onClick={closeCmdK}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            className="fixed left-1/2 top-[20vh] z-[70] w-full max-w-xl -translate-x-1/2 rounded-2xl overflow-hidden"
            style={{
              background: "rgba(15,22,41,0.97)",
              backdropFilter: "blur(30px)",
              border: "1px solid rgba(255,255,255,0.12)",
              boxShadow: "0 40px 100px rgba(0,0,0,0.8)",
            }}
          >
            {/* Search Input */}
            <div
              className="flex items-center gap-3 px-4 py-4 border-b"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              <Search size={18} style={{ color: "#00D4C8" }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search alumni, events, jobs, companies..."
                className="flex-1 bg-transparent outline-none text-sm"
                style={{ color: "rgba(255,255,255,0.9)", fontFamily: "DM Sans, sans-serif" }}
              />
              <button onClick={closeCmdK} className="text-white/30 hover:text-white/60 transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {!query && (
                <div className="py-8 text-center">
                  <Search size={32} className="mx-auto mb-3 opacity-20" />
                  <p className="text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>
                    Start typing to search across AlumniNexus
                  </p>
                </div>
              )}

              {query && !hasResults && (
                <div className="py-8 text-center">
                  <p className="text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>
                    No results for &quot;{query}&quot;
                  </p>
                </div>
              )}

              {filteredAlumni.length > 0 && (
                <div className="mb-2">
                  <p className="text-xs px-2 py-1 font-semibold mb-1" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "Inter, sans-serif" }}>
                    ALUMNI
                  </p>
                  {filteredAlumni.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => { router.push(`/dashboard/alumni/${a.id}`); closeCmdK(); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 text-left transition-all"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
                        {a.user.profile.firstName[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{a.user.profile.firstName} {a.user.profile.lastName}</p>
                        <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                          {a.currentRole} at {a.currentCompany} · {a.graduationYear}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {filteredEvents.length > 0 && (
                <div className="mb-2">
                  <p className="text-xs px-2 py-1 font-semibold mb-1" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "Inter, sans-serif" }}>
                    EVENTS
                  </p>
                  {filteredEvents.map((e) => (
                    <button
                      key={e.id}
                      onClick={() => { router.push("/dashboard/events"); closeCmdK(); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 text-left transition-all"
                    >
                      <Calendar size={16} style={{ color: "#00D4C8" }} />
                      <div>
                        <p className="text-sm font-medium">{e.title}</p>
                        <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{e.type} · {e.date}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {filteredJobs.length > 0 && (
                <div>
                  <p className="text-xs px-2 py-1 font-semibold mb-1" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "Inter, sans-serif" }}>
                    JOBS
                  </p>
                  {filteredJobs.map((j) => (
                    <button
                      key={j.id}
                      onClick={() => { router.push("/dashboard/jobs"); closeCmdK(); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 text-left transition-all"
                    >
                      <Briefcase size={16} style={{ color: "#F5A623" }} />
                      <div>
                        <p className="text-sm font-medium">{j.title}</p>
                        <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{j.company} · {j.type}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer shortcuts */}
            <div
              className="flex items-center gap-4 px-4 py-2.5 border-t text-xs"
              style={{ borderColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.25)" }}
            >
              <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 font-mono">↑↓</kbd> navigate</span>
              <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 font-mono">↵</kbd> select</span>
              <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 font-mono">Esc</kbd> close</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
