"use client";

import { AssetIcon } from "@/components/AssetIcon";
import { naira } from "@/lib/format";
import type { Asset } from "@/lib/types";

export function RateTicker({ assets }: { assets: Asset[] }) {
  const items = assets.filter((asset) => asset.is_active);
  if (!items.length) return null;
  const repeated = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg-soft)] py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--bg-soft)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--bg-soft)] to-transparent" />
      <div className="ticker-track items-center gap-10 px-6" aria-label="Live buying rates">
        {repeated.map((asset, index) => (
          <div key={`${asset.code}-${index}`} className="flex items-center gap-2.5 whitespace-nowrap">
            <AssetIcon code={asset.code} size={22} />
            <span className="text-[11px] font-semibold tracking-wide">{asset.code}</span>
            <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">{naira(asset.buy_rate)}</span>
            <span className="text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">/ {asset.kind === "crypto" ? asset.code : "unit"}</span>
            <span className="ml-4 h-3 w-px bg-[var(--border)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
