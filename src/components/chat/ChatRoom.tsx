"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send, Smile, Paperclip, MoreVertical, Phone, Video } from "lucide-react";
import type { ChatMessage } from "@/types";
import { getInitials, getAvatarColor, timeAgo } from "@/lib/utils";
import { useAuthStore } from "@/store";
import { useAppData } from "@/lib/useAppData";

export default function ChatRoom({ roomName = "Batch 2019 Alumni" }: { roomName?: string }) {
  const { data } = useAppData();
  const [sentMessages, setSentMessages] = useState<ChatMessage[]>([]);
  const [newMsg, setNewMsg] = useState("");
  const { user } = useAuthStore();
  const bottomRef = useRef<HTMLDivElement>(null);
  const messages = [...data.messages, ...sentMessages];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!newMsg.trim()) return;
    const msg: ChatMessage = {
      id: `m${Date.now()}`,
      roomId: "r1",
      senderId: user?.id || "me",
      senderName: user?.name || "You",
      content: newMsg,
      type: "TEXT",
      isDeleted: false,
      createdAt: new Date().toISOString(),
    };
    setSentMessages((prev) => [...prev, msg]);
    setNewMsg("");
  };

  const isMine = (senderId: string) => senderId === user?.id || senderId === "al-demo";

  return (
    <div className="flex flex-col h-full rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-3.5"
        style={{
          background: "rgba(15,22,41,0.8)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm"
            style={{ background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" }}
          >
            {roomName[0]}
          </div>
          <div>
            <p className="font-semibold text-sm">{roomName}</p>
            <p className="text-xs flex items-center gap-1.5" style={{ color: "#22C55E" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
              {data.alumni.length} members · 3 online
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg hover:bg-white/5 transition-all" style={{ color: "rgba(255,255,255,0.5)" }}>
            <Phone size={16} />
          </button>
          <button className="p-2 rounded-lg hover:bg-white/5 transition-all" style={{ color: "#00D4C8" }}>
            <Video size={16} />
          </button>
          <button className="p-2 rounded-lg hover:bg-white/5 transition-all" style={{ color: "rgba(255,255,255,0.5)" }}>
            <MoreVertical size={16} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto p-4 space-y-3"
        style={{ background: "rgba(10,15,30,0.6)" }}
      >
        {messages.map((msg, i) => {
          const mine = isMine(msg.senderId);
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.03 }}
              className={`flex items-end gap-2 ${mine ? "justify-end" : "justify-start"}`}
            >
              {!mine && (
                <div
                  className={`w-7 h-7 rounded-full bg-gradient-to-br ${getAvatarColor(msg.senderName)} flex items-center justify-center flex-shrink-0 text-white`}
                  style={{ fontSize: "10px", fontWeight: "bold" }}
                >
                  {getInitials(msg.senderName)}
                </div>
              )}
              <div className={`max-w-xs ${mine ? "items-end" : "items-start"} flex flex-col gap-1`}>
                {!mine && (
                  <span className="text-xs px-2" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "Inter, sans-serif" }}>
                    {msg.senderName}
                  </span>
                )}
                <div
                  className="px-4 py-2.5 rounded-2xl text-sm leading-relaxed"
                  style={
                    mine
                      ? {
                          background: "linear-gradient(135deg, #00D4C8, #0084ff)",
                          color: "#0A0F1E",
                          borderBottomRightRadius: "6px",
                          fontWeight: "500",
                        }
                      : {
                          background: "rgba(255,255,255,0.07)",
                          color: "rgba(255,255,255,0.9)",
                          borderBottomLeftRadius: "6px",
                          border: "1px solid rgba(255,255,255,0.06)",
                        }
                  }
                >
                  {msg.content}
                </div>
                <span
                  className="text-xs px-1"
                  style={{ color: "rgba(255,255,255,0.2)", fontSize: "10px" }}
                >
                  {timeAgo(msg.createdAt)}
                </span>
              </div>
            </motion.div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div
        className="px-4 py-3 flex items-center gap-3"
        style={{
          background: "rgba(15,22,41,0.9)",
          backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <button className="p-2 rounded-lg hover:bg-white/5 transition-all" style={{ color: "rgba(255,255,255,0.35)" }}>
          <Paperclip size={16} />
        </button>
        <input
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
          placeholder="Type a message..."
          className="flex-1 bg-transparent outline-none text-sm"
          style={{ color: "rgba(255,255,255,0.9)", fontFamily: "DM Sans, sans-serif" }}
        />
        <button className="p-2 rounded-lg hover:bg-white/5 transition-all" style={{ color: "rgba(255,255,255,0.35)" }}>
          <Smile size={16} />
        </button>
        <button
          onClick={sendMessage}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-105"
          style={
            newMsg.trim()
              ? { background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" }
              : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.25)" }
          }
        >
          <Send size={15} />
        </button>
      </div>
    </div>
  );
}
