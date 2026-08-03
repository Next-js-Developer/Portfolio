"use client";

import { useState, type FormEvent } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { profile } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GlassResumeButton } from "@/components/ui/GlassResumeButton";

type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <section id="contact" className="relative py-28">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Let's build something high-impact"
        description="Open to full-time roles and freelance engagements. Reach out directly, or use the form below."
      />

      <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 px-6 lg:grid-cols-5 lg:px-8">
        <RevealOnScroll className="lg:col-span-2">
          <div className="glass flex h-full flex-col justify-between gap-8 rounded-3xl p-7">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Prefer email?</h3>
              <p className="mt-2 text-sm text-foreground-muted">
                I usually reply within a day or two.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-4 inline-block text-mint-bright underline-offset-4 hover:underline"
              >
                {profile.email}
              </a>
            </div>
            <div>
              <p className="text-sm text-foreground-muted">Or grab the full picture:</p>
              <div className="mt-3">
                <GlassResumeButton href={profile.resumeUrl} />
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.08} className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="glass flex flex-col gap-4 rounded-3xl p-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                name="name"
                required
                placeholder="Your name"
                className="rounded-xl border border-border bg-background-elevated px-4 py-3 text-sm text-foreground placeholder:text-foreground-subtle focus:border-mint focus:outline-none"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Your email"
                className="rounded-xl border border-border bg-background-elevated px-4 py-3 text-sm text-foreground placeholder:text-foreground-subtle focus:border-mint focus:outline-none"
              />
            </div>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell me about your project or role..."
              className="resize-none rounded-xl border border-border bg-background-elevated px-4 py-3 text-sm text-foreground placeholder:text-foreground-subtle focus:border-mint focus:outline-none"
            />

            <div className="flex items-center justify-between gap-4">
              <MagneticButton
                type="submit"
                disabled={status === "sending"}
                className="relative items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-background disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span
                  className="pointer-events-none absolute inset-0 -z-10 rounded-full"
                  style={{ background: "var(--accent-gradient)" }}
                />
                {status === "sending" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                Send Message
              </MagneticButton>

              {status === "success" && (
                <span className="flex items-center gap-1.5 text-sm text-mint-bright">
                  <CheckCircle2 className="h-4 w-4" /> Sent — thanks!
                </span>
              )}
              {status === "error" && (
                <span className="flex items-center gap-1.5 text-sm text-red-400">
                  <AlertCircle className="h-4 w-4" /> {errorMessage}
                </span>
              )}
            </div>
          </form>
        </RevealOnScroll>
      </div>
    </section>
  );
}
