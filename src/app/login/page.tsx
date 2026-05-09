"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Zap, ArrowRight, GraduationCap, Users, Shield } from "lucide-react";
import { useAuthStore } from "@/store";
import type { Role } from "@/types";

const DEMO_ROLES: { role: Role; label: string; desc: string; icon: React.ReactNode; color: string }[] = [
  {
    role: "STUDENT",
    label: "Student",
    desc: "Browse alumni & mentoring",
    icon: <GraduationCap size={18} />,
    color: "#00D4C8",
  },
  {
    role: "ALUMNI",
    label: "Alumni",
    desc: "Full alumni dashboard",
    icon: <Users size={18} />,
    color: "#F5A623",
  },
  {
    role: "ADMIN",
    label: "Admin",
    desc: "Institution admin panel",
    icon: <Shield size={18} />,
    color: "#7C3AED",
  },
];

export default function LoginPage() {
  const [email, setEmail] = useState("priya@alumninexus.io");
  const [password, setPassword] = useState("demo123");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role>("ALUMNI");
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const router = useRouter();

  const handleLogin = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    login(selectedRole);
    setLoading(false);
    router.push("/dashboard");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "var(--color-bg-primary)" }}
    >
      {/* Noise overlay */}
      <div className="noise-overlay" />
      <div className="mesh-bg" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl" style={{ background: "#00D4C8" }} />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl" style={{ background: "#7C3AED" }} />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        <div
          className="rounded-3xl p-8"
          style={{
            background: "rgba(15,22,41,0.9)",
            backdropFilter: "blur(30px)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
          }}
        >
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #00D4C8, #0084ff)" }}
            >
              <Zap size={17} className="text-[#0A0F1E]" fill="currentColor" />
            </div>
            <span className="font-bold text-xl" style={{ fontFamily: "Syne, sans-serif" }}>
              Alumni<span className="text-gradient-teal">Nexus</span>
            </span>
          </div>

          <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
            Welcome back
          </h1>
          <p className="text-sm mb-8" style={{ color: "rgba(255,255,255,0.45)" }}>
            Sign in to your AlumniNexus account
          </p>

          {/* Demo Role Selector */}
          <div className="mb-6">
            <p className="text-xs font-semibold mb-3 uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "Inter, sans-serif" }}>
              Demo: Select Role
            </p>
            <div className="grid grid-cols-3 gap-2">
              {DEMO_ROLES.map(({ role, label, desc, icon, color }) => (
                <button
                  key={role}
                  onClick={() => setSelectedRole(role)}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all"
                  style={
                    selectedRole === role
                      ? {
                          background: `${color}18`,
                          border: `1px solid ${color}50`,
                          color: color,
                        }
                      : {
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "rgba(255,255,255,0.5)",
                        }
                  }
                >
                  {icon}
                  <span className="text-xs font-semibold">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="text-xs font-semibold mb-2 block" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "Inter, sans-serif" }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-dark"
              placeholder="you@institution.edu"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="text-xs font-semibold mb-2 block" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "Inter, sans-serif" }}>
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-dark pr-10"
                placeholder="••••••••"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            <div className="flex justify-end mt-2">
              <a href="#" className="text-xs hover:text-white transition-colors" style={{ color: "#00D4C8" }}>
                Forgot password?
              </a>
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full btn-primary py-3.5 rounded-xl flex items-center justify-center gap-2 text-base"
          >
            {loading ? (
              <div className="w-5 h-5 rounded-full border-2 border-[#0A0F1E] border-t-transparent animate-spin" />
            ) : (
              <>
                Sign In as {selectedRole}
                <ArrowRight size={18} />
              </>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>OR</span>
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
          </div>

          {/* OAuth */}
          <div className="grid grid-cols-2 gap-3">
            {["Google", "LinkedIn"].map((provider) => (
              <button
                key={provider}
                onClick={handleLogin}
                className="py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-white/8 flex items-center justify-center gap-2"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}
              >
                {provider === "Google" ? "🇬" : "🔗"} {provider}
              </button>
            ))}
          </div>

          <p className="text-center text-sm mt-6" style={{ color: "rgba(255,255,255,0.4)" }}>
            Don&apos;t have an account?{" "}
            <a href="#" className="font-semibold hover:text-white transition-colors" style={{ color: "#00D4C8" }}>
              Register your institution
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
