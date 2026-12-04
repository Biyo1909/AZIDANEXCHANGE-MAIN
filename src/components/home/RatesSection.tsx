"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Coins, Gift, Search, X } from "lucide-react";
import { AssetIcon } from "@/components/AssetIcon";
import { naira } from "@/lib/format";
import type { Asset, AssetKind } from "@/lib/types";

export function RatesSection({
  assets,
  loading,
  onTrade,
}: {
  assets: Asset[];
  loading: boolean;
  onTrade: (kind: AssetKind, assetId: number) => void;
}) {
  const [tab, setTab] = useState<AssetKind>("crypto");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      assets.filter((asset) => {
        const matchTab = asset.kind === tab;
        const matchQuery = `${asset.name} ${asset.code} ${asset.network}`.toLowerCase().includes(query.toLowerCase());
        return matchTab && matchQuery && asset.is_active;
      }),
    [assets, query, tab],
  );

  const tabs: Array<{ key: AssetKind; label: string; icon: typeof Coins; count: number }> = [
    { key: "crypto", label: "Cryptocurrency", icon: Coins, count: assets.filter((a) => a.kind === "crypto" && a.is_active).length },
    { key: "gift_card", label: "Gift cards", icon: Gift, count: assets.filter((a) => a.kind === "gift_card" && a.is_active).length },
  ];

  return (
    <section id="rates" className="section-shell container-x scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end"
      >
        <div>
          <span className="editorial-kicker"><span className="live-dot" /> The live desk</span>
          <h2 className="editorial-heading mt-5 max-w-2xl">
            Rates that move <em>with the market.</em>
          </h2>
          <p className="editorial-lead mt-5">
            One clear buying rate per asset. No hidden deductions — what you see here is the rate used when you submit
            your trade.
          </p>
        </div>
        <label className="relative block w-full max-w-xs shrink-0">
          <span className="sr-only">Search assets</span>
          <Search size={15} className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search an asset…"
            className="editorial-input search-field"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-0 top-1/2 -translate-y-1/2 text-[var(--muted)] transition hover:text-[var(--text)]"
            >
              <X size={15} />
            </button>
          )}
        </label>
      </motion.div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
        <div className="editorial-tabs" role="tablist" aria-label="Asset category">
          {tabs.map((item) => (
            <button
              key={item.key}
              role="tab"
              aria-selected={tab === item.key}
              onClick={() => setTab(item.key)}
              className={`editorial-tab inline-flex items-center gap-2 ${tab === item.key ? "is-active" : ""}`}
            >
              <item.icon size={14} />
              {item.label}
              <span className="font-mono text-[10px] opacity-60">{item.count}</span>
            </button>
          ))}
        </div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">All rates in NGN · Updated live</p>
      </div>

      <div className="mt-8">
        <div className="rate-row rate-row-head hidden sm:grid">
          <span />
          <span>Asset</span>
          <span>Network</span>
          <span className="text-right">Buying rate / trade</span>
        </div>

        {loading ? (
          <div className="divide-y divide-[var(--border)]">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="rate-row">
                <div className="skeleton h-10 w-10 rounded-full" />
                <div className="skeleton h-4 w-32" />
                <div className="skeleton h-3 w-24" />
                <div className="skeleton h-6 w-36" />
              </div>
            ))}
          </div>
        ) : filtered.length ? (
          <motion.div layout className="divide-y divide-[var(--border)]">
            {filtered.map((asset, index) => (
              <motion.button
                layout
                type="button"
                key={asset.id}
                onClick={() => onTrade(asset.kind, asset.id)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.25) }}
                className="rate-row group w-full text-left"
              >
                <AssetIcon code={asset.code} size={40} />
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-semibold">{asset.name}</span>
                  <span className="mt-0.5 block font-mono text-[11px] text-[var(--muted)]">{asset.code}</span>
                </span>
                <span className="truncate text-xs text-[var(--muted)]">{asset.network || asset.unit_label}</span>
                <span className="flex items-center justify-end gap-5">
                  <span>
                    <span className="block font-mono text-[15px] font-bold text-[var(--accent)]">{naira(asset.buy_rate)}</span>
                    <span className="block text-[10px] text-[var(--muted)]">/ {asset.unit_label}</span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                    <ArrowUpRight size={15} />
                  </span>
                </span>
              </motion.button>
            ))}
          </motion.div>
        ) : (
          <div className="border-y border-[var(--border)] py-16 text-center">
            <Search size={22} className="mx-auto text-[var(--muted)]" />
            <p className="mt-4 text-sm font-semibold">No matching assets</p>
            <p className="mt-1 text-xs text-[var(--muted)]">Try another name or switch categories.</p>
            <button onClick={() => setQuery("")} className="btn btn-ghost mt-4 text-xs">Clear search</button>
          </div>
        )}
      </div>
    </section>
  );
}
