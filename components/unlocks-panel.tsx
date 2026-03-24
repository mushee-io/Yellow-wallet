import { YELLOW_UNLOCKS } from "@/lib/config";

export function UnlocksPanel({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`surface-card ${compact ? "rounded-[32px] p-5" : "rounded-[36px] p-6"}`} id="unlock">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-lg font-semibold tracking-tight text-ink">YELLOW unlocks</div>
          <div className="text-sm text-muted">Native unlock visibility inside the wallet</div>
        </div>
        <div className="pill">{YELLOW_UNLOCKS.percentUnlocked}% unlocked</div>
      </div>

      <div className="mt-5 h-4 overflow-hidden rounded-full bg-[#f2ecc4]">
        <div className="h-full rounded-full bg-[linear-gradient(90deg,#f0c419,#ffd84f,#fff09f)]" style={{ width: `${YELLOW_UNLOCKS.percentUnlocked}%` }} />
      </div>

      <div className={`mt-5 grid gap-3 ${compact ? "" : "sm:grid-cols-3"}`}>
        <div className="rounded-[24px] border border-edge bg-white/85 p-4">
          <div className="text-xs uppercase tracking-[0.18em] text-muted">Next unlock</div>
          <div className="mt-2 text-lg font-semibold">{YELLOW_UNLOCKS.nextUnlock.date}</div>
          <div className="mt-1 text-sm text-muted">{YELLOW_UNLOCKS.nextUnlock.amount}</div>
        </div>
        <div className="rounded-[24px] border border-edge bg-white/85 p-4">
          <div className="text-xs uppercase tracking-[0.18em] text-muted">Unlocked</div>
          <div className="mt-2 text-lg font-semibold">{YELLOW_UNLOCKS.unlocked}</div>
        </div>
        <div className="rounded-[24px] border border-edge bg-white/85 p-4">
          <div className="text-xs uppercase tracking-[0.18em] text-muted">Locked</div>
          <div className="mt-2 text-lg font-semibold">{YELLOW_UNLOCKS.locked}</div>
        </div>
      </div>

      {!compact ? (
        <div className="mt-5 overflow-hidden rounded-[28px] border border-edge bg-white/90">
          {YELLOW_UNLOCKS.timeline.map((item) => (
            <div key={`${item.date}-${item.category}`} className="flex items-center justify-between border-b border-edge/60 px-5 py-4 last:border-b-0">
              <div>
                <div className="font-medium text-ink">{item.category}</div>
                <div className="text-sm text-muted">{item.date}</div>
              </div>
              <div className="font-semibold text-accent">{item.amount}</div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
