"use client";
import { motion } from "framer-motion";
import { Calendar, MapPin, Video, Users, CheckCircle } from "lucide-react";
import type { Event, EventType } from "@/types";
import { formatDate } from "@/lib/utils";
import { useState } from "react";

const EVENT_COLORS: Record<EventType, { bg: string; text: string; border: string }> = {
  WEBINAR: { bg: "rgba(0,212,200,0.15)", text: "#00D4C8", border: "rgba(0,212,200,0.3)" },
  REUNION: { bg: "rgba(245,166,35,0.15)", text: "#F5A623", border: "rgba(245,166,35,0.3)" },
  TALK: { bg: "rgba(124,58,237,0.15)", text: "#a78bfa", border: "rgba(124,58,237,0.3)" },
  NETWORKING: { bg: "rgba(59,130,246,0.15)", text: "#60a5fa", border: "rgba(59,130,246,0.3)" },
  WORKSHOP: { bg: "rgba(34,197,94,0.15)", text: "#4ade80", border: "rgba(34,197,94,0.3)" },
  CAREER_FAIR: { bg: "rgba(239,68,68,0.15)", text: "#f87171", border: "rgba(239,68,68,0.3)" },
};

const EVENT_BG_GRADIENTS: Record<EventType, string> = {
  WEBINAR: "from-teal-900 to-blue-900",
  REUNION: "from-amber-900 to-orange-900",
  TALK: "from-purple-900 to-violet-900",
  NETWORKING: "from-blue-900 to-indigo-900",
  WORKSHOP: "from-green-900 to-emerald-900",
  CAREER_FAIR: "from-red-900 to-rose-900",
};

interface EventCardProps {
  event: Event;
  index?: number;
}

export default function EventCard({ event, index = 0 }: EventCardProps) {
  const [rsvped, setRsvped] = useState(false);
  const color = EVENT_COLORS[event.type];
  const attendancePct = event.maxAttendees
    ? Math.round((event.rsvpCount / event.maxAttendees) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="rounded-2xl overflow-hidden glass-card-hover"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Cover Banner */}
      <div
        className={`h-32 bg-gradient-to-br ${EVENT_BG_GRADIENTS[event.type]} relative overflow-hidden`}
      >
        {/* Pattern overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          }}
        />
        {/* Type Badge */}
        <div className="absolute top-3 left-3">
          <span
            className="text-xs font-bold px-2.5 py-1 rounded-full"
            style={{ background: color.bg, color: color.text, border: `1px solid ${color.border}` }}
          >
            {event.type}
          </span>
        </div>
        {/* Online Badge */}
        {event.isOnline && (
          <div className="absolute top-3 right-3">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1"
              style={{ background: "rgba(0,0,0,0.5)", color: "#4ade80" }}>
              <Video size={10} /> Online
            </span>
          </div>
        )}
        {/* Date chip */}
        <div
          className="absolute bottom-3 left-3 px-3 py-1.5 rounded-xl flex items-center gap-1.5"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(10px)" }}
        >
          <Calendar size={12} style={{ color: "#00D4C8" }} />
          <span className="text-xs font-semibold">{formatDate(event.date)}</span>
        </div>
      </div>

      <div className="p-4">
        {/* Title */}
        <h3 className="font-bold text-sm leading-snug mb-2" style={{ fontFamily: "Inter, sans-serif" }}>
          {event.title}
        </h3>

        {/* Location */}
        {event.location && (
          <div className="flex items-center gap-1.5 mb-3">
            <MapPin size={12} style={{ color: "rgba(255,255,255,0.4)" }} />
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{event.location}</p>
          </div>
        )}

        {/* Attendance */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Users size={13} style={{ color: "#00D4C8" }} />
            <span className="text-xs font-semibold" style={{ color: "#00D4C8" }}>
              {event.rsvpCount} attending
            </span>
            {event.maxAttendees && (
              <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                / {event.maxAttendees}
              </span>
            )}
          </div>
          {attendancePct !== null && (
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
              {attendancePct}% filled
            </span>
          )}
        </div>

        {/* Progress Bar */}
        {attendancePct !== null && (
          <div className="h-1 rounded-full mb-4 overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${attendancePct}%` }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #00D4C8, #0084ff)" }}
            />
          </div>
        )}

        {/* RSVP Button */}
        <button
          onClick={() => setRsvped(!rsvped)}
          className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
          style={
            rsvped
              ? { background: "rgba(34,197,94,0.15)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.3)" }
              : { background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" }
          }
        >
          {rsvped ? (
            <>
              <CheckCircle size={15} />
              RSVP Confirmed!
            </>
          ) : (
            "RSVP Now"
          )}
        </button>
      </div>
    </motion.div>
  );
}
