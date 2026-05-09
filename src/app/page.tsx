"use client";
import { motion, useInView } from "framer-motion";
import type { Variants } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles, Users, Calendar, Briefcase, MessageSquare, BarChart3, Star, Brain, Zap, ChevronRight } from "lucide-react";

const fadeUp: Variants = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };
const stagger: Variants = { show: { transition: { staggerChildren: 0.1 } } };

function Section({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section ref={ref} variants={stagger} initial="hidden" animate={inView ? "show" : "hidden"} className={className} style={style}>
      {children}
    </motion.section>
  );
}

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const dur = 1400;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const p = Math.min((timestamp - start) / dur, 1);
      setVal(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

const FEATURES = [
  { icon: Brain, title: "AI Resume Scoring", desc: "Get instant AI-powered feedback and a ranked score for your resume against industry benchmarks.", color: "#00D4C8" },
  { icon: Users, title: "Smart Mentoring", desc: "Match with verified alumni mentors based on your career goals, skills, and interests.", color: "#7C3AED" },
  { icon: Calendar, title: "Event Management", desc: "Discover and RSVP to exclusive webinars, reunions, and networking events.", color: "#F5A623" },
  { icon: Briefcase, title: "Job Board", desc: "Access alumni-posted exclusive opportunities with smart skill-match filtering.", color: "#22C55E" },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Institutions get deep insights into engagement, geography, and cohort data.", color: "#3B82F6" },
  { icon: MessageSquare, title: "Real-Time Chat", desc: "Group rooms by batch, branch, and industry with direct messaging.", color: "#EC4899" },
];

const STEPS = [
  { n: "01", title: "Register & Upload Resume", desc: "Create your profile, upload your resume, and verify your alumni status in minutes." },
  { n: "02", title: "Get AI Score & Rank", desc: "Our AI analyzes your resume, scores it against peers, and suggests improvements." },
  { n: "03", title: "Connect & Grow", desc: "Get matched with mentors, discover jobs, and engage with your alumni network." },
];

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen" style={{ background: "#0A0F1E" }}>
      <div className="noise" />
      <div className="mesh-bg" />

      {/* ── NAVBAR ── */}
      <nav className="glass fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", borderTop: "none", borderLeft: "none", borderRight: "none", background: "rgba(10,15,30,0.85)" }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#00D4C8,#0084ff)" }}>
            <Zap size={16} className="text-[#0A0F1E]" fill="currentColor" />
          </div>
          <span className="text-lg font-bold font-syne tracking-tight">Alumni<span className="text-teal">Nexus</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
          {["Home","Alumni","Events","Jobs","Mentoring"].map(l => (
            <a key={l} href="#" className="hover:text-white transition-colors duration-200">{l}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-ghost text-sm py-2 px-5" onClick={() => router.push("/login")}>Login</button>
          <button className="btn-primary text-sm py-2 px-5" onClick={() => router.push("/login")}>Join Network <ChevronRight size={14} /></button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center px-6 md:px-16 pt-24 overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-40" />
        {/* Orb */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] md:flex hidden items-center justify-center pointer-events-none" style={{ right: "4%" }}>
          <div className="animate-orb relative w-full h-full">
            {/* Core */}
            <div className="absolute inset-[20%] rounded-full" style={{ background: "radial-gradient(circle at 35% 35%, rgba(120,220,255,0.9) 0%, rgba(0,212,200,0.7) 30%, rgba(0,100,200,0.5) 60%, rgba(10,15,30,0.2) 100%)", boxShadow: "0 0 80px rgba(0,212,200,0.5), 0 0 160px rgba(0,132,255,0.3), inset 0 0 60px rgba(255,255,255,0.1)" }} />
            {/* Ring 1 */}
            <div className="animate-ring absolute inset-[5%] rounded-full" style={{ border: "1px solid rgba(0,212,200,0.2)", boxShadow: "0 0 20px rgba(0,212,200,0.1)" }} />
            {/* Ring 2 */}
            <div className="animate-ring-r absolute inset-0 rounded-full" style={{ border: "1px dashed rgba(0,212,200,0.12)" }} />
            {/* Glow halo */}
            <div className="absolute inset-[15%] rounded-full" style={{ background: "radial-gradient(circle, rgba(0,212,200,0.15) 0%, transparent 70%)", filter: "blur(20px)" }} />
            {/* Floating dots */}
            {[{t:"12%",l:"18%",s:8,c:"#00D4C8"},{t:"75%",l:"10%",s:6,c:"#7C3AED"},{t:"20%",l:"78%",s:5,c:"#F5A623"},{t:"65%",l:"72%",s:7,c:"#00D4C8"}].map((d,i) => (
              <motion.div key={i} animate={{ y: [0,-10,0], opacity:[0.6,1,0.6] }} transition={{ duration: 3+i, repeat: Infinity, delay: i*0.7 }} className="absolute rounded-full" style={{ top: d.t, left: d.l, width: d.s, height: d.s, background: d.c, boxShadow: `0 0 10px ${d.c}` }} />
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-2xl">
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="mb-5">
            <span className="tag"><span className="tag-dot" />Smart Education | SIH25042</span>
          </motion.div>
          <motion.h1 variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-bold font-syne leading-[1.05] tracking-tight mb-6">
            Your alumni<br />network.<br /><span className="text-teal">Revitalized.</span>
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.2 }} className="text-base md:text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "rgba(255,255,255,0.6)" }}>
            AlumniNexus is the premier platform for your community. Connect with peers, discover exclusive opportunities, and grow your career with AI-powered resume scoring.
          </motion.p>
          <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.3 }} className="flex flex-wrap items-center gap-3 mb-8">
            <button className="btn-primary py-3 px-7 text-base" onClick={() => router.push("/login")}>Join Network <ChevronRight size={16} /></button>
            <button className="btn-ghost py-3 px-7 text-base" onClick={() => router.push("/login")}>View Directory <ChevronRight size={16} /></button>
          </motion.div>
          <motion.p variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.4 }} className="text-sm flex items-center gap-2" style={{ color: "rgba(255,255,255,0.35)" }}>
            <Users size={14} style={{ color: "#00D4C8" }} /> Connect with over 10,000 alumni globally
          </motion.p>
        </div>
      </section>

      {/* ── AI NETWORK ── */}
      <Section className="py-28 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div variants={fadeUp} className="mb-4">
              <span className="tag"><span className="tag-dot" />Network | AI-powered</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold font-syne leading-tight mb-8">
              Your community,<br /><span className="text-teal">intelligently</span><br />connected.
            </motion.h2>
            <motion.div variants={stagger} className="flex flex-wrap gap-2">
              {["Smart Matching","Global Directory","Exclusive Events"].map(p => (
                <motion.span key={p} variants={fadeUp} className="px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(0,212,200,0.08)", border: "1px solid rgba(0,212,200,0.2)", color: "#00D4C8" }}>{p}</motion.span>
              ))}
            </motion.div>
          </div>
          <motion.div variants={fadeUp} className="space-y-4">
            {[
              { label: "Top Mentors", items: ["Priya Sharma — Google SWE", "Arjun Mehta — CTO @ FinFlow"], color: "#00D4C8" },
              { label: "Job Matches", items: ["Senior Engineer · Google · ₹45-80L", "ML Research · DeepMind · £120K"], color: "#F5A623" },
              { label: "Upcoming Events", items: ["Tech Career Summit — Feb 20", "Alumni Reunion 2025 — Mar 15"], color: "#7C3AED" },
            ].map((card, i) => (
              <motion.div key={card.label} variants={fadeUp} transition={{ delay: i * 0.12 }} className="glass-card p-5">
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: card.color, fontFamily: "DM Sans" }}>{card.label}</p>
                {card.items.map(item => (
                  <div key={item} className="flex items-center gap-2 py-1.5">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: card.color }} />
                    <span className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>{item}</span>
                  </div>
                ))}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      <div className="section-divider mx-16" />

      {/* ── STATS ── */}
      <Section className="py-20 px-6 md:px-16">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: 5200, s: "+", label: "Alumni Connected" },
            { n: 48, s: "", label: "Colleges" },
            { n: 1800, s: "+", label: "Mentoring Sessions" },
            { n: 320, s: "+", label: "Jobs Posted" },
          ].map(({ n, s, label }) => (
            <motion.div key={label} variants={fadeUp}>
              <p className="text-4xl md:text-5xl font-extrabold font-syne mb-1 text-teal">
                <CountUp target={n} suffix={s} />
              </p>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>{label}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <div className="section-divider mx-16" />

      {/* ── FEATURES ── */}
      <Section className="py-28 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "#00D4C8", fontFamily: "DM Sans" }}>Platform Features</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold font-syne">Everything you need.</motion.h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <motion.div key={f.title} variants={fadeUp} transition={{ delay: i * 0.07 }} className="glass-card p-6">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: `${f.color}18` }}>
                  <f.icon size={20} style={{ color: f.color }} />
                </div>
                <h3 className="font-bold text-base mb-2 font-syne">{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── HOW IT WORKS ── */}
      <Section className="py-28 px-6 md:px-16" style={{ background: "rgba(255,255,255,0.015)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "#F5A623", fontFamily: "DM Sans" }}>How It Works</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold font-syne">Three steps to<br />your network.</motion.h2>
          </div>
          <div className="relative grid md:grid-cols-3 gap-8">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-10 left-[20%] right-[20%] h-px" style={{ borderTop: "2px dashed rgba(0,212,200,0.2)" }} />
            {STEPS.map((step, i) => (
              <motion.div key={step.n} variants={fadeUp} transition={{ delay: i * 0.12 }} className="relative text-center">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 font-bold font-syne text-lg" style={{ background: "linear-gradient(135deg, rgba(0,212,200,0.15), rgba(0,132,255,0.1))", border: "1px solid rgba(0,212,200,0.25)", color: "#00D4C8" }}>
                  {step.n}
                </div>
                <h3 className="font-bold text-base mb-2 font-syne">{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CTA BANNER ── */}
      <Section className="py-28 px-6 md:px-16">
        <motion.div variants={fadeUp} className="max-w-3xl mx-auto text-center relative overflow-hidden rounded-3xl p-16" style={{ background: "linear-gradient(135deg, rgba(0,212,200,0.08), rgba(124,58,237,0.08))", border: "1px solid rgba(0,212,200,0.2)" }}>
          <div className="absolute inset-0 rounded-3xl" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(0,212,200,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
          <div className="animate-glow absolute inset-0 rounded-3xl pointer-events-none" />
          <div className="relative z-10">
            <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: "#00D4C8", fontFamily: "DM Sans" }}>Get Started Today</p>
            <h2 className="text-4xl md:text-5xl font-bold font-syne mb-5">Ready to reconnect?</h2>
            <p className="text-base mb-8 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.55)" }}>
              Join thousands of alumni already using AlumniNexus. Set up your institution in under 10 minutes.
            </p>
            <button className="btn-teal py-3.5 px-10 text-base" onClick={() => router.push("/login")}>
              Join Network <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>
      </Section>

      {/* ── FOOTER ── */}
      <footer className="border-t py-12 px-6 md:px-16" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#00D4C8,#0084ff)" }}>
                <Zap size={13} className="text-[#0A0F1E]" fill="currentColor" />
              </div>
              <span className="font-bold font-syne">Alumni<span className="text-teal">Nexus</span></span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>
              Built for SKILL SPRINT 24hrs Hackathon<br />Government of Jharkhand | Theme: Smart Education<br />Problem Statement: SIH25042
            </p>
          </div>
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            {[
              { title: "Platform", links: ["Alumni", "Events", "Jobs", "Mentoring"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
              { title: "Support", links: ["Help Center", "Privacy", "Terms", "Contact"] },
            ].map(col => (
              <div key={col.title}>
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "DM Sans" }}>{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map(l => (
                    <li key={l}><a href="#" className="text-sm hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.45)" }}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="max-w-6xl mx-auto border-t mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>© 2025 AlumniNexus. SIH25042.</p>
          <div className="flex items-center gap-2">
            {[Star, Sparkles].map((Icon, i) => (
              <Icon key={i} size={13} style={{ color: "rgba(255,255,255,0.2)" }} />
            ))}
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>SKILL SPRINT Hackathon · Smart Education</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
