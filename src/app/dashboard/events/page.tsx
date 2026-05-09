"use client";
import { motion } from "framer-motion";
import { Plus, Calendar, Filter } from "lucide-react";
import { useAppData } from "@/lib/useAppData";
import EventCard from "@/components/events/EventCard";
import { useState } from "react";
import type { EventType } from "@/types";

const EVENT_TYPES: EventType[] = ["WEBINAR", "REUNION", "TALK", "NETWORKING", "WORKSHOP", "CAREER_FAIR"];

export default function EventsPage() {
  const { data } = useAppData();
  const events = data.events;
  const [filter, setFilter] = useState<EventType | "ALL">("ALL");
  const filtered = filter === "ALL" ? events : events.filter((e) => e.type === filter);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>Events</h1>
          <p className="mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
            Webinars, reunions, networking mixers, and more from your alumni network
          </p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Create Event
        </button>
      </motion.div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter("ALL")}
          className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
          style={filter === "ALL" ? { background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" } : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}
        >
          All Events
        </button>
        {EVENT_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
            style={filter === type ? { background: "rgba(0,212,200,0.15)", border: "1px solid rgba(0,212,200,0.3)", color: "#00D4C8" } : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((event, i) => (
          <EventCard key={event.id} event={event} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <Calendar size={40} className="mx-auto mb-4 opacity-20" />
          <p className="font-semibold" style={{ color: "rgba(255,255,255,0.4)" }}>No {filter} events found</p>
        </div>
      )}
    </div>
  );
}
