import { useState } from "react";
import { GlassCard } from "./GlassCard";
import { NumberField } from "./NumberField";
import { ChecklistPills } from "./ChecklistPills";
import { RatingDots } from "./RatingDots";
import { WaterGauge } from "./WaterGauge";
import type { DailyLog, SkincareChecklist } from "../lib/types";

const SKINCARE_AM_ITEMS = [
  { key: "cleanse", label: "Cleanse" },
  { key: "treat", label: "Treat" },
  { key: "hydrate", label: "Hydrate" },
  { key: "protect", label: "Protect (SPF)" },
  { key: "omega3", label: "Omega-3" },
];

const SKINCARE_PM_ITEMS = [
  { key: "cleanse", label: "Cleanse" },
  { key: "treat", label: "Treat" },
  { key: "hydrate", label: "Hydrate" },
];

const LABEL = "text-xs font-medium tracking-wide text-ink-500 uppercase";
const SECTION = "flex min-w-0 flex-col gap-3 py-6 lg:px-6 lg:first:pl-0 lg:last:pr-0";
const HEADING = "text-lg font-semibold text-ink-100";

interface BodyPanelProps {
  log: DailyLog;
  update: (patch: Partial<DailyLog>) => void;
}

/** Vitals, skincare and water as one panel. Mount with `key={log.date}` so the notes draft resets each day. */
export function BodyPanel({ log, update }: BodyPanelProps) {
  const [notesDraft, setNotesDraft] = useState(log.notes ?? "");

  const toggleSkincare = (slot: "skincareMorning" | "skincareEvening", key: string) => {
    const current = log[slot];
    update({ [slot]: { ...current, [key]: !current[key as keyof SkincareChecklist] } });
  };

  return (
    // blur={false}: the water cylinder is a 3D view, which must not sit on a backdrop-filter.
    <GlassCard
      blur={false}
      className="grid grid-cols-1 divide-y divide-ink-700/30 lg:grid-cols-3 lg:divide-x lg:divide-y-0"
    >
      <section className={SECTION}>
        <h2 className={HEADING}>Vitals</h2>
        <NumberField label="Weight" suffix="kg" value={log.weight} onChange={(v) => update({ weight: v })} />
        <div className="flex flex-col gap-1.5">
          <span className={LABEL}>Skin condition</span>
          <RatingDots value={log.skinRating} onChange={(v) => update({ skinRating: v })} />
        </div>
        <label className="flex flex-col gap-1.5">
          <span className={LABEL}>Notes</span>
          <textarea
            rows={2}
            value={notesDraft}
            onChange={(e) => setNotesDraft(e.target.value)}
            onBlur={() => update({ notes: notesDraft })}
            className="resize-none rounded-xl border border-white/5 bg-white/[0.02] px-4 py-2.5 text-base text-ink-100 md:text-sm"
          />
        </label>
      </section>

      <section className={SECTION}>
        <h2 className={HEADING}>Skincare</h2>
        <div className="flex flex-col gap-1.5">
          <span className={LABEL}>Morning</span>
          <ChecklistPills
            items={SKINCARE_AM_ITEMS}
            values={{ ...log.skincareMorning }}
            onToggle={(key) => toggleSkincare("skincareMorning", key)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className={LABEL}>Evening</span>
          <ChecklistPills
            items={SKINCARE_PM_ITEMS}
            values={{ ...log.skincareEvening }}
            onToggle={(key) => toggleSkincare("skincareEvening", key)}
          />
        </div>
      </section>

      <section className={SECTION}>
        <h2 className={HEADING}>Water</h2>
        <WaterGauge glasses={log.hydrationGlasses ?? 0} onChange={(v) => update({ hydrationGlasses: v })} />
      </section>
    </GlassCard>
  );
}
