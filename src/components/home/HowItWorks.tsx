"use client";

import { motion } from "framer-motion";

const steps = [
  { number: "01", title: "Choose your asset", text: "Pick a supported crypto or gift card from the live rate board." },
  { number: "02", title: "See your payout", text: "Enter your amount and know exactly what you'll receive in Naira." },
  { number: "03", title: "Submit your trade", text: "Share your contact and payout details. A human reviews every trade." },
  { number: "04", title: "Get paid", text: "Track Pending → Processing → Paid and receive Naira in your account." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-shell container-x scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
      >
        <div>
          <span className="editorial-kicker">Simple by design</span>
          <h2 className="editorial-heading mt-5 max-w-xl">
            Four steps from asset <em>to Naira.</em>
          </h2>
        </div>
        <p className="editorial-lead max-w-sm">
          No confusing forms, no hidden deductions — a clear process built for speed and accountability.
        </p>
      </motion.div>

      <div className="relative mt-16 grid gap-12 md:grid-cols-4 md:gap-8">
        <div className="absolute left-0 right-0 top-[3px] hidden h-px bg-[var(--border)] md:block" />
        {steps.map((step, index) => (
          <motion.article
            key={step.number}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <span className="step-number">{step.number}</span>
            <span className="absolute left-[2px] top-[1px] hidden h-2 w-2 rounded-full bg-[var(--accent)] md:block" />
            <h3 className="mt-7 font-semibold text-[15px]">{step.title}</h3>
            <p className="mt-3 max-w-[230px] text-[12px] leading-relaxed text-[var(--muted)]">{step.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
