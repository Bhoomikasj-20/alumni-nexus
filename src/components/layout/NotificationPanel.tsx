"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useUIStore } from "@/store";
import { useAppData } from "@/lib/useAppData";
import { Bell, Check, MessageSquare, Calendar, Briefcase, Book } from "lucide-react";
import { timeAgo } from "@/lib/utils";
import type { NotifType } from "@/types";

const ICONS: Record<NotifType, React.ReactNode> = {
  MESSAGE: <MessageSquare size={14} className="text-blue-400" />,
  MENTORING: <Bell size={14} className="text-purple-400" />,
  EVENT: <Calendar size={14} className="text-teal-400" />,
  JOB: <Briefcase size={14} className="text-amber-400" />,
  NEWSLETTER: <Book size={14} className="text-green-400" />,
  SYSTEM: <Bell size={14} className="text-gray-400" />,
  DONATION: <Check size={14} className="text-pink-400" />,
};

export default function NotificationPanel() {
  const { notificationPanelOpen, toggleNotificationPanel } = useUIStore();
  const { data } = useAppData();
  const notifications = data.notifications;

  return (
    <AnimatePresence>
      {notificationPanelOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            onClick={toggleNotificationPanel}
          />
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed right-4 top-[72px] w-80 z-50 rounded-2xl overflow-hidden"
            style={{
              background: "rgba(15,22,41,0.97)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3 border-b"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              <div className="flex items-center gap-2">
                <Bell size={16} className="text-teal-400" />
                <span className="font-semibold text-sm">Notifications</span>
              </div>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: "rgba(0,212,200,0.15)", color: "#00D4C8" }}
              >
                {notifications.filter((n) => !n.isRead).length} new
              </span>
            </div>

            {/* List */}
            <div className="overflow-y-auto" style={{ maxHeight: "400px" }}>
              {notifications.map((n, i) => (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 px-4 py-3 hover:bg-white/5 cursor-pointer transition-all border-b"
                  style={{ borderColor: "rgba(255,255,255,0.05)" }}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  >
                    {ICONS[n.type]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-medium leading-snug"
                      style={{ color: n.isRead ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.9)" }}
                    >
                      {n.title}
                    </p>
                    <p className="text-xs mt-0.5 leading-snug" style={{ color: "rgba(255,255,255,0.35)" }}>
                      {n.body}
                    </p>
                    <p className="text-xs mt-1" style={{ color: "rgba(0,212,200,0.6)" }}>
                      {timeAgo(n.createdAt)}
                    </p>
                  </div>
                  {!n.isRead && (
                    <div className="w-2 h-2 rounded-full bg-teal-400 flex-shrink-0 mt-1.5" />
                  )}
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-3 text-center">
              <button
                className="text-sm font-medium"
                style={{ color: "#00D4C8" }}
              >
                View all notifications
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
