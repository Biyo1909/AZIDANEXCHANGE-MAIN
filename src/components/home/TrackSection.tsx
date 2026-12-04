"use client";

import { motion } from "framer-motion";
import { ArrowRight, Activity } from "lucide-react";
import Link from "next/link";
import { TradeTracker } from "@/components/TradeTracker";

export function TrackSection() {
  return (
    <section id="track" className="section-shell scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-soft)]/50">
      <div className="container-x grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:items-start lg:gap-24">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
          <span className="editorial-kicker"><Activity size={13} /> Trade tracking</span>
          <h2 className="editorial-heading mt-5 max-w-md">
            Always know where <em>your trade stands.</em>
          </h2>
          <p className="editorial-lead mt-5">
            Every trade moves through a visible pipeline. Enter the reference from your confirmation screen — no account
            required.
          </p>
          <div className="mt-9 space-y-4">
            {[
              ["Pending", "Received and awaiting desk review"],
              ["Processing", "Verification and payout preparation"],
              ["Paid", "Naira sent to your payout details"],
            ].map(([label, text]) => (
              <div key={label} className="flex items-start gap-4">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <p className="text-[13px]"><strong className="font-semibold">{label}</strong> <span className="text-[var(--muted)]">— {text}</span></p>
              </div>
            ))}
          </div>
          <Link
            href="/track"
            className="mt-10 inline-flex items-center gap-2 border-b border-[var(--border-strong)] pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] transition hover:border-[var(--accent)]"
          >
            Open full tracker <ArrowRight size={13} />
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="panel p-6 sm:p-9">
          <TradeTracker />
        </motion.div>
      </div>
    </section>
  );
}
