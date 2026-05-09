"use client";
import { motion } from "framer-motion";
import { Plus, Heart, TrendingUp, Users } from "lucide-react";
import { useAppData } from "@/lib/useAppData";
import { formatDate, formatNumber } from "@/lib/utils";
import { useState } from "react";

export default function FundraisingPage() {
  const { data } = useAppData();
  const fundraisers = data.fundraisers;
  const [donating, setDonating] = useState<string | null>(null);
  const [amount, setAmount] = useState("500");

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>Fundraising</h1>
          <p className="mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
            Support scholarships, infrastructure, and research through community giving
          </p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Create Campaign
        </button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Raised", value: "₹2.85Cr", icon: <TrendingUp size={18} />, color: "#22C55E" },
          { label: "Active Campaigns", value: "2", icon: <Heart size={18} />, color: "#EC4899" },
          { label: "Total Donors", value: "441", icon: <Users size={18} />, color: "#00D4C8" },
        ].map(({ label, value, icon, color }) => (
          <div key={label} className="p-4 rounded-xl text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="flex justify-center mb-2" style={{ color }}>{icon}</div>
            <p className="text-xl font-extrabold" style={{ fontFamily: "Syne, sans-serif" }}>{value}</p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Campaigns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {fundraisers.map((campaign, i) => {
          const progress = Math.min((campaign.raisedAmount / campaign.targetAmount) * 100, 100);
          return (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="p-6 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              {/* Status Badge */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full"
                  style={
                    campaign.status === "ACTIVE"
                      ? { background: "rgba(34,197,94,0.15)", color: "#22C55E" }
                      : { background: "rgba(59,130,246,0.15)", color: "#60a5fa" }
                  }
                >
                  {campaign.status}
                </span>
                {campaign.deadline && (
                  <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                    Ends {formatDate(campaign.deadline)}
                  </span>
                )}
              </div>

              <h3 className="font-bold text-lg mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
                {campaign.title}
              </h3>
              <p className="text-sm mb-5 leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                {campaign.description}
              </p>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-bold text-lg" style={{ color: "#00D4C8" }}>
                    ₹{formatNumber(campaign.raisedAmount)}
                  </span>
                  <span style={{ color: "rgba(255,255,255,0.4)" }}>
                    of ₹{formatNumber(campaign.targetAmount)} goal
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: progress >= 100 ? "linear-gradient(90deg, #22C55E, #4ade80)" : "linear-gradient(90deg, #00D4C8, #0084ff)" }}
                  />
                </div>
                <div className="flex justify-between text-xs mt-1">
                  <span className="font-semibold" style={{ color: progress >= 100 ? "#22C55E" : "#00D4C8" }}>
                    {progress.toFixed(0)}% funded
                  </span>
                  <span style={{ color: "rgba(255,255,255,0.3)" }}>
                    {campaign.donorCount} donors
                  </span>
                </div>
              </div>

              {/* Donate */}
              {campaign.status === "ACTIVE" && (
                <>
                  {donating === campaign.id ? (
                    <div className="flex gap-2">
                      <div className="flex gap-1.5">
                        {["100", "500", "1000", "5000"].map((preset) => (
                          <button
                            key={preset}
                            onClick={() => setAmount(preset)}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all"
                            style={amount === preset ? { background: "rgba(0,212,200,0.2)", color: "#00D4C8" } : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }}
                          >
                            ₹{preset}
                          </button>
                        ))}
                      </div>
                      <button
                        className="flex-1 py-2 rounded-xl text-sm font-semibold"
                        style={{ background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" }}
                      >
                        Donate ₹{Number(amount).toLocaleString()}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDonating(campaign.id)}
                      className="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                      style={{ background: "linear-gradient(135deg, #00D4C8, #0084ff)", color: "#0A0F1E" }}
                    >
                      <Heart size={15} /> Donate Now
                    </button>
                  )}
                </>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
