"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowLeft, ArrowRight, Bell, Moon, Sun, UserRound, X } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { naira } from "@/lib/format";
import type { Announcement, Asset, AssetKind } from "@/lib/types";

type Palette = {
  bg: string;
  bg2: string;
  accent: string;
  accent2: string;
  glow: string;
  glyph: string;
};

const PALETTES: Record<string, Palette> = {
  BTC: { bg: "#2d1808", bg2: "#0a0604", accent: "#f2ad55", accent2: "#8a571e", glow: "rgba(242,173,85,.3)", glyph: "₿" },
  ETH: { bg: "#171433", bg2: "#080715", accent: "#aaa6f6", accent2: "#4c4494", glow: "rgba(170,166,246,.3)", glyph: "Ξ" },
  USDT: { bg: "#062820", bg2: "#040f0d", accent: "#6cd9ba", accent2: "#1d6d58", glow: "rgba(108,217,186,.28)", glyph: "₮" },
  SOL: { bg: "#2b0f2c", bg2: "#100713", accent: "#da91ec", accent2: "#6d2e79", glow: "rgba(218,145,236,.28)", glyph: "◎" },
  BNB: { bg: "#2d2205", bg2: "#0c0903", accent: "#f2c454", accent2: "#8a6a1c", glow: "rgba(242,196,84,.28)", glyph: "◆" },
  XRP: { bg: "#101a26", bg2: "#05090e", accent: "#b9c9d9", accent2: "#4a5c6e", glow: "rgba(185,201,217,.26)", glyph: "X" },
  APPLE: { bg: "#3b0e19", bg2: "#16060b", accent: "#f38ea2", accent2: "#8a263e", glow: "rgba(243,142,162,.3)", glyph: "A" },
  AMAZON: { bg: "#2d1a06", bg2: "#0f0904", accent: "#f4b660", accent2: "#8a5a1f", glow: "rgba(244,182,96,.28)", glyph: "a" },
  STEAM: { bg: "#0b202c", bg2: "#040c11", accent: "#7fc6ea", accent2: "#24566e", glow: "rgba(127,198,234,.28)", glyph: "S" },
  GOOGLEPLAY: { bg: "#0d1830", bg2: "#040812", accent: "#8fa9ee", accent2: "#2d4d94", glow: "rgba(143,169,238,.28)", glyph: "▶" },
};

const DEFAULT_PALETTE: Palette = {
  bg: "#1a1922",
  bg2: "#09090e",
  accent: "#d8b78a",
  accent2: "#6b5a44",
  glow: "rgba(216,183,138,.28)",
  glyph: "₦",
};

function paletteFor(code: string): Palette {
  return PALETTES[code] ?? { ...DEFAULT_PALETTE, glyph: code.slice(0, 1) || "₦" };
}

const FALLBACK: Asset[] = [
  { id: -1, kind: "crypto", code: "BTC", name: "Bitcoin", network: "Bitcoin", unit_label: "BTC", icon_key: "BTC", buy_rate: 14850000, is_active: 1, min_amount: 0.001, sort_order: 0, created_at: "", updated_at: "" },
  { id: -2, kind: "crypto", code: "ETH", name: "Ethereum", network: "ERC-20", unit_label: "ETH", icon_key: "ETH", buy_rate: 585000, is_active: 1, min_amount: 0.01, sort_order: 1, created_at: "", updated_at: "" },
  { id: -3, kind: "crypto", code: "USDT", name: "Tether", network: "TRC-20", unit_label: "USDT", icon_key: "USDT", buy_rate: 1520, is_active: 1, min_amount: 10, sort_order: 2, created_at: "", updated_at: "" },
  { id: -4, kind: "crypto", code: "SOL", name: "Solana", network: "Solana", unit_label: "SOL", icon_key: "SOL", buy_rate: 26500, is_active: 1, min_amount: 0.1, sort_order: 3, created_at: "", updated_at: "" },
  { id: -5, kind: "gift_card", code: "APPLE", name: "Apple Gift Card", network: "USD face value", unit_label: "$1 face value", icon_key: "APPLE", buy_rate: 1480, is_active: 1, min_amount: 10, sort_order: 4, created_at: "", updated_at: "" },
];

const PREFERRED = ["BTC", "ETH", "USDT", "SOL", "APPLE", "AMAZON", "BNB", "STEAM"];

const NAV_LINKS = [
  { label: "The desk", href: "#rates" },
  { label: "Calculator", href: "#calculator" },
  { label: "Process", href: "#how-it-works" },
  { label: "Track", href: "#track" },
  { label: "Support", href: "#support" },
];

export function Hero({
  assets,
  announcements,
  onStartTrade,
  theme,
  toggleTheme,
}: {
  assets: Asset[];
  announcements: Announcement[];
  onStartTrade: (kind?: AssetKind, assetId?: number) => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [manualTick, setManualTick] = useState(0);
  const [noticesOpen, setNoticesOpen] = useState(false);

  const featured = useMemo(() => {
    const pool = assets.filter((asset) => asset.is_active);
    if (!pool.length) return FALLBACK;
    const preferred = PREFERRED.map((code) => pool.find((asset) => asset.code === code)).filter(
      (asset): asset is Asset => Boolean(asset),
    );
    const rest = pool.filter((asset) => !preferred.some((item) => item.id === asset.id));
    return [...preferred, ...rest].slice(0, 5);
  }, [assets]);

  useEffect(() => {
    setIndex((current) => (current >= featured.length ? 0 : current));
  }, [featured.length]);

  // Auto-advance the showcase every 3 seconds. `manualTick` restarts the
  // timer whenever someone uses an arrow or a pill, so a click never results
  // in an immediate jump to the next asset.
  useEffect(() => {
    if (featured.length < 2) return;
    const timer = setInterval(() => {
      if (typeof document === "undefined" || document.visibilityState !== "visible") return;
      setIndex((current) => (current + 1) % featured.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [featured.length, manualTick]);

  const active = featured[index] ?? featured[0] ?? FALLBACK[0];
  const next = featured[(index + 1) % featured.length] ?? FALLBACK[0];
  const palette = paletteFor(active.code);
  const nextPalette = paletteFor(next.code);
  const duration = reduce ? 0 : 0.55;

  const step = (direction: number) => {
    setIndex((current) => (current + direction + featured.length) % featured.length);
    setManualTick((tick) => tick + 1);
  };

  return (
    <section
      className="showcase"
      style={
        {
          "--show-accent": palette.accent,
          "--show-accent-2": palette.accent2,
          "--show-glow": palette.glow,
        } as CSSProperties
      }
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={active.code}
          className="showcase-bg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.9, ease: "easeInOut" }}
          style={{
            background: `radial-gradient(ellipse 72% 68% at 50% 42%, ${palette.bg} 0%, ${palette.bg2} 82%)`,
          }}
        />
      </AnimatePresence>
      <div className="showcase-grain" />
      <div className="showcase-vignette" />

      <div className="showcase-inner">
        {/* ---------------------------------- nav ---------------------------------- */}
        <nav className="showcase-nav" aria-label="Main navigation">
          <BrandMark />
          <div className="showcase-nav-links">
            {NAV_LINKS.map((link, linkIndex) => (
              <a
                key={link.href}
                href={link.href}
                className={`showcase-nav-link ${linkIndex === 0 ? "is-active" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="showcase-icon-btn"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setNoticesOpen((open) => !open)}
              aria-label="Desk announcements"
              aria-expanded={noticesOpen}
              className="showcase-icon-btn"
            >
              <Bell size={16} />
              {announcements.length > 0 && <span className="notice-dot" />}
            </button>
            <Link href="/admin" aria-label="Desk access" className="showcase-icon-btn">
              <UserRound size={16} />
            </Link>
          </div>
        </nav>

        <AnimatePresence>
          {noticesOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
              className="notice-pop"
              role="status"
            >
              <div className="flex items-center justify-between">
                <h4>From the desk</h4>
                <button
                  onClick={() => setNoticesOpen(false)}
                  aria-label="Close announcements"
                  className="text-white/50 transition hover:text-white"
                >
                  <X size={15} />
                </button>
              </div>
              {announcements.length ? (
                announcements.slice(0, 3).map((notice) => (
                  <div key={notice.id} className="notice-item">
                    <p className="font-semibold text-white/90">{notice.title}</p>
                    <p>{notice.body}</p>
                  </div>
                ))
              ) : (
                <p className="mt-3 text-xs text-white/55">No notices right now. Rates are live.</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* --------------------------------- stage --------------------------------- */}
        <div className="showcase-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.code}
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -10 }}
              transition={{ duration }}
              className="showcase-copy"
            >
              <div className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/55">
                <span className="live-dot" style={{ background: palette.accent }} />
                Live exchange desk · Nigeria
              </div>
              <h1 className="showcase-title mt-6">
                Trade with
                <em>confidence.</em>
              </h1>
              <p className="showcase-desc">
                A private desk for turning crypto and gift cards into Naira — at rates you can see, in minutes you can
                count.
              </p>
              <div className="showcase-cta">
                <button
                  onClick={() => onStartTrade(active.kind, active.id)}
                  className="btn btn-primary"
                >
                  Start a trade <ArrowRight size={15} />
                </button>
                <a href="#rates" className="showcase-textlink">
                  View live rates <ArrowDownRight size={12} className="ml-1 inline" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="showcase-visual">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.code}
                initial={{ opacity: 0, scale: reduce ? 1 : 0.92, filter: reduce ? "none" : "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: reduce ? 1 : 1.06, filter: reduce ? "none" : "blur(8px)" }}
                transition={{ duration: reduce ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="medallion-wrap"
              >
                <span className="medallion-ring" />
                <div className="medallion">
                  <span className="medallion-glyph">{palette.glyph}</span>
                </div>
                <span className="medallion-shadow" />
              </motion.div>
            </AnimatePresence>
            <div className="showcase-arrows">
              <button onClick={() => step(-1)} className="showcase-arrow" aria-label="Previous asset">
                <ArrowLeft size={16} />
              </button>
              <button onClick={() => step(1)} className="showcase-arrow" aria-label="Next asset">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.code}
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -10 }}
              transition={{ duration }}
              className="showcase-rate"
            >
              <p className="showcase-rate-label">Live buying rate</p>
              <p className="showcase-rate-value">{naira(active.buy_rate)}</p>
              <p className="showcase-rate-sub">{active.name} · {active.unit_label}</p>
              <p className="showcase-rate-min">
                Minimum trade <strong>{active.min_amount} {active.kind === "gift_card" ? "USD" : active.code}</strong>
              </p>
              <p className="showcase-rate-label mt-9">Choose your asset</p>
              <div className="asset-pills" role="tablist" aria-label="Featured assets">
                {featured.map((asset, assetIndex) => (
                  <button
                    key={asset.id}
                    role="tab"
                    aria-selected={assetIndex === index}
                    onClick={() => {
                      setIndex(assetIndex);
                      setManualTick((tick) => tick + 1);
                    }}
                    className={`asset-pill ${assetIndex === index ? "is-active" : ""}`}
                  >
                    {asset.code}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* -------------------------------- bottom --------------------------------- */}
        <div className="showcase-bottom">
          <div className="showcase-social">
            {[
              { label: "Instagram", glyph: "IG" },
              { label: "X", glyph: "X" },
              { label: "Facebook", glyph: "FB" },
              { label: "LinkedIn", glyph: "in" },
              { label: "TikTok", glyph: "♪" },
            ].map((social) => (
              <a
                key={social.label}
                href="#support"
                aria-label={social.label}
                className="social-dot"
              >
                {social.glyph}
              </a>
            ))}
          </div>

          <p className="showcase-tagline">
            The rate you see.
            <br />
            The Naira you get.
          </p>

          <button
            onClick={() => step(1)}
            className="showcase-next"
            aria-label={`Show next asset: ${next.name}`}
          >
            <span className="showcase-next-text">
              <span>Next in line</span>
              <strong>{next.name}</strong>
            </span>
            <span
              className="showcase-thumb"
              style={{
                background: `radial-gradient(circle at 32% 26%, rgba(255,255,255,.4), transparent 50%), linear-gradient(140deg, ${nextPalette.accent2}, ${nextPalette.accent})`,
              }}
            >
              {nextPalette.glyph}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
