"use client";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: number | string;
  suffix?: string;
  prefix?: string;
  displayValue?: string;
  change?: number;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
  index?: number;
  animate?: boolean;
}

export default function KPICard({
  title,
  value,
  suffix = "",
  prefix = "",
  displayValue,
  change,
  icon: Icon,
  iconColor,
  iconBg,
  index = 0,
  animate = true,
}: KPICardProps) {
  const isPositive = (change ?? 0) >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="stat-card"
    >
      {/* Icon */}
      <div className="flex items-center justify-between mb-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center"
          style={{ background: iconBg }}
        >
          <Icon size={20} style={{ color: iconColor }} />
        </div>
        {change !== undefined && (
          <div
            className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full"
            style={
              isPositive
                ? { background: "rgba(34,197,94,0.15)", color: "#22C55E" }
                : { background: "rgba(239,68,68,0.15)", color: "#EF4444" }
            }
          >
            <span>{isPositive ? "↑" : "↓"}</span>
            <span>{Math.abs(change)}%</span>
          </div>
        )}
      </div>

      {/* Value */}
      <div className="mb-1">
        <AnimatedNumber
          value={typeof value === "number" ? value : 0}
          prefix={prefix}
          suffix={suffix}
          displayValue={displayValue || (typeof value === "string" ? value : undefined)}
          animate={animate}
        />
      </div>

      {/* Title */}
      <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "Inter, sans-serif" }}>
        {title}
      </p>
    </motion.div>
  );
}

function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  displayValue,
  animate = true,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  displayValue?: string;
  animate?: boolean;
}) {
  if (displayValue) {
    return (
      <p className="text-3xl font-bold" style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-1px" }}>
        {prefix}{displayValue}{suffix}
      </p>
    );
  }

  return (
    <motion.p
      className="text-3xl font-bold"
      style={{ fontFamily: "Syne, sans-serif", letterSpacing: "-1px" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {prefix}
      <Counter from={0} to={value} />
      {suffix}
    </motion.p>
  );
}

function Counter({ from, to }: { from: number; to: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;
    const start = performance.now();
    const duration = 1200;

    const update = (time: number) => {
      const elapsed = time - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(from + (to - from) * eased);
      node.textContent = current.toLocaleString("en-IN");
      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  }, [from, to]);

  return <span ref={nodeRef}>{from.toLocaleString("en-IN")}</span>;
}
