"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Headphones, LockKeyhole, Mail, MessageCircle, ShieldCheck, TrendingUp } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    question: "How long does a payout take?",
    answer: "Once your trade is approved and marked processing, payouts are typically completed within 5–30 minutes, provided your payout details are correct.",
  },
  {
    question: "Are there hidden charges?",
    answer: "No. The rate shown is the rate used to calculate your payout. The calculator shows the exact Naira amount before you submit.",
  },
  {
    question: "Which gift cards do you accept?",
    answer: "We support Apple, Amazon, Steam, Google Play, iTunes, Walmart and eBay cards. Availability can change, so check the live rate board before trading.",
  },
  {
    question: "What if my trade is rejected?",
    answer: "A rejected trade means the details could not be verified or the asset was unavailable. Contact support with your reference and we'll help resolve it.",
  },
];

export function TrustSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="support" className="section-shell container-x scroll-mt-20">
      <div className="grid gap-10 border-y border-[var(--border)] py-10 sm:grid-cols-3 sm:gap-6">
        {[
          { icon: ShieldCheck, title: "Transparent rates", text: "One clear buying rate per asset, updated by our desk and reflected instantly." },
          { icon: LockKeyhole, title: "Private by design", text: "Your details are only used to review and settle that trade." },
          { icon: TrendingUp, title: "Accountable history", text: "Every rate change is logged with who made it and when." },
        ].map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="flex gap-4"
          >
            <item.icon size={20} className="mt-0.5 shrink-0 text-[var(--accent)]" />
            <div>
              <h3 className="text-sm font-semibold">{item.title}</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-[var(--muted)]">{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_.8fr] lg:gap-24">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="editorial-kicker">Frequently asked</span>
          <h2 className="editorial-heading mt-5 max-w-lg">
            Good questions, <em>clear answers.</em>
          </h2>
          <div className="mt-10 border-t border-[var(--border)]">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="border-b border-[var(--border)]">
                <button
                  onClick={() => setOpen(open === index ? null : index)}
                  aria-expanded={open === index}
                  className="faq-button"
                >
                  {faq.question}
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-[var(--muted)] transition-transform duration-300 ${open === index ? "rotate-180 text-[var(--accent)]" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-6 pr-10 text-[13px] leading-relaxed text-[var(--muted)]">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative overflow-hidden border border-[var(--border)] p-8 sm:p-10"
          style={{ background: "linear-gradient(150deg, var(--surface-2), transparent 70%)" }}
        >
          <Headphones size={24} className="text-[var(--accent)]" />
          <h3 className="serif mt-6 text-3xl">Need a human?</h3>
          <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-[var(--muted)]">
            Our support desk is ready to help with trade questions, rate checks and verification issues.
          </p>
          <div className="mt-8 space-y-3">
            <a href="mailto:support@azidanexchange.com" className="btn btn-secondary w-full justify-start">
              <Mail size={16} /> support@azidanexchange.com
            </a>
            <a href="https://wa.me/2348012345678" target="_blank" rel="noreferrer" className="btn btn-secondary w-full justify-start">
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </div>
          <p className="mt-6 text-[11px] text-[var(--muted)]">For trade issues, include your reference for a faster reply.</p>
          <Link href="/track" className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold text-[var(--accent)] hover:underline">
            Track an existing trade →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
