"use client";
import { motion } from "framer-motion";
import { CheckCircle, MapPin, Building2, GraduationCap, MessageCircle, Users } from "lucide-react";
import type { AlumniProfile } from "@/types";
import { getInitials, getAvatarColor } from "@/lib/utils";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface AlumniCardProps {
  alumni: AlumniProfile;
  index?: number;
}

export default function AlumniCard({ alumni, index = 0 }: AlumniCardProps) {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();
  const { profile } = alumni.user;
  const isOnline = alumni.id.charCodeAt(alumni.id.length - 1) % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative rounded-2xl cursor-pointer overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered ? "rgba(0,212,200,0.3)" : "rgba(255,255,255,0.07)"}`,
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 60px rgba(0,212,200,0.1)" : "none",
      }}
      onClick={() => router.push(`/dashboard/alumni/${alumni.id}`)}
    >
      {/* Top accent glow */}
      {hovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: "linear-gradient(90deg, transparent, #00D4C8, transparent)" }}
        />
      )}

      <div className="p-5">
        {/* Avatar + Badges row */}
        <div className="flex items-start justify-between mb-4">
          <div className="relative">
            <div
              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${getAvatarColor(profile.firstName)} flex items-center justify-center text-white font-bold text-lg`}
            >
              {getInitials(`${profile.firstName} ${profile.lastName}`)}
            </div>
            {isOnline && (
              <div
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2"
                style={{ background: "#22C55E", borderColor: "var(--color-bg-secondary)" }}
              />
            )}
          </div>

          <div className="flex flex-col items-end gap-1.5">
            {alumni.verificationStatus === "VERIFIED" && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full" style={{ background: "rgba(245,166,35,0.15)" }}>
                <CheckCircle size={10} style={{ color: "#F5A623" }} />
                <span className="text-xs font-semibold" style={{ color: "#F5A623" }}>Verified</span>
              </div>
            )}
            {alumni.isOpenToMentor && (
              <div className="px-2 py-0.5 rounded-full" style={{ background: "rgba(0,212,200,0.1)" }}>
                <span className="text-xs font-semibold" style={{ color: "#00D4C8" }}>Open to Mentor</span>
              </div>
            )}
          </div>
        </div>

        {/* Name + Graduation */}
        <div className="mb-1">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-base leading-tight" style={{ fontFamily: "Inter, sans-serif" }}>
              {profile.firstName} {profile.lastName}
            </h3>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <GraduationCap size={12} style={{ color: "rgba(255,255,255,0.4)" }} />
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
              {alumni.branch} · Class of {alumni.graduationYear}
            </p>
          </div>
        </div>

        {/* Current Role */}
        {alumni.currentRole && (
          <div className="flex items-center gap-1.5 mb-3">
            <Building2 size={13} style={{ color: "#00D4C8" }} />
            <p className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.8)" }}>
              {alumni.currentRole}{alumni.currentCompany ? ` @ ${alumni.currentCompany}` : ""}
            </p>
          </div>
        )}

        {/* Location */}
        {(profile.city || profile.country) && (
          <div className="flex items-center gap-1.5 mb-4">
            <MapPin size={12} style={{ color: "rgba(255,255,255,0.3)" }} />
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
              {[profile.city, profile.country].filter(Boolean).join(", ")}
            </p>
          </div>
        )}

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {profile.skills.slice(0, 3).map((skill) => (
            <span key={skill} className="skill-tag">{skill}</span>
          ))}
          {profile.skills.length > 3 && (
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)", padding: "3px 6px" }}>
              +{profile.skills.length - 3}
            </span>
          )}
        </div>

        {/* CTA Buttons */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0.7 }}
          className="flex gap-2"
        >
          <button
            onClick={(e) => { e.stopPropagation(); }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all"
            style={{
              background: "linear-gradient(135deg, #00D4C8, #0084ff)",
              color: "#0A0F1E",
            }}
          >
            <MessageCircle size={13} />
            Message
          </button>
          {alumni.isOpenToMentor && (
            <button
              onClick={(e) => { e.stopPropagation(); }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all"
              style={{
                background: "rgba(124,58,237,0.15)",
                color: "#a78bfa",
                border: "1px solid rgba(124,58,237,0.3)",
              }}
            >
              <Users size={13} />
              Mentor
            </button>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
