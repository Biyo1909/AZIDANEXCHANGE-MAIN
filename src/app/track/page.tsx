"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Activity, ArrowLeft, ShieldCheck, Moon, Sun } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SiteFooter } from "@/components/home/SiteFooter";
import { TradeTracker } from "@/components/TradeTracker";
import { useApp } from "@/components/providers";

function TrackerContent() {
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference") || "";
  const { theme, toggleTheme } = useApp();

  return (
    <div className="experience flex min-h-screen flex-col">
      <header className="border-b border-[var(--border)] bg-[var(--bg)]/70 backdrop-blur-xl">
        <div className="container-x flex h-[76px] items-center justify-between">
          <BrandMark />
          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link href="/" className="btn btn-secondary px-5 text-xs">
              <ArrowLeft size={14} /> Home
            </Link>
          </div>
        </div>
      </header>

      <main className="section-shell container-x flex-1">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="mx-auto max-w-3xl">
          <span className="editorial-kicker"><Activity size={13} /> Trade status</span>
          <h1 className="editorial-heading mt-5">Track your trade.</h1>
          <p className="editorial-lead mt-5">
            Enter the reference from your confirmation screen to see where your trade is in the pipeline.
          </p>
          <div className="panel mt-12 p-6 sm:p-9">
            <TradeTracker initialReference={reference} />
          </div>
          <p className="mt-7 flex items-center gap-2 text-[11px] text-[var(--muted)]">
            <ShieldCheck size={14} className="text-[var(--accent)]" /> Tracking is public but shows no personal or payout details.
          </p>
        </motion.div>
      </main>
      <SiteFooter />
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="experience min-h-screen bg-[var(--bg)]" />}>
      <TrackerContent />
    </Suspense>
  );
}
