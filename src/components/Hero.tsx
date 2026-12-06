"use client";

import Image from "next/image";
import { Download, ArrowRight, Mail } from "lucide-react";
import { profile, stats } from "@/lib/data";
import { useTypewriterLoop } from "@/lib/useTypewriterLoop";
import { withBasePath } from "@/lib/basePath";
import { Reveal } from "./Reveal";
import { StatCounter } from "./StatCounter";
import { GithubIcon, LinkedinIcon, MediumIcon, HackerrankIcon } from "./icons";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Magnetic } from "./Magnetic";

function SplitName({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <h1
      aria-label={text}
      className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-text-primary sm:text-5xl lg:text-6xl"
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
          <motion.span
            className={`inline-block ${i === words.length - 1 ? "gradient-text" : ""}`}
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
const socialIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  medium: MediumIcon,
  hackerrank: HackerrankIcon,
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const role = useTypewriterLoop(profile.roles);

  return (
    <section id="home" ref={sectionRef} className="relative overflow-hidden">
      <motion.div style={{ y: glowY }} className="pointer-events-none absolute inset-0">
        <div className="hero-glow absolute inset-0" />
      </motion.div>
      <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col-reverse items-center gap-14 px-6 py-16 md:flex-row md:items-center"
      >
        <div className="hero-glow pointer-events-none absolute inset-0" />
        <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />

        <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col-reverse items-center gap-14 px-6 py-16 md:flex-row md:items-center">
          <div className="w-full md:w-3/5">
            <Reveal>
              <p className="mono-label mb-4 text-sm text-secondary">Hi, I&apos;m</p>
            </Reveal>

            <Reveal delay={0.06}>
              <SplitName text={profile.name} />
            </Reveal>

            <Reveal delay={0.12} className="mt-4 h-8">
              <p className="mono-label text-lg text-secondary sm:text-xl">
                {role}
                <span aria-hidden className="animate-pulse text-primary">
                  |
                </span>
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-6">
              <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
                {profile.shortIntro}
              </p>
            </Reveal>

            <Reveal delay={0.24} className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a 
                href={withBasePath(profile.resumeUrl)}
                 download
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                 >
                  Download Resume <Download size={15} />
                </a>
              </Magnetic>
              <Magnetic>
                <a 
                href="#projects"
              className="glow-border inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-text-primary"
            >
                  View Projects <ArrowRight size={15} />
                  </a>
              </Magnetic>
              <a
                href="#contact"
                className="glow-border inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-text-primary"
              >
                Contact Me <Mail size={15} />
              </a>
            </Reveal>

            <Reveal delay={0.3} className="mt-8 flex items-center gap-3">
              {profile.social.map((s) => {
                const Icon = socialIcons[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="glow-border flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-secondary"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </Reveal>

            <Reveal delay={0.36} className="mt-12 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-bold text-text-primary sm:text-3xl">
                    <StatCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.1} className="w-48 shrink-0 md:w-72">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-square overflow-hidden rounded-3xl p-[2px]"
            >
              <span aria-hidden className="avatar-ring absolute -inset-1/2" />
              <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-surface">
                <Image
                  src={withBasePath(profile.avatarUrl)}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  sizes="288px"
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
