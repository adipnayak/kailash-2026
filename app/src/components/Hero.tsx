/**
 * Hero component.
 * Phase-aware with 3 variants: before / during / after.
 * PRD reference: section 1 (Hero) + S0.15.0c (One Screen Test).
 *
 * v4 hero-bento: rebuilt as aliimam BentoGrid layout.
 *   - 4-col grid (lg), 3-col (md), 2-col (base)
 *   - Before phase: Hero card 2x2 + 6 stat tiles + prep summary card
 *   - During phase: live-trip tiles + the same tappable prep summary card
 *     (PrepSummaryCard), so the checklist stays reachable from Overview
 *   - After phase: same bento shell, no prep card (clean completion view)
 *
 * Anti-AI typography: 0 em-dashes, 0 en-dashes, 0 smart quotes, 0 emojis.
 * Devotional budget: JAI_BHOLE_NATH x1, YATRA_SAMPOORNA x1 (single import each).
 */

import { Icon } from './Icon';

import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useState } from 'react';
import type { JourneyState } from '../lib/journey-state';
import type { Tab } from '../hooks/useJourneyState';
import { loadPrepStatus, isCategoryComplete, overallPrepProgress } from '../lib/prep-data';
import { JAI_BHOLE_NATH, YATRA_SAMPOORNA } from '../lib/devotional';
import { useLiveTripExtremes } from '../lib/weather';
import { mToFt } from '../lib/conversions';
import { BentoGrid, BentoGridItem } from './aliimam/Bento';
import { CityTracker } from './CityTracker';

gsap.registerPlugin(useGSAP);

// ---------------------------------------------------------------------------
// TZ toggle: shared across phases
// ---------------------------------------------------------------------------
// Prep list constants
//
// The Hero summary card surfaces the non-optional categories from the
// Prepare tab. A row reads as "done" when EVERY item in its category
// has been marked complete on the Prepare tab. We re-read the shared
// status map on mount and whenever Prepare emits 'kailash-prep-updated'
// (savePrepStatus dispatches that event), so the count stays in sync
// without polling.
// ---------------------------------------------------------------------------
const PREP_ITEMS: { id: string; label: string }[] = [
  { id: 'passport', label: 'Passport' },
  { id: 'flights', label: 'Flights' },
  { id: 'connectivity', label: 'Connectivity' },
  { id: 'packing', label: 'Packing' },
];

function usePrepProgress(): {
  completed: number;
  total: number;
  doneSet: Set<string>;
  itemPct: number;
} {
  const total = PREP_ITEMS.length;
  const [tick, setTick] = useState(0);

  // Subscribe to same-tab + cross-tab prep updates so the card re-derives
  // after any checkbox flip on the Prepare tab.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const bump = () => setTick((t) => t + 1);
    window.addEventListener('kailash-prep-updated', bump);
    window.addEventListener('storage', bump);
    return () => {
      window.removeEventListener('kailash-prep-updated', bump);
      window.removeEventListener('storage', bump);
    };
  }, []);

  if (typeof window === 'undefined') return { completed: 0, total, doneSet: new Set(), itemPct: 0 };

  // tick is referenced so the effect actually re-runs this body when state
  // changes; the value itself is never read.
  void tick;

  const statusMap = loadPrepStatus();
  const doneSet = new Set(
    PREP_ITEMS.filter((item) => isCategoryComplete(item.id, statusMap)).map((item) => item.id),
  );
  // Item-level progress for the bar -- moves on every checkbox tap, not
  // just when a full category completes. The "X of 4 things left" count
  // stays category-based since the card has 4 category rows.
  const { pct: itemPct } = overallPrepProgress(statusMap);
  return { completed: doneSet.size, total, doneSet, itemPct };
}

// ---------------------------------------------------------------------------
// Prep summary card: tappable bento tile shared by Before and During bentos.
// Diagonal stripe overlay marks it as an interactive tile. Reads prep
// progress itself (usePrepProgress is module-scoped and phase-agnostic) so
// callers only need to pass onTab for the tap-to-Prepare navigation.
// ---------------------------------------------------------------------------
function PrepSummaryCard({ onTab }: { onTab: (t: Tab) => void }) {
  const listRef = useRef<HTMLUListElement>(null);
  const { completed, total, doneSet, itemPct } = usePrepProgress();
  // Use item-level pct for the bar so any single tap on Prepare moves it
  // (avoids the "5 items checked but bar still 0%" trap when no full
  // category is done yet).
  const pct = itemPct;

  useGSAP(() => {
    if (!listRef.current) return;
    const items = listRef.current.querySelectorAll('li');
    gsap.fromTo(
      items,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, stagger: 0.08, duration: 0.4, ease: 'power2.out', delay: 0.6 },
    );
  }, []);

  return (
    <BentoGridItem
      colSpan={2}
      className="flex flex-col gap-4"
      onClick={() => onTab('prepare')}
      ariaLabel={`Open Prepare tab. ${total - completed} of ${total} things left.`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(45deg, transparent 0, transparent 4px, color-mix(in oklch, var(--muted-foreground) 8%, transparent) 4px, color-mix(in oklch, var(--muted-foreground) 8%, transparent) 5px)',
      }}
    >
      <div className="flex items-baseline justify-between">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          {total - completed} of {total} things left
        </p>
        <span className="font-mono text-xs text-sacred uppercase tracking-widest">
          Tap to prep
        </span>
      </div>
      <ul ref={listRef} className="space-y-2 flex-1">
        {PREP_ITEMS.map((item) => {
          const done = doneSet.has(item.id);
          return (
            <li
              key={item.id}
              className={
                'flex items-center gap-2 font-mono text-sm ' +
                (done ? 'text-muted-foreground line-through' : 'text-foreground')
              }
            >
              <span
                className={
                  'inline-flex items-center justify-center w-4 h-4 border-2 flex-shrink-0 ' +
                  (done
                    ? 'bg-emerald border-emerald text-background'
                    : 'border-foreground bg-background')
                }
                aria-hidden
              >
                {done && (
                  <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="2,6 5,9 10,3" />
                  </svg>
                )}
              </span>
              {item.label}
            </li>
          );
        })}
      </ul>
      <div className="space-y-2">
        <div className="flex justify-between font-mono text-xs text-muted-foreground">
          <span>Preparation</span>
          <span>{pct}%</span>
        </div>
        <div className="h-1 w-full bg-border rounded-full overflow-hidden">
          <div
            className="h-full bg-sacred transition-all duration-700"
            style={{ width: pct + '%' }}
          />
        </div>
      </div>
    </BentoGridItem>
  );
}

// ---------------------------------------------------------------------------
// Stat tile: canonical pattern per Adip spec
// ---------------------------------------------------------------------------
interface StatTileProps {
  value: string;
  unit?: string;
  dual?: string; // e.g. "/ 18,471 ft" - altitude only
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

function StatTile({ value, unit, dual, label, sublabel, icon }: StatTileProps) {
  return (
    <div className="flex flex-col gap-2 h-full">
      <div className="text-muted-foreground mb-1">{icon}</div>
      <div className="font-sans text-3xl font-bold text-foreground leading-none">
        {value}
        {unit && (
          <span className="text-base font-medium text-muted-foreground ml-0.5">{unit}</span>
        )}
        {dual && (
          <span className="ml-1 text-xs font-normal text-muted-foreground">{dual}</span>
        )}
      </div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="font-sans text-sm text-muted-foreground">{sublabel}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Connectivity icon helper
// ---------------------------------------------------------------------------
function ConnIcon({ status }: { status: 'good' | 'intermittent' | 'offline' }) {
  if (status === 'good')
    return <Icon name="wifi_tethering" size={12} className="text-emerald" aria-label="Good connectivity" />;
  if (status === 'intermittent')
    return <Icon name="wifi_tethering" size={12} className="text-sacred" aria-label="Intermittent connectivity" />;
  return <Icon name="warning" size={12} className="text-destructive" aria-label="No connectivity" />;
}

// ---------------------------------------------------------------------------
// BEFORE phase: the main bento layout
// ---------------------------------------------------------------------------
function BeforeBento({ state, onTab }: { state: JourneyState; onTab: (t: Tab) => void }) {
  const countdownRef = useRef<HTMLSpanElement>(null);
  const { coldest, warmest } = useLiveTripExtremes();

  useGSAP(() => {
    if (!countdownRef.current) return;
    const target = { val: 0 };
    gsap.to(target, {
      val: state.daysToDeparture,
      duration: 1.2,
      ease: 'power3.out',
      onUpdate() {
        if (countdownRef.current) {
          countdownRef.current.textContent = String(Math.round(target.val));
        }
      },
    });
  }, [state.daysToDeparture]);

  return (
    <BentoGrid cols={{ base: 2, md: 3, lg: 4 }}>
      {/* ------------------------------------------------------------------ */}
      {/* Hero card: 2 cols x 2 rows. Tappable -- jumps to Itinerary. Same   */}
      {/* diagonal-stripe affordance as the prep card so the user sees both   */}
      {/* interactive bento tiles read identically.                            */}
      {/* ------------------------------------------------------------------ */}
      <BentoGridItem
        colSpan={2}
        className="flex flex-col items-start justify-center gap-2"
        onClick={() => onTab('itinerary')}
        ariaLabel={`Open Itinerary tab. ${state.daysToDeparture} days to Kailash.`}
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent 0, transparent 4px, color-mix(in oklch, var(--muted-foreground) 8%, transparent) 4px, color-mix(in oklch, var(--muted-foreground) 8%, transparent) 5px)',
        }}
      >
        {/* TAP-FOR-ITINERARY pill in the top-right, matching the prep card. */}
        <div className="flex w-full items-baseline justify-end">
          <span className="font-mono text-xs text-sacred uppercase tracking-widest">
            Tap for itinerary
          </span>
        </div>

        {/* Big countdown */}
        <div className="flex items-baseline gap-2">
          <span
            ref={countdownRef}
            className="font-sans text-5xl md:text-6xl font-medium text-foreground leading-none tabular-nums"
            aria-live="polite"
          >
            {state.daysToDeparture}
          </span>
          <span className="font-sans text-lg md:text-xl font-medium text-muted-foreground">
            days to Kailash
          </span>
        </div>

        {/* JAI BHOLE NATH · x1 total, ochre sacred token */}
        <p className="font-mono text-xs md:text-sm text-sacred uppercase tracking-widest">
          {JAI_BHOLE_NATH}
        </p>

        {/* City tracker strip -- horizontal, embedded here (no separate BentoGridItem). */}
        <CityTracker phase={state} onTab={onTab} />
      </BentoGridItem>

      {/* ------------------------------------------------------------------ */}
      {/* Stat 1: Highest altitude (top right, row 1)                         */}
      {/* ------------------------------------------------------------------ */}
      <BentoGridItem>
        <StatTile
          value="5,630"
          unit="m"
          dual={'/ ' + mToFt(5630).toLocaleString('en-US') + ' ft'}
          label="HIGHEST ALTITUDE"
          sublabel="Dolma La pass - Day 8"
          icon={<Icon name="landscape" size={20} />}
        />
      </BentoGridItem>

      {/* ------------------------------------------------------------------ */}
      {/* Stat 2: Longest trek day (row 2 right)                              */}
      {/* ------------------------------------------------------------------ */}
      <BentoGridItem>
        <StatTile
          value="22"
          unit="km"
          label="LONGEST TREK DAY"
          sublabel="8 to 9 h - Day 8"
          icon={<Icon name="straighten" size={20} />}
        />
      </BentoGridItem>

      {/* ------------------------------------------------------------------ */}
      {/* Row 3: Outstanding prep (2 cols) + Stat 3 + Stat 4                  */}
      {/* ------------------------------------------------------------------ */}

      {/* Outstanding prep card -- tap to jump to Prepare tab.
          Diagonal stripe overlay marks this as the one interactive bento tile. */}
      <PrepSummaryCard onTab={onTab} />

      {/* Stat 3: Coldest expected (live or climatology) */}
      <BentoGridItem>
        <StatTile
          value={String(coldest)}
          unit="C"
          label="COLDEST EXPECTED"
          sublabel="Lowest low across all days"
          icon={<Icon name="ac_unit" size={20} />}
        />
      </BentoGridItem>

      {/* Stat 4: Warmest expected (live or climatology) */}
      <BentoGridItem>
        <StatTile
          value={String(warmest)}
          unit="C"
          label="WARMEST EXPECTED"
          sublabel="Highest high across all days"
          icon={<Icon name="light_mode" size={20} />}
        />
      </BentoGridItem>

      {/* ------------------------------------------------------------------ */}
      {/* Row 4: Stat 5 + Stat 6 (bottom row, small cards)                   */}
      {/* ------------------------------------------------------------------ */}

      {/* Stat 5: Intermittent signal. Roaming on a home carrier held for our
          2026 group through this window, including the Parikrama. Observed,
          not a guarantee. Local SIM or hotel WiFi need a VPN. */}
      <BentoGridItem>
        <StatTile
          value="7"
          unit="days"
          label="INTERMITTENT SIGNAL"
          sublabel="D4-D10. Roaming held for our 2026 group."
          icon={<Icon name="wifi_tethering" size={20} />}
        />
      </BentoGridItem>

      {/* Stat 6: Border crossings */}
      <BentoGridItem>
        <StatTile
          value="2"
          label="BORDER CROSSINGS"
          sublabel="Nepal to China and back"
          icon={<Icon name="public" size={20} />}
        />
      </BentoGridItem>

      {/* Stat 7: Yatra length */}
      <BentoGridItem>
        <StatTile
          value="13"
          unit="days"
          label="YATRA LENGTH"
          sublabel="door to door"
          icon={<Icon name="schedule" size={20} />}
        />
      </BentoGridItem>

      {/* Stat 8: Parikrama circuit */}
      <BentoGridItem>
        <StatTile
          value="52"
          unit="km"
          label="PARIKRAMA CIRCUIT"
          sublabel="Darchen loop - Days 7, 8, 9"
          icon={<Icon name="directions_walk" size={20} />}
        />
      </BentoGridItem>
    </BentoGrid>
  );
}

// ---------------------------------------------------------------------------
// DURING phase: bento shell with live-trip content
// ---------------------------------------------------------------------------
function DuringBento({ state, onTab }: { state: JourneyState; onTab: (t: Tab) => void }) {
  const today = state.todayData;
  const tomorrow = state.tomorrowData;
  const daysRemaining = 13 - state.tripDayIndex;

  return (
    <BentoGrid cols={{ base: 2, md: 3, lg: 4 }}>
      {/* Main card: day + location */}
      <BentoGridItem colSpan={2} rowSpan={2} className="flex flex-col gap-4 justify-between">
        <div>
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1">
            Kailash Mansarovar Yatra 2026
          </p>
          <div className="flex items-baseline gap-4">
            <span className="font-sans text-7xl font-medium text-foreground leading-none tabular-nums">
              {state.tripDayIndex}
            </span>
            <span className="font-sans text-2xl font-medium text-muted-foreground">
              of 13
            </span>
          </div>
          {today && (
            <p className="font-sans text-xl font-medium text-foreground mt-2">
              {today.location}
            </p>
          )}
        </div>

        {today && (
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Icon name="location_on" size={13} className="text-muted-foreground" />
              <span className="font-mono text-xs text-muted-foreground">
                {today.altitude_peak.toLocaleString('en-US')}m /{' '}
                {mToFt(today.altitude_peak).toLocaleString('en-US')}ft
              </span>
              <span className="ml-auto">
                <ConnIcon status={today.conn_status} />
              </span>
            </div>
            <p className="font-sans text-sm text-muted-foreground">{today.headline}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono text-xs text-muted-foreground">
            <span className="text-foreground font-semibold">{daysRemaining}</span> days remaining
          </span>
          <span className="text-border font-mono text-xs">|</span>
          <span className="font-mono text-xs">
            <span className="font-semibold">RETURN</span>{' '}
            <span className="text-muted-foreground">19 Jul 2026</span>
          </span>
        </div>

        {/* City tracker strip -- embedded inside this card. */}
        <CityTracker phase={state} onTab={onTab} />
      </BentoGridItem>

      {/* Tomorrow card */}
      <BentoGridItem>
        {tomorrow ? (
          <div className="flex flex-col gap-2 h-full">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Tomorrow
              </span>
              <Icon name="schedule" size={12} className="text-muted-foreground" />
            </div>
            <p className="font-sans text-base font-medium text-foreground">{tomorrow.location}</p>
            <p className="font-mono text-xs text-muted-foreground">
              {tomorrow.altitude_peak.toLocaleString('en-US')}m /{' '}
              {mToFt(tomorrow.altitude_peak).toLocaleString('en-US')}ft
            </p>
          </div>
        ) : (
          <div className="font-mono text-xs text-muted-foreground">Final day</div>
        )}
      </BentoGridItem>

      {/* Current altitude stat */}
      <BentoGridItem>
        {today && (
          <StatTile
            value={today.altitude_peak.toLocaleString('en-US')}
            unit="m"
            dual={'/ ' + mToFt(today.altitude_peak).toLocaleString('en-US') + ' ft'}
            label="TODAY ALTITUDE"
            sublabel={today.location}
            icon={<Icon name="landscape" size={20} />}
          />
        )}
      </BentoGridItem>

      {/* Progress */}
      <BentoGridItem colSpan={2}>
        <div className="space-y-2 h-full flex flex-col justify-center">
          <div className="flex justify-between font-mono text-xs text-muted-foreground">
            <span>Yatra progress</span>
            <span>{state.progressPct}%</span>
          </div>
          <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-sacred transition-all duration-700"
              style={{ width: state.progressPct + '%' }}
            />
          </div>
        </div>
      </BentoGridItem>

      {/* Prep summary card -- same tappable tile as Before phase, so the
          checklist stays one tap away from Overview during the trip. */}
      <PrepSummaryCard onTab={onTab} />

      <BentoGridItem>
        <StatTile
          value="5,630"
          unit="m"
          dual={'/ ' + mToFt(5630).toLocaleString('en-US') + ' ft'}
          label="PEAK (Dolma La)"
          sublabel="Day 8 - Parikrama"
          icon={<Icon name="landscape" size={20} />}
        />
      </BentoGridItem>

      {/* Intermittent signal. Roaming on a home carrier held for our 2026
          group through this window, including the Parikrama. Observed,
          not a guarantee. Local SIM or hotel WiFi need a VPN. */}
      <BentoGridItem>
        <StatTile
          value="7"
          unit="days"
          label="INTERMITTENT SIGNAL"
          sublabel="D4-D10. Roaming held for our 2026 group."
          icon={<Icon name="wifi_tethering" size={20} />}
        />
      </BentoGridItem>
    </BentoGrid>
  );
}

// ---------------------------------------------------------------------------
// AFTER phase: bento shell with completion content
// ---------------------------------------------------------------------------
function AfterBento({ state: _state, onTab }: { state: JourneyState; onTab: (t: Tab) => void }) {
  const returnDt = new Date('2026-07-19T00:00:00');
  const nowMid = new Date();
  nowMid.setHours(0, 0, 0, 0);
  const returnedDaysAgo = Math.max(
    0,
    Math.round((nowMid.getTime() - returnDt.getTime()) / (1000 * 60 * 60 * 24)),
  );

  return (
    <BentoGrid cols={{ base: 2, md: 3, lg: 4 }}>
      {/* Completion hero card */}
      <BentoGridItem colSpan={2} rowSpan={2} className="flex flex-col gap-4 justify-between">
        <div>
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2">
            Kailash Mansarovar Yatra 2026
          </p>
          {/* YATRA_SAMPOORNA x1 total */}
          <h2 className="font-sans text-3xl font-medium text-foreground">
            {YATRA_SAMPOORNA}
          </h2>
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mt-1">
            13-day parikrama complete
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground border border-border rounded-none px-4 py-2 bg-background">
          {(['KTM', 'LHASA', 'KAILASH', 'KTM'] as const).map((stop, i, arr) => (
            <span key={i} className="flex items-center gap-x-1">
              <span className="text-foreground font-medium">{stop}</span>
              {i < arr.length - 1 && <span className="text-border">{'>'}</span>}
            </span>
          ))}
        </div>

        <p className="font-sans text-sm text-muted-foreground">
          Returned {returnedDaysAgo} day{returnedDaysAgo !== 1 ? 's' : ''} ago.
          13 days. 5,630m peak. Parikrama complete.
        </p>

        {/* City tracker strip -- embedded inside this card. */}
        <CityTracker phase={_state} onTab={onTab} />
      </BentoGridItem>

      {/* Final stats */}
      <BentoGridItem>
        <StatTile
          value="5,630"
          unit="m"
          dual={'/ ' + mToFt(5630).toLocaleString('en-US') + ' ft'}
          label="PEAK ALTITUDE"
          sublabel="Dolma La pass - Day 8"
          icon={<Icon name="landscape" size={20} />}
        />
      </BentoGridItem>

      <BentoGridItem>
        <StatTile
          value="22"
          unit="km"
          label="LONGEST TREK DAY"
          sublabel="Day 8 parikrama"
          icon={<Icon name="straighten" size={20} />}
        />
      </BentoGridItem>

      <BentoGridItem>
        <StatTile
          value="13"
          unit="days"
          label="YATRA COMPLETE"
          sublabel="All legs completed"
          icon={<Icon name="public" size={20} />}
        />
      </BentoGridItem>

      <BentoGridItem>
        <StatTile
          value="2"
          label="BORDER CROSSINGS"
          sublabel="Nepal to China and back"
          icon={<Icon name="public" size={20} />}
        />
      </BentoGridItem>

      <BentoGridItem>
        <StatTile
          value="-5 to +5"
          unit="C"
          label="COLDEST REACHED"
          sublabel="Dolma La pass overnight"
          icon={<Icon name="ac_unit" size={20} />}
        />
      </BentoGridItem>

      {/* Intermittent signal. Roaming on a home carrier held for our 2026
          group throughout, including the Parikrama. Observed, not a
          guarantee. Local SIM or hotel WiFi needed a VPN. */}
      <BentoGridItem>
        <StatTile
          value="7"
          unit="days"
          label="INTERMITTENT SIGNAL"
          sublabel="Roaming held for our 2026 group throughout"
          icon={<Icon name="wifi_tethering" size={20} />}
        />
      </BentoGridItem>
    </BentoGrid>
  );
}

// ---------------------------------------------------------------------------
// Main Hero export
// ---------------------------------------------------------------------------
export function Hero({ phase, onTab }: { phase: JourneyState; onTab: (t: Tab) => void }) {
  return (
    <section
      data-section="hero"
      className="border-b border-border bg-background px-4 py-6 md:px-6 md:py-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Phase variants */}
        <AnimatePresence mode="wait">
          {phase.phase === 'before' && (
            <motion.div
              key="before"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <BeforeBento state={phase} onTab={onTab} />
            </motion.div>
          )}

          {phase.phase === 'during' && (
            <motion.div
              key="during"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <DuringBento state={phase} onTab={onTab} />
            </motion.div>
          )}

          {phase.phase === 'after' && (
            <motion.div
              key="after"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <AfterBento state={phase} onTab={onTab} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
