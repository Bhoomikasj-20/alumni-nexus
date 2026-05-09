"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Hash, Users, Plus, Search } from "lucide-react";
import ChatRoom from "@/components/chat/ChatRoom";
import { useAppData } from "@/lib/useAppData";
import { getInitials, getAvatarColor } from "@/lib/utils";

const CHAT_ROOMS = [
  { id: "r1", name: "Batch 2019 Alumni", type: "BATCH", memberCount: 142, unread: 5 },
  { id: "r2", name: "CSE Alumni Network", type: "BRANCH", memberCount: 428, unread: 2 },
  { id: "r3", name: "Tech Leaders", type: "INDUSTRY", memberCount: 89, unread: 0 },
  { id: "r4", name: "Startup Founders", type: "INTEREST", memberCount: 34, unread: 8 },
  { id: "r5", name: "Finance & Fintech", type: "INDUSTRY", memberCount: 67, unread: 0 },
  { id: "r6", name: "Announcements", type: "ANNOUNCEMENT", memberCount: 12847, unread: 1 },
];

export default function ChatPage() {
  const { data } = useAppData();
  const dms = data.alumni.slice(0, 4).map((a, index) => ({
    id: a.id,
    name: `${a.user.profile.firstName} ${a.user.profile.lastName}`,
    lastMsg: "Hey! Saw your mentoring request...",
    unread: index % 3,
    online: index % 2 === 0,
  }));
  const [activeRoom, setActiveRoom] = useState(CHAT_ROOMS[0]);
  const [view, setView] = useState<"rooms" | "dms">("rooms");

  return (
    <div className="space-y-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>Chat</h1>
        <p className="mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>Real-time messaging with your alumni network</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5" style={{ height: "calc(100vh - 220px)" }}>
        {/* Sidebar */}
        <div className="rounded-2xl overflow-hidden flex flex-col" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
          {/* Search */}
          <div className="p-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "rgba(255,255,255,0.3)" }} />
              <input placeholder="Search rooms..." className="input-dark pl-9 text-xs py-2" />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            {[{ key: "rooms", label: "Rooms", icon: <Hash size={13} /> }, { key: "dms", label: "Direct", icon: <Users size={13} /> }].map((t) => (
              <button
                key={t.key}
                onClick={() => setView(t.key as typeof view)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold transition-all"
                style={view === t.key ? { color: "#00D4C8", borderBottom: "2px solid #00D4C8" } : { color: "rgba(255,255,255,0.4)" }}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {/* Room List */}
          <div className="flex-1 overflow-y-auto p-2">
            {view === "rooms" ? (
              <>
                <div className="flex items-center justify-between px-2 py-2">
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.25)", fontFamily: "Inter, sans-serif" }}>Channels</span>
                  <button className="p-1 rounded hover:bg-white/10" style={{ color: "rgba(255,255,255,0.3)" }}><Plus size={12} /></button>
                </div>
                {CHAT_ROOMS.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => setActiveRoom(room)}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all text-left"
                    style={activeRoom.id === room.id ? { background: "rgba(0,212,200,0.1)", color: "#00D4C8" } : { color: "rgba(255,255,255,0.6)" }}
                  >
                    <Hash size={14} className="flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{room.name}</p>
                      <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{room.memberCount} members</p>
                    </div>
                    {room.unread > 0 && (
                      <span className="text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: "#00D4C8", color: "#0A0F1E" }}>
                        {room.unread}
                      </span>
                    )}
                  </button>
                ))}
              </>
            ) : (
              <>
                <div className="px-2 py-2">
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.25)", fontFamily: "Inter, sans-serif" }}>Direct Messages</span>
                </div>
                {dms.map((dm) => (
                  <button key={dm.id} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all text-left hover:bg-white/5">
                    <div className="relative">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarColor(dm.name)} flex items-center justify-center text-white text-xs font-bold`}>
                        {getInitials(dm.name)}
                      </div>
                      {dm.online && <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 bg-green-500" style={{ borderColor: "var(--color-bg-secondary)" }} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{dm.name}</p>
                      <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.35)" }}>{dm.lastMsg}</p>
                    </div>
                    {dm.unread > 0 && (
                      <span className="text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "#00D4C8", color: "#0A0F1E" }}>
                        {dm.unread}
                      </span>
                    )}
                  </button>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <ChatRoom roomName={activeRoom.name} />
      </div>
    </div>
  );
}
