import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-soft)]">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <BrandMark />
            <p className="mt-6 max-w-xs text-[12px] leading-relaxed text-[var(--muted)]">
              A private exchange desk for Nigerians selling crypto and gift cards for Naira.
            </p>
            <p className="mt-5 text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
              Private · Transparent · Accountable
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--text)]">Trade</p>
            <ul className="mt-5 space-y-3 text-[12px] text-[var(--muted)]">
              <li><a href="#rates" className="transition hover:text-[var(--accent)]">Live rates</a></li>
              <li><a href="#calculator" className="transition hover:text-[var(--accent)]">Payout calculator</a></li>
              <li><a href="#how-it-works" className="transition hover:text-[var(--accent)]">How it works</a></li>
              <li><Link href="/track" className="transition hover:text-[var(--accent)]">Track trade</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--text)]">Support</p>
            <ul className="mt-5 space-y-3 text-[12px] text-[var(--muted)]">
              <li><a href="#support" className="transition hover:text-[var(--accent)]">Contact us</a></li>
              <li><a href="#support" className="transition hover:text-[var(--accent)]">FAQs</a></li>
              <li><a href="mailto:support@azidanexchange.com" className="transition hover:text-[var(--accent)]">Email support</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--text)]">Desk access</p>
            <p className="mt-5 text-[12px] leading-relaxed text-[var(--muted)]">Authorised personnel only.</p>
            <Link href="/admin" className="btn btn-secondary mt-5 px-5 py-2 text-[11px]">
              Admin console <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-[var(--border)] pt-7 text-[11px] text-[var(--muted)] sm:flex-row">
          <span>© {new Date().getFullYear()} AZIDAN EXCHANGE. All rights reserved.</span>
          <span className="font-mono tracking-wider">BUILT FOR NIGERIA</span>
        </div>
      </div>
    </footer>
  );
}
