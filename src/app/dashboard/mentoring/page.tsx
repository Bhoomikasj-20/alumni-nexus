"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Clock, CheckCircle, XCircle, Video, Phone, MessageSquare, Star } from "lucide-react";
import { useAppData } from "@/lib/useAppData";
import { useAuthStore } from "@/store";
import { formatDate, getInitials, getAvatarColor } from "@/lib/utils";

const STATUS_CONFIG = {
  PENDING: { color: "#F59E0B", bg: "rgba(245,158,11,0.15)", label: "Pending" },
  ACCEPTED: { color: "#22C55E", bg: "rgba(34,197,94,0.15)", label: "Accepted" },
  DECLINED: { color: "#EF4444", bg: "rgba(239,68,68,0.15)", label: "Declined" },
  COMPLETED: { color: "#3B82F6", bg: "rgba(59,130,246,0.15)", label: "Completed" },
};

export default function MentoringPage() {
  const { user } = useAuthStore();
  const { data } = useAppData();
  const { alumni, sessions } = data;
  const [activeTab, setActiveTab] = useState<"sessions" | "mentors" | "request">("sessions");
  const [requestTopic, setRequestTopic] = useState("");
  const [selectedMentor, setSelectedMentor] = useState("");

  const openMentors = alumni.filter((a) => a.isOpenToMentor);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>Mentoring</h1>
          <p className="mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
            {user?.role === "ALUMNI" ? "Manage your mentoring sessions and requests" : "Connect with industry mentors for guided career growth"}
          </p>
        </div>
        <button
          onClick={() => setActiveTab("request")}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} /> Request Mentor
        </button>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl w-fit" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
        {[
          { key: "sessions", label: "My Sessions" },
          { key: "mentors", label: "Find Mentors" },
          { key: "request", label: "New Request" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className="px-5 py-2 rounded-lg text-sm font-semibold transition-all"
            style={
              activeTab === tab.key
                ? { background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" }
                : { color: "rgba(255,255,255,0.5)" }
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Sessions Tab */}
      {activeTab === "sessions" && (
        <div className="space-y-4">
          {sessions.map((session, i) => {
            const status = STATUS_CONFIG[session.status];
            return (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getAvatarColor(session.mentor.user.profile.firstName)} flex items-center justify-center text-white font-bold`}
                    >
                      {getInitials(`${session.mentor.user.profile.firstName} ${session.mentor.user.profile.lastName}`)}
                    </div>
                    <div>
                      <h3 className="font-bold" style={{ fontFamily: "Inter, sans-serif" }}>{session.topic}</h3>
                      <p className="text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>
                        {session.mentor.user.profile.firstName} {session.mentor.user.profile.lastName} · {session.mentor.currentRole} @ {session.mentor.currentCompany}
                      </p>
                      <div className="flex items-center gap-4 mt-2 flex-wrap">
                        <div
                          className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full"
                          style={{ background: status.bg, color: status.color }}
                        >
                          {session.status === "ACCEPTED" ? <CheckCircle size={11} /> : session.status === "DECLINED" ? <XCircle size={11} /> : <Clock size={11} />}
                          {status.label}
                        </div>
                        <div className="flex items-center gap-1 text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                          {session.type === "VIDEO" ? <Video size={11} /> : session.type === "PHONE" ? <Phone size={11} /> : <MessageSquare size={11} />}
                          {session.type}
                        </div>
                        {session.scheduledAt && (
                          <span className="text-xs" style={{ color: "#00D4C8" }}>
                            📅 {formatDate(session.scheduledAt)}
                          </span>
                        )}
                        {session.duration && (
                          <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                            ⏱ {session.duration} min
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {session.status === "ACCEPTED" && session.meetingLink && (
                      <button
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
                        style={{ background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" }}
                      >
                        <Video size={14} /> Join Call
                      </button>
                    )}
                    {session.status === "PENDING" && user?.role === "ALUMNI" && (
                      <>
                        <button
                          className="px-4 py-2 rounded-xl text-sm font-semibold"
                          style={{ background: "rgba(34,197,94,0.15)", color: "#22C55E", border: "1px solid rgba(34,197,94,0.3)" }}
                        >
                          Accept
                        </button>
                        <button
                          className="px-4 py-2 rounded-xl text-sm font-semibold"
                          style={{ background: "rgba(239,68,68,0.1)", color: "#EF4444", border: "1px solid rgba(239,68,68,0.2)" }}
                        >
                          Decline
                        </button>
                      </>
                    )}
                    {session.status === "COMPLETED" && !session.rating && (
                      <button
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
                        style={{ background: "rgba(245,166,35,0.15)", color: "#F5A623", border: "1px solid rgba(245,166,35,0.3)" }}
                      >
                        <Star size={14} /> Leave Feedback
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Find Mentors Tab */}
      {activeTab === "mentors" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {openMentors.map((alumni, i) => (
            <motion.div
              key={alumni.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="p-5 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="flex items-start gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getAvatarColor(alumni.user.profile.firstName)} flex items-center justify-center text-white font-bold`}>
                  {getInitials(`${alumni.user.profile.firstName} ${alumni.user.profile.lastName}`)}
                </div>
                <div>
                  <h3 className="font-bold text-sm">{alumni.user.profile.firstName} {alumni.user.profile.lastName}</h3>
                  <p className="text-xs mt-0.5" style={{ color: "#00D4C8" }}>{alumni.currentRole} @ {alumni.currentCompany}</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{alumni.experience} yrs exp · {alumni.industry}</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
                {alumni.user.profile.bio?.slice(0, 100)}...
              </p>
              <div className="flex flex-wrap gap-1 mb-4">
                {alumni.user.profile.skills.slice(0, 3).map((s) => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </div>
              <button
                onClick={() => { setSelectedMentor(`${alumni.user.profile.firstName} ${alumni.user.profile.lastName}`); setActiveTab("request"); }}
                className="w-full py-2 rounded-xl text-sm font-semibold"
                style={{ background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" }}
              >
                Request Mentoring
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Request Tab */}
      {activeTab === "request" && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div
            className="max-w-2xl p-8 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
          >
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
              Request Mentoring Session
            </h2>

            <div className="space-y-5">
              {/* Mentor Select */}
              <div>
                <label className="text-xs font-semibold mb-2 block uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "Inter, sans-serif" }}>
                  Select Mentor
                </label>
                <select
                  value={selectedMentor}
                  onChange={(e) => setSelectedMentor(e.target.value)}
                  className="input-dark"
                >
                  <option value="">Choose a mentor...</option>
                  {openMentors.map((a) => (
                    <option key={a.id} value={`${a.user.profile.firstName} ${a.user.profile.lastName}`}>
                      {a.user.profile.firstName} {a.user.profile.lastName} — {a.currentRole} @ {a.currentCompany}
                    </option>
                  ))}
                </select>
              </div>

              {/* Topic */}
              <div>
                <label className="text-xs font-semibold mb-2 block uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "Inter, sans-serif" }}>
                  Topic / Goal
                </label>
                <input
                  value={requestTopic}
                  onChange={(e) => setRequestTopic(e.target.value)}
                  placeholder="e.g. Career roadmap from campus to FAANG"
                  className="input-dark"
                />
              </div>

              {/* Meeting Type */}
              <div>
                <label className="text-xs font-semibold mb-2 block uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "Inter, sans-serif" }}>
                  Preferred Format
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { key: "VIDEO", icon: <Video size={14} />, label: "Video Call" },
                    { key: "PHONE", icon: <Phone size={14} />, label: "Phone" },
                    { key: "CHAT", icon: <MessageSquare size={14} />, label: "Chat" },
                    { key: "CAMPUS_VISIT", icon: <CheckCircle size={14} />, label: "Campus Visit" },
                  ].map(({ key, icon, label }) => (
                    <button
                      key={key}
                      className="flex flex-col items-center gap-1.5 p-3 rounded-xl text-xs font-medium transition-all"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "rgba(255,255,255,0.6)",
                      }}
                    >
                      {icon}
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="text-xs font-semibold mb-2 block uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "Inter, sans-serif" }}>
                  Message to Mentor (Optional)
                </label>
                <textarea
                  rows={4}
                  placeholder="Share your background, goals, and what you hope to learn..."
                  className="input-dark resize-none"
                />
              </div>

              <button className="w-full btn-primary py-3.5 rounded-xl text-base">
                Send Mentoring Request
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
