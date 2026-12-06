"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import type { TimelineItem } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Timeline({ items }: { items: TimelineItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div ref={ref} className="relative pl-6">
      <div className="absolute left-0 top-0 h-full w-0.5 bg-primary/20" />
      <motion.div
        style={{ scaleY }}
        className="absolute left-0 top-0 h-full w-0.5 origin-top bg-gradient-to-b from-secondary to-primary"
      />
      <ol className="flex flex-col gap-8">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06} y={12} x={-12}>
            <li className="relative">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-secondary bg-background"
              />
              <p className="font-display text-base font-semibold text-text-primary">{item.title}</p>
              <p className="mono-label mt-1 text-xs text-secondary">
                {item.org}
                {item.period ? ` · ${item.period}` : ""}
              </p>
              <ul className="mt-2 space-y-0.5">
                {item.details.map((d) => (
                  <li key={d} className="text-sm text-text-secondary">{d}</li>
                ))}
              </ul>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}