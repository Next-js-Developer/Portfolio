"use client";

import { Download } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

export function GlassResumeButton({ href }: { href: string }) {
  return (
    <MagneticButton
      href={href}
      className="group glass animate-pulse-glow relative overflow-hidden rounded-full px-6 py-3 text-sm font-medium text-foreground"
    >
      <span className="relative z-10 flex items-center gap-2">
        <Download className="h-4 w-4 text-mint-bright transition-transform group-hover:-translate-y-0.5" />
        Download Resume (PDF)
      </span>
      <span className="pointer-events-none absolute inset-0 -z-0 bg-gradient-to-r from-seagreen/0 via-mint/10 to-teal/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </MagneticButton>
  );
}
