"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { profile } from "@/lib/data";
import { GlassResumeButton } from "@/components/ui/GlassResumeButton";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TiltPhotoFrame } from "@/components/ui/TiltPhotoFrame";

const HeroCanvas = dynamic(() => import("@/components/canvas/HeroCanvas"), {
  ssr: false,
});

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-start overflow-hidden pt-32 pb-20 lg:items-center lg:pt-28"
    >
      <div aria-hidden className="grid-noise absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-5 lg:gap-8 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-3"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border-strong px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-mint-bright">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint" />
            {profile.availability}
          </p>

          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Hi, I&rsquo;m <span className="text-gradient">{profile.name}</span>
            <br />
            {profile.role}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-muted">
            {profile.hook}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              href="#projects"
              className="group relative items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-background shadow-lg shadow-seagreen/20"
            >
              <span
                className="pointer-events-none absolute inset-0 -z-10 rounded-full"
                style={{ background: "var(--accent-gradient)" }}
              />
              <span className="relative flex items-center gap-2">
                View My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </MagneticButton>

            <GlassResumeButton href={profile.resumeUrl} />
          </div>

          <p className="mt-6 text-xs text-foreground-subtle">
            {profile.location} &middot;{" "}
            <a href={`mailto:${profile.email}`} className="underline-offset-4 hover:underline">
              {profile.email}
            </a>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-lg lg:col-span-2"
        >
          <div
            aria-hidden
            className="absolute inset-8 rounded-full opacity-40 blur-3xl"
            style={{ background: "var(--accent-gradient)" }}
          />
          {/* Ambient 3D mesh sits behind the portrait for depth */}
          <div className="absolute inset-0">
            <HeroCanvas />
          </div>
          <TiltPhotoFrame
            src={profile.avatarUrl}
            name={profile.name}
            className="absolute inset-0 m-auto aspect-[4/5] w-[74%]"
          />
        </motion.div>
      </div>
    </section>
  );
}
