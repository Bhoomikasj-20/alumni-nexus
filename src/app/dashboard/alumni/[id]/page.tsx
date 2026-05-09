"use client";
import { use } from "react";
import { motion } from "framer-motion";
import { useAppData } from "@/lib/useAppData";
import { CheckCircle, MapPin, Building2, GraduationCap, Globe, MessageCircle, Users, Video, ExternalLink } from "lucide-react";
import { getInitials, getAvatarColor } from "@/lib/utils";
import { useState } from "react";

export default function AlumniProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data } = useAppData();
  const alumni = data.alumni.find((a) => a.id === id) || data.alumni[0];
  const [activeTab, setActiveTab] = useState("about");
  if (!alumni) return null;
  const { profile } = alumni.user;
  const gradientIndex = alumni.id.charCodeAt(alumni.id.length - 1) % 4;
  const coverStart = ["#00D4C8", "#0084ff", "#7C3AED", "#F5A623"][gradientIndex];
  const coverEnd = ["#7C3AED", "#EC4899", "#F5A623", "#22C55E"][gradientIndex];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl overflow-hidden"
        style={{ border: "1px solid rgba(255,255,255,0.07)" }}
      >
        {/* Cover */}
        <div
          className="h-40 relative"
          style={{
            background: `linear-gradient(135deg, ${coverStart}, ${coverEnd})`,
          }}
        >
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, rgba(255,255,255,0.2), transparent 60%)" }} />
        </div>

        <div className="px-6 pb-6" style={{ background: "rgba(15,22,41,0.8)" }}>
          {/* Avatar overlapping cover */}
          <div className="flex items-end justify-between -mt-12 mb-4">
            <div className="relative">
              <div
                className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${getAvatarColor(profile.firstName)} flex items-center justify-center text-white text-3xl font-bold border-4`}
                style={{ borderColor: "var(--color-bg-secondary)" }}
              >
                {getInitials(`${profile.firstName} ${profile.lastName}`)}
              </div>
              {alumni.verificationStatus === "VERIFIED" && (
                <div
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center border-2"
                  style={{ background: "#F5A623", borderColor: "var(--color-bg-secondary)" }}
                >
                  <CheckCircle size={14} className="text-white" fill="white" />
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="flex gap-2 mt-14">
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}>
                <MessageCircle size={14} /> Message
              </button>
              {alumni.isOpenToMentor && (
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
                  style={{ background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" }}>
                  <Users size={14} /> Request Mentor
                </button>
              )}
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}>
                <Video size={14} /> Video Call
              </button>
            </div>
          </div>

          {/* Name & Info */}
          <h1 className="text-2xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>
            {profile.firstName} {profile.lastName}
          </h1>
          <div className="flex flex-wrap items-center gap-3 mt-1">
            {alumni.currentRole && (
              <span className="flex items-center gap-1.5 text-sm font-medium" style={{ color: "#00D4C8" }}>
                <Building2 size={14} /> {alumni.currentRole} @ {alumni.currentCompany}
              </span>
            )}
            <span className="flex items-center gap-1.5 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
              <GraduationCap size={14} /> {alumni.branch} · Class of {alumni.graduationYear}
            </span>
            {(profile.city || profile.country) && (
              <span className="flex items-center gap-1.5 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                <MapPin size={14} /> {[profile.city, profile.country].filter(Boolean).join(", ")}
              </span>
            )}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 mt-4">
            {profile.linkedinUrl && (
              <a href="#" className="p-2 rounded-lg hover:bg-white/10 transition-all" style={{ color: "#0077B5" }}>
                <ExternalLink size={18} />
              </a>
            )}
            {profile.githubUrl && (
              <a href="#" className="p-2 rounded-lg hover:bg-white/10 transition-all" style={{ color: "rgba(255,255,255,0.6)" }}>
                <ExternalLink size={18} />
              </a>
            )}
            {profile.portfolioUrl && (
              <a href="#" className="p-2 rounded-lg hover:bg-white/10 transition-all" style={{ color: "rgba(255,255,255,0.6)" }}>
                <Globe size={18} />
              </a>
            )}
            {alumni.isOpenToMentor && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "rgba(0,212,200,0.1)", color: "#00D4C8", border: "1px solid rgba(0,212,200,0.2)" }}>
                ✓ Open to Mentor
              </span>
            )}
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl w-fit" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
        {[
          { key: "about", label: "About" },
          { key: "experience", label: "Experience" },
          { key: "skills", label: "Skills" },
          { key: "activity", label: "Activity" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className="px-5 py-2 rounded-lg text-sm font-semibold transition-all"
            style={activeTab === tab.key ? { background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" } : { color: "rgba(255,255,255,0.5)" }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        {activeTab === "about" && (
          <div className="p-6 rounded-2xl space-y-6" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div>
              <h3 className="font-bold mb-2" style={{ fontFamily: "Inter, sans-serif" }}>Bio</h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>{profile.bio}</p>
            </div>
            <div>
              <h3 className="font-bold mb-3" style={{ fontFamily: "Inter, sans-serif" }}>Interests</h3>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span key={interest} className="badge-gold">{interest}</span>
                ))}
              </div>
            </div>
          </div>
        )}
        {activeTab === "experience" && (
          <div className="p-6 rounded-2xl space-y-5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            {[
              { role: alumni.currentRole || "Unknown", company: alumni.currentCompany || "Unknown", period: "2022 – Present", current: true },
              { role: "Software Engineer", company: "Startup X", period: "2019 – 2022", current: false },
            ].map((exp, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full mt-1 flex-shrink-0" style={{ background: exp.current ? "#00D4C8" : "rgba(255,255,255,0.2)" }} />
                  {i < 1 && <div className="w-px flex-1 mt-1" style={{ background: "rgba(255,255,255,0.1)" }} />}
                </div>
                <div className="pb-4">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm">{exp.role}</h4>
                    {exp.current && <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(0,212,200,0.1)", color: "#00D4C8" }}>Current</span>}
                  </div>
                  <p className="text-sm mt-0.5 font-medium" style={{ color: "#00D4C8" }}>{exp.company}</p>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.35)" }}>{exp.period}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        {activeTab === "skills" && (
          <div className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span key={skill} className="skill-tag text-sm py-1.5 px-3">{skill}</span>
              ))}
            </div>
            <div className="mt-6">
              <h4 className="font-bold text-sm mb-3" style={{ fontFamily: "Inter, sans-serif" }}>Industry Expertise</h4>
              <div className="space-y-3">
                {["Problem Solving", "System Design", "Leadership", "Communication"].map((skill, i) => (
                  <div key={skill}>
                    <div className="flex justify-between text-xs mb-1">
                      <span style={{ color: "rgba(255,255,255,0.6)" }}>{skill}</span>
                      <span style={{ color: "#00D4C8" }}>{[95, 88, 82, 90][i]}%</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${[95, 88, 82, 90][i]}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        className="h-full rounded-full"
                        style={{ background: "linear-gradient(90deg, #00D4C8, #0084ff)" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {activeTab === "activity" && (
          <div className="p-6 rounded-2xl space-y-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            {[
              { text: "Posted a job: Senior SWE at Google · Bangalore", time: "2 days ago", color: "#22C55E" },
              { text: "Accepted mentoring request from Aditya Kumar", time: "3 days ago", color: "#00D4C8" },
              { text: "Joined chat room: Tech Leaders", time: "1 week ago", color: "#7C3AED" },
              { text: "Donated ₹10,000 to Scholarship Fund 2025", time: "2 weeks ago", color: "#F5A623" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ background: item.color }} />
                <div>
                  <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>{item.text}</p>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
