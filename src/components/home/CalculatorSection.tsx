"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Info, Repeat2 } from "lucide-react";
import { amount as formatAmount, naira } from "@/lib/format";
import type { Asset, AssetKind } from "@/lib/types";

export function CalculatorSection({ assets, onTrade }: { assets: Asset[]; onTrade: (kind: AssetKind, assetId: number) => void }) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [value, setValue] = useState("");

  useEffect(() => {
    if (!selectedId && assets.length) setSelectedId(assets.find((a) => a.code === "USDT")?.id ?? assets[0].id);
  }, [assets, selectedId]);

  const selected = useMemo(() => assets.find((asset) => asset.id === selectedId) ?? null, [assets, selectedId]);
  const numeric = Number(value);
  const valid = value !== "" && Number.isFinite(numeric) && numeric > 0;
  const payout = valid && selected ? numeric * selected.buy_rate : 0;

  const quickAmounts = selected?.kind === "gift_card" ? [10, 25, 50, 100] : selected?.code === "BTC" ? [0.01, 0.05, 0.1, 0.5] : [10, 50, 100, 500];

  return (
    <section id="calculator" className="section-shell scroll-mt-20 border-y border-[var(--border)] bg-[var(--bg-soft)]/50">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="editorial-kicker"><Repeat2 size={13} /> Payout calculator</span>
          <h2 className="editorial-heading mt-5 max-w-2xl">
            Know your Naira <em>before you trade.</em>
          </h2>
          <p className="editorial-lead mt-5">
            Choose an asset, enter an amount, and see exactly what lands in your account using the live buying rate.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid gap-14 lg:grid-cols-[1fr_.9fr] lg:gap-20"
        >
          <div>
            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <label className="editorial-kicker" htmlFor="calc-asset">Asset</label>
                <select
                  id="calc-asset"
                  className="mt-3 w-full bg-transparent pb-3 text-lg font-semibold outline-none"
                  style={{ borderBottom: "1px solid var(--border-strong)" }}
                  value={selectedId ?? ""}
                  onChange={(event) => {
                    setSelectedId(Number(event.target.value));
                    setValue("");
                  }}
                >
                  {!assets.length && <option value="">Loading assets…</option>}
                  <optgroup label="Cryptocurrency">
                    {assets.filter((a) => a.kind === "crypto" && a.is_active).map((asset) => (
                      <option key={asset.id} value={asset.id}>{asset.name} ({asset.code})</option>
                    ))}
                  </optgroup>
                  <optgroup label="Gift cards">
                    {assets.filter((a) => a.kind === "gift_card" && a.is_active).map((asset) => (
                      <option key={asset.id} value={asset.id}>{asset.name}</option>
                    ))}
                  </optgroup>
                </select>
              </div>
              <div>
                <label className="editorial-kicker" htmlFor="calc-amount">Amount to sell</label>
                <div className="relative mt-3">
                  <input
                    id="calc-amount"
                    inputMode="decimal"
                    className="editorial-input mono-field has-suffix"
                    placeholder="0.00"
                    value={value}
                    onChange={(event) => setValue(event.target.value.replace(/[^\d.]/g, ""))}
                  />
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 text-xs font-bold text-[var(--muted)]">
                    {selected?.kind === "gift_card" ? "USD" : selected?.code || "—"}
                  </span>
                </div>
                <p className="mt-3 text-[11px] text-[var(--muted)]">
                  {selected ? `Minimum ${selected.min_amount} ${selected.kind === "gift_card" ? "USD face value" : selected.code}` : "Select an asset"}
                </p>
              </div>
            </div>

            <div className="mt-10">
              <p className="editorial-kicker">Quick amounts</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {quickAmounts.map((quick) => (
                  <button
                    key={quick}
                    onClick={() => setValue(String(quick))}
                    className="rounded-full border border-[var(--border)] px-5 py-2 font-mono text-xs text-[var(--text-soft)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {formatAmount(quick, 4)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 flex items-start gap-3 text-[11px] leading-relaxed text-[var(--muted)]">
              <Info size={15} className="mt-0.5 shrink-0 text-[var(--accent)]" />
              <span>Gift card amounts are entered in USD face value. The rate shown is Naira paid per $1 of card value.</span>
            </div>
          </div>

          <div className="border-l border-[var(--border)] pl-0 lg:pl-12">
            <div className="flex items-center justify-between">
              <span className="editorial-kicker">You receive</span>
              <span className="live-dot" />
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={payout}
                initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
                transition={{ duration: 0.28 }}
                className="serif mt-6 break-all text-[clamp(2.6rem,6vw,4.6rem)] leading-none text-[var(--text)]"
              >
                {valid ? naira(payout) : "₦0"}
              </motion.p>
            </AnimatePresence>

            <div className="mt-10 space-y-4 border-t border-[var(--border)] pt-6 text-[13px]">
              {[
                ["Asset", selected?.name || "—"],
                ["Live buying rate", selected ? naira(selected.buy_rate) : "—"],
                ["Amount", valid ? formatAmount(numeric, 8) : "—"],
                ["Hidden charges", "None"],
              ].map(([label, result]) => (
                <div key={label} className="flex justify-between gap-4">
                  <span className="text-[var(--muted)]">{label}</span>
                  <span className={`font-mono font-semibold ${label === "Hidden charges" ? "text-[var(--accent)]" : ""}`}>{result}</span>
                </div>
              ))}
            </div>

            <button
              disabled={!selected || !valid || numeric < (selected?.min_amount ?? 0)}
              onClick={() => selected && onTrade(selected.kind, selected.id)}
              className="btn btn-primary mt-10 w-full"
            >
              Start this trade <ArrowRight size={16} />
            </button>
            <p className="mt-4 text-center text-[10px] text-[var(--muted)]">
              Final rate is confirmed when your trade is submitted.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
