# Build spec -- Prepare and Reference update

**Status:** v1.1 LOCKED. Decisions resolved via /grill-me on 2026-07-27, then revised after an external safety review. Ready to build.

> **Release gates.** Two things must land before anything ships publicly: the medical rewrite in 4.5 and 4.6, and the route-scope label in 4.0. Everything else can proceed in the first build.
**Parent:** `docs/prd-future-yatris.md` v0.3. This is a scoped slice of it, not the whole thing.
**Sources:** July 2026 post-trip survey (14 responses), post-trip debrief call, Adip's field notes.

---

## 1. Scope

Update the Prepare and Reference tabs so they work for any future yatri, using everything learned from the 2026 trip.

**In scope:** `prep-data.ts`, `reference-data.ts`, `PreparationDashboard.tsx`, plus the connectivity correction wherever it lives (see 5).

**Explicitly out of scope:** the phase engine, `DEPART` / `RETURN_DATE` as a derived context, the countdown, the Overview and Itinerary tabs as features, de-personalising the identity layer, discovery and domain work, field reports as a section. All of that stays in the parent PRD.

**One deliberate exception.** The connectivity correction is a data-layer fact, not tab content, so it travels outside the two tabs. See section 5.

---

## 2. Decisions locked

| # | Decision | Resolution |
|---|---|---|
| 1 | Audience | Evergreen. Any future yatri, not just the next group. No absolute dates in content |
| 2 | Medical framing (D4) | **Risk-based and clinician-led, with a physician gate.** REVISED. State that this ascent profile is high-risk and that guidance strongly recommends prophylaxis for high-risk profiles, then route the regimen to the reader's clinician. No universal directives. See 2.1 |
| 2a | Sulfa | **No hard stop.** REVISED. Acetazolamide is a non-antibiotic sulfonamide and cross-reactivity with sulfa antibiotics is not established. A severe prior drug-allergy history still warrants clinician review. Also a live-site correction, see 4.5 |
| 2b | Heart rate | **Cut.** REVISED. Acetazolamide acts by stimulating ventilation. Framing tachycardia as the drug working is unsupported and unsafe, because a climbing pulse at altitude is also how HAPE and dehydration present |
| 2c | Anulom vilom | **Cut the clinical claim.** REVISED. Keep it as a grounding and breathing practice in Spiritual Practices. Never position it alongside oxygen, medication or descent |
| 2d | Post-return Diamox | **Reattribute, do not generalise.** REVISED. The buffer was one yatri's own prescription. Acetazolamide has no taper or rebound requirement (that is dexamethasone) and duration is normally tied to ascent profile and time at altitude |
| 3 | Unsourced content | Correct known-wrong facts immediately; mark genuine gaps as open rather than guessing. Everything carries an "as of July 2026" stamp |
| 4 | Cash model | 5,000 Yuan is the *suggested carry*, not a separate fixed charge. Horse and porter come out of it |
| 5 | Mechanism layer | **New optional `why?: string` field on `CheckItem`**, rendered whenever a row is expanded, regardless of status or optional-category |
| 6 | Reference shape | Extend where natural, merge the two connectivity articles, add 3 new. Net 11 articles |
| 7 | Non-parikrama path | Section inside the new Horses and Parikrama article, adjacent to the mandatory-descent fact that creates the need for it |
| 8 | Offline model | **The blackout was wrong.** Roaming cellular works throughout, including the parikrama |
| 9 | Correction scope | Full sweep. Treat connectivity as one data-layer fix across all surfaces |
| 10 | Operator content | Strip operator names, keep generic answers, phrased as "confirm with your operator" rather than as assertions |
| 11 | SpO2 | Publish observed ranges as **observation**, explicitly not a safety threshold. Decision rule goes on symptoms, not numbers |
| 12 | Provenance (D8) | Anonymous group attribution where it does the work. No names. Group should still be told the feedback is being used |
| 13 | De-dating | Full. 11 Prepare strings go relative; Diamox calendar renders `phaseLabel` offsets and drops the absolute date column |
| 14 | Prepare banner | After-phase banner becomes phase-neutral orientation copy, since after-phase is now the default state every visitor sees |
| 15 | Connectivity certainty | REVISED. Publish as an observed 2026 outcome, not a guarantee. `conn_status` for D7 and D8 goes to `'intermittent'`, not `'good'`. See 4.4 |
| 16 | Route scope | New. An above-the-fold label naming this as the 2026 Kathmandu-Lhasa-Purang reference route. Release gate |
| 17 | Mobile | New. Acceptance criterion only, not a workstream. See 7 |

### 2.1 Why risk-based rather than "mandatory"

The external review is right that acetazolamide prophylaxis is risk-dependent in standard guidance rather than universal, and that a fixed regimen should not be presented as applying to everyone. But generic hedging ("ask your clinician") throws away the part that helps.

This itinerary sleeps above 4,700 m, crosses 5,630 m, and does it on a compressed ascent profile. That is a high-risk profile by the same criteria the review cites, and guidance strongly recommends prophylaxis for high-risk profiles. So the accurate and useful sentence is: **this ascent profile is high-risk, prophylaxis is strongly recommended for profiles like it, and your clinician sets your regimen.** 125 mg twice daily is a common prophylactic dose and is described as such, never as the dose.

Verify the exact wording against the CDC Yellow Book high-altitude chapter before writing final copy rather than paraphrasing from memory.

---

## 3. Prepare tab

### 3.1 Schema change

Add one optional field to `CheckItem` in `app/src/lib/prep-data.ts`:

```ts
export interface CheckItem {
  id: string;
  label: string;
  blocking: string;
  defaultStatus: ItemStatus;
  suggested?: boolean;
  why?: string;        // NEW: mechanism / spec. Always visible on expand.
}
```

Additive and optional, so no localStorage migration and no existing item breaks.

### 3.2 Render change in `PreparationDashboard.tsx`

Currently `blocking` renders only when `isBlocking && !isOptionalCategory` (line ~159). Two consequences to fix:

- Copy vanishes the moment an item is ticked complete.
- **The entire Medical category is `optional: true`, so none of its blocking copy has ever rendered to anyone.** Same for Ayurvedic Medicines and Spiritual.

Render `why` on expand unconditionally, in muted rather than destructive styling, so it coexists with `blocking` without inheriting either condition. Leave `blocking` behaviour as is.

### 3.3 Connectivity category rewrite

Current items are wrong, not merely incomplete.

| Item | Action |
|---|---|
| `conn-vpn` "VPN installed and tested (Astrill recommended)" | Rewrite. VPN is only needed if you are on a local Chinese SIM or hotel WiFi, not if you are roaming |
| `conn-esim` "China eSIM purchased and installed" | Rewrite. A China eSIM puts you *behind* the GFW. International roaming on your home carrier does not |
| `conn-family-msg` "Pre-written offline message sent to family (Days 7-9 blackout)" | Remove. The blackout premise is wrong |
| `conn-offline-maps` | Keep. Still useful. Fix blocking copy that references "no data connectivity during Parikrama" |

New items:

- **International roaming activated with your home carrier before departure.** `why`: roaming traffic tunnels back through your home network rather than transiting the Chinese internet, which is why it is not subject to the Great Firewall.
- **Cellular network selection set to manual, pinned to the local carrier that carries data.** `why`: on automatic the phone keeps hopping between available networks and the switching is what breaks the connection. This is the step that makes roaming actually work, and it is the single most actionable connectivity fact in the corpus.
- **Mantra or bhajan audio downloaded for offline playback.** `why`: the practice most likely to survive the trip (T23), and downloading removes any dependency on connectivity holding.

### 3.4 New items from the field notes

Add with `why` populated. Placement in existing categories, no new categories needed except where noted.

| Item | Category | `why` |
|---|---|---|
| Second walking stick (two, not one) | Day Pack / Packing | Balance. Triple-corroborated across all three sources and the most repeated gear point in the corpus. Two people were handed a second stick mid-trek by a porter and described it as transformative |
| Boots: waterproof AND ankle-supporting | Footwear | Waterproofing keeps rain out of socks; ankle support is what stops a twist on the slush, ice and standing water at Dolma La |
| Electrolyte tablets or capsules | Health Kit | Sustained fluid loss makes these mandatory rather than optional. Tablets and capsules need no mixing, unlike powder sachets |
| Pee bags (solidifying) | Day Pack | So you are not urinating on sacred ground. Conduct, not convenience |
| Poncho-style rain cover | Clothing | Weather at the pass is unpredictable. Buyable locally if needed |
| Good earphones | Electronics | For the downloaded audio. See 3.3 |
| Nasal gel or drops | Health Kit | Already in the Reference meds list but not in the checklist. Two survey respondents had nosebleeds and had not thought to carry it |

Also upgrade existing items with `why` where the mechanism is now known: sunscreen, hat, hydration, oximeter, Diamox.

### 3.5 De-dating

11 absolute-date strings become relative:

- "arrive by 07 Jul" becomes "arrive by the day before Day 1"
- "depart 19 Jul or later" becomes "depart on or after the final day"
- "Indian Embassy NOC appointment confirmed (Day 2 in Kathmandu)" keeps the day number, drops the implied 2026 date
- "Days 7-9 blackout" is removed entirely with its item
- Remaining hits in blocking copy get the same treatment

Day numbers (Day 2, Day 8) are fine and stay. Absolute calendar dates go.

### 3.6 Provided-kit awareness

Operators commonly provide a duffle, backpack, side bag, warm cap and puffer jacket. People over-packed partly because that list lived in FAQs rather than where packing decisions happen. Surface it in Prepare, phrased as something to confirm with your own operator rather than as an assertion.

**Render it visually distinct from checklist requirements** -- a separate block, not tickable rows. A possibly-provided item sitting in the same visual language as a required one will be read as guaranteed, and someone arrives without a duffle.

### 3.7 Banner

Replace the after-phase banner string "Your packing record for the trip." with phase-neutral orientation copy: what the list is, that it is scoped to a 13-day Kailash parikrama, that ticks save to the device only, and that starred items are suggestions rather than requirements.

---

## 4. Reference tab

Net 11 articles: 9 today, minus 1 from the connectivity merge, plus 3 new.

### 4.0 Route-scope label (release gate)

Above the fold on the Reference tab, before any article: **this documents the July 2026 Kathmandu to Lhasa to Purang route.** Yatris on the Kerung overland route or the Indian MEA Lipulekh route will find the day structure, altitudes, bag choreography and connectivity picture do not match theirs.

This is a correctness gate, not positioning. The evergreen framing makes it more necessary, not less: a reader who has been told the site is for any future yatri has no other signal that the itinerary is one operator's.

### 4.1 NEW -- Money and Costs

The largest hole in the corpus, and the site currently states a figure the field contradicted ("We recommend 5,000 Yuan in cash").

Lead with the arithmetic, because it is what explains every complaint:

| Item | Cost | Note |
|---|---|---|
| Suggested cash to carry | 5,000 Yuan | This is a carry recommendation, not a separate charge |
| Horse + porter combo | 4,000 Yuan | You cannot take a horse without a porter |
| Porter only | 1,500 Yuan | |
| Ashtapad | 500 Yuan per head | 3 to 4 hour round trip from Darchen |
| Tips for horsemen and porters | **Not documented** | Open gap. Do not guess |

Then state the consequence plainly: carry 5,000, ride the parikrama and do Ashtapad, and 4,500 is already committed before a single meal. That leaves 500 Yuan for food, shopping and tips across the whole trip. Multiple yatris ran short, and this is why.

Worth stating alongside it: Ashtapad was named the high point of the trip by more people than Dolma La, and it costs an eighth of the horse.

Mechanics to include: services are user-pay, booked roughly a day in advance, arranged with the group before the parikrama begins. Where cash is and is not accepted. What to do if you run out. Everything stamped "as of July 2026".

### 4.2 NEW -- Horses, Porters and the Parikrama

**Lead with the fact that changes decisions:** even if you book a horse, there is a stretch on the descent that you must walk yourself. This is the direct answer to the survey's "what happens if I decide to ride part-way", and it determines whether an injured yatri should attempt the circuit at all.

**Publish the warning, omit the numbers.** The "roughly 3 km, about 3 hours" figures are still unverified (section 6), and a precise number is exactly what someone with a healing fracture would plan against. State that a walking stretch is unavoidable and that its length should be confirmed with your operator. Restore the figures once confirmed.

Then:

- **Tell your horseman you want to stay with your group.** One yatri spent an entire second day alone because her horseman simply went ahead at his own pace. This is an instruction you have to give in advance and nobody knows to give it.
- Rates cross-referenced to 4.1. You cannot take a horse without a porter.
- Porters carry your things and will physically steady you on the descent. Route choice down is effectively made for you by your porter, who judges what you can handle.
- **Pacing:** day one is easier than day two. Go slow, stop often. You are covering about 12 km to where you sleep, so arriving at 6 or 7 or 8 makes no difference. It does not come around again.
- **What is provided en route:** food, water and public toilets exist along the route but are unreliable in timing and quality, so carry a margin rather than nothing. Carry the bare minimum otherwise: no luggage handling, no charging, no showers, nowhere to store anything.

**Section: If you cannot do the parikrama.** Vehicles reach Yamadwar and no further. Still fully available: Ashtapad, Lake Mansarovar, Rakshas Tal, Darchen, Yamadwar. Hotels have lifts and are clean and simple; airports are flat. Dirapuk has Indian-style squat toilets. Vehicle rescue from Dirapuk is possible and happened on the 2026 trip.

**Section: Conduct on sacred ground.** Pee bags so you are not urinating on the mountain. Leave no trace. How to behave around pilgrims doing full-body prostrations, who take about four weeks to complete what you are doing in two or three days. Photography restraint. This is a parikrama, not a trek.

### 4.3 NEW -- Coming Home

Nothing on the site currently covers this and it was the most consistent thread in the debrief call.

- Fatigue lands roughly a week *after* you get back, not during. Several yatris described being on a high throughout and crashing once home.
- Breathlessness can appear after return rather than at altitude.
- Sleeping for days, and not wanting to leave the house or speak to anyone. This is common and it passes.
- Likely mechanism, worth stating: Diamox impairs sleep onset for some people, altitude impairs sleep, and a hotel change every night compounds both. The sleep debt shows up as failed practice during the trip and as a delayed crash afterwards.
- Continue the Diamox post-descent buffer through your return-home day plus 1 to 2 days. Do not stop abruptly.
- The carry-forward question: what you take from the yatra is what makes it permanent rather than temporary.

### 4.4 MERGE -- Connectivity (articles 2 + 3 become one)

Both current articles are built on the GFW/VPN premise and both are wrongly scoped. Merge and rewrite around connection type:

| Connection | 2026 observation | VPN needed? |
|---|---|---|
| International roaming on your home carrier, from outside China | Held throughout for our group, including the parikrama | No |
| Local Chinese SIM | Behind the Great Firewall | Yes |
| Hotel WiFi | Behind the Great Firewall | Yes |

**Frame the roaming row as an observed outcome, not a guarantee.** The evidence is two yatris from one group on one departure. Say so, and tell the reader to test their own carrier's roaming before departure because coverage and agreements change. Keep offline maps and downloaded audio as the dependable baseline that does not depend on any of this holding.

Include the manual network selection step (3.3) prominently. Keep the app-compatibility tables and Chinese-alternative guidance, rescoped to the local-SIM and WiFi cases where they still apply. Keep the download-before-you-go advice, which holds regardless.

**Open gap:** which specific home carriers were confirmed working, and which local provider to pin. Mark as open rather than guessing.

### 4.5 EXTEND -- Medicines and Diamox Protocol

- **Physician gate at the top of the article.** Explicit, given decision 2.
- **Risk framing, not a directive.** This ascent profile is high-risk; guidance strongly recommends prophylaxis for high-risk profiles; your clinician decides your regimen. 125 mg twice daily is described as a common prophylactic dose, not as the dose. See 2.1.
- **Diamox mechanism, corrected:** it stimulates ventilation, which is how it speeds acclimatisation. Expect a raised respiratory rate. **Say nothing that normalises heart rate.** Add explicitly: do not interpret pulse or SpO2 in isolation, follow your clinician's plan, and seek help for concerning symptoms.
- **Sulfa, corrected.** Remove "Sulfa allergy check FIRST" from the master meds table (`reference-data.ts` line 38, currently live). Replace with: acetazolamide is a non-antibiotic sulfonamide and cross-reactivity with sulfonamide antibiotics is not established, but a history of severe drug allergy still warrants clinician review before starting.
- **Sleep, as observation not mechanism.** Yatris in the 2026 group reported it taking longer to fall asleep. Pair with the documented side effects that plausibly explain it (tingling in fingers and toes, increased urination) rather than asserting a sleep mechanism.
- **Post-return dosing, reattributed.** Present the post-descent buffer as what one yatri's own clinician prescribed, not as guidance. Note that duration is normally tied to ascent profile and time at altitude, and that acetazolamide has no taper requirement (the rebound concern belongs to dexamethasone, a different drug). Update the existing "Do not stop abruptly" line in the protocol table accordingly, and reframe `diamox-regime.ts` bookend doses as one person's regimen.
- The ER/SR content already on the site is correct (500 mg once daily, take whole, do not cut) and needs no change.
- **Hydration, leading with the mechanism:** at altitude you lose water through respiration, not sweat. Your normal cues (thirst, heat, sweat) will not fire, so drink on a schedule rather than on a cue. This is the upstream cause of the nosebleeds and much of the exhaustion.
- **Symptom-first index:** nosebleed, headache, nausea, cough, sleeplessness, swelling. What it is, what to carry, when it stops being normal.
- Nasal gel promoted out of a single table row into the symptom index.

### 4.6 EXTEND -- Acclimatisation Rules

- **SpO2, as observation.** State that yatris in the July 2026 group recorded saturation in the 70s and at times below 60, with heart rates of 100 to 110. Label it explicitly as one group's readings and **not** a safety threshold. Note that oximeter readings at altitude are unreliable anyway (cold fingers, poor perfusion).
- **Decision rule on symptoms, not numbers.** The article already carries HACE and HAPE rows with emergency-descent guidance. Extend that existing table rather than building a parallel one: confusion, loss of coordination, breathlessness at rest, cough with froth means descend now.
- **Oxygen strategy:** agree in advance with your own physician under what circumstances you will use supplemental oxygen. The 2026 group received conflicting advice in the moment and that was the problem. Operators typically carry oxygen cylinders; a doctor typically does not accompany the group. Confirm both with yours.
- **No anulom vilom here.** The "fastest way to raise oxygen levels" claim has no reliable clinical basis and it came from trip lore, not a clinician. It must not appear in an article that also covers oxygen, medication and descent decisions. It moves to Spiritual Practices as a practice (4.8).
- **Rest as strategy:** your target is to be at your fittest when the parikrama *starts*. Decline optional sightseeing in the days before. Contain your energy.
- **Altitude cannot be trained for at sea level and affects the fittest people.** Fitness is necessary and not sufficient. Longer acclimatisation is always better.
- **Dolma La as a hazard, not just an altitude.** Narrow, with slush, ice and standing water, and unpredictable weather. This is where the boots and the two sticks stop being comfort items. Combine with the mandatory walking descent from 4.2.

### 4.7 EXTEND -- Bag Transitions

- Parikrama minimum: carry the bare minimum, with a margin for the unreliable-facilities case (4.2).
- What is provided en route, so people stop packing against a famine that is not coming.
- Strip the "YPO DUFFLE" table column heading and other operator names per decision 10.

### 4.8 EXTEND -- Pre-Trip Spiritual Practices

- **Set the expectation that the plan will not survive.** Almost everyone in the 2026 group had planned meditation, satsang and journaling. Almost nobody managed it. Causes: a hotel change every night, constant movement, and low oxygen.
- **What does survive:** downloaded mantra or bhajan audio, and anulom vilom. Both work while moving, rather than needing stillness and privacy, which is why they survived when the rest did not. Present anulom vilom purely as a grounding and breathing practice. **No oxygen, saturation or clinical claim of any kind**, and no adjacency to descent or medication decisions.
- Protecting practice time is a personal responsibility on a high-mobility trip.
- Retitle away from "Pre-Trip" only, since this now covers during-trip practice.

### 4.9 EXTEND -- FAQs

- Correct the 5,000 Yuan answer, cross-referencing 4.1.
- Strip operator names (Everest Travels, YPO, Marriott, St Regis) and the "July 7-17" insurance framing per decision 10.
- Rephrase remaining answers as "confirm with your operator", not as assertions. A generic "operators typically provide a duffle" is an unverified generalisation where the original was a verified fact, so the hedge is doing real work.

---

## 5. Connectivity full sweep (outside the two tabs)

Decision 9. String and enum edits only, no logic changes.

Per decision 15, the sweep removes the blackout without asserting reliable service. D7 and D8 go from `'offline'` to `'intermittent'`, **not** to `'good'`.

| File | Change |
|---|---|
| `lib/trip-data.ts` | Days 7 and 8 `conn_status: 'offline'` becomes `'intermittent'`. Days 4, 5, 6, 9, 10 stay `'intermittent'` but their VPN-premised labels get rescoped. All `conn_label` and `next_signal` strings referencing "No signal" and "Sherpa sat phone" |
| `components/ConnectivityRibbon.tsx` | Hardcoded headlines "They will be offline for ~3 days mid-trip (D7-D9)", "3 offline days completed", and the sat-phone note |
| `components/Hero.tsx` | Three `OFFLINE` stat tiles (before / during / after phase) |
| `public/llms.txt` | Line 34: "The Parikrama is offline (Days 7, 8, 9). No phone signal. Sherpa sat phone only." |

Note an existing internal inconsistency to fix while here: the data marks only D7 and D8 as offline, but the ribbon headline and `llms.txt` both claim three days.

---

## 6. Open gaps (mark, do not guess)

| Gap | Needed for |
|---|---|
| Tipping norms for horsemen and porters | 4.1 |
| Which home carriers were confirmed working, and which local provider to pin | 4.4 |
| Exact distance and duration of the mandatory walking descent | 4.2. Stated twice on the call and by Adip, but it is the most consequential claim being published and determines whether an injured yatri attempts the circuit |
| Logged oximeter readings, if anyone kept them | 4.6. Would turn observation into evidence |

---

## 7. Constraints

- **Anti-AI rules:** zero em-dashes, zero en-dashes, zero smart quotes, zero emojis in any rendered string or data file. Plain ASCII hyphens and straight quotes only.
- **Evergreen:** no absolute calendar dates in any new or edited content. Day numbers and T-minus offsets only.
- **Provenance:** anonymous group attribution on the passages that need it to be safe or credible (SpO2, the cash shortfall, the horseman separation, the delayed fatigue). No names anywhere.
- **Decay stamp:** rates, permit rules, connectivity and allowances all drift. Anything year-sensitive carries "as of July 2026".
- **Mobile acceptance criterion.** Prepare and Reference must be navigable at a 390 px viewport with `document.scrollWidth` equal to the viewport width, no overflowing elements outside intentional `overflow-x-auto` scrollers, and the 11-chip Reference strip reachable end to end. "It already handles 9" is not validation.

### 7.1 Mobile: what was verified

An external review reported the site was not responsive at 390 px. Checked against the live site on 2026-07-27. Most of it did not hold.

| Claim | Verdict |
|---|---|
| Page retains desktop width, overflows horizontally | **False.** `document.scrollWidth` is 390 at a 390 px viewport, and zero elements overflow outside intentional scrollers |
| No genuine mobile breakpoint | **False.** Base is 2 columns by design, scaling to 3 and 4 at md and lg, as specified in `docs/PRD.md` |
| Route strip cut off | **Observation right, diagnosis wrong.** It is a deliberate `overflow-x-auto` scroller. The trailing pill does look clipped, so the fix is a scroll affordance (edge fade or peek), not a breakpoint |
| Two-column stat cards overflow | **They fit.** 358 px container inside a 390 px viewport, no clipping. "Tight at 390" is a design opinion |
| Chart emits invalid-dimension warning | **Confirmed, real bug.** recharts logs `width(-1) and height(-1)`, twice, on the AltitudeChart responsive container |
| Icon-only nav is ambiguous on mobile | **Confirmed.** Inactive tab labels are `sr-only`. Already logged in `docs/audit-2026-06-22.md` |

Mobile is therefore not a release gate for this slice. Track the chart warning, the scroll affordance and the nav labels as separate follow-ups.

---

## 8. Change log

- 2026-07-27 v1.1 -- revised after external safety review. Medical content moved from prescriptive to risk-based and clinician-led (2.1): the "effectively mandatory" framing is replaced by "this ascent profile is high-risk, prophylaxis is strongly recommended for such profiles, your clinician sets the regimen". Sulfa hard stop removed as medically unfounded, including from live site copy. Two claims cut entirely after confirming with Adip that both were trip lore rather than clinician-sourced: acetazolamide normalising heart rate, and anulom vilom as an oxygen intervention. Post-return Diamox buffer reattributed to one yatri's own prescription rather than published as guidance. Connectivity softened from assertion to observed 2026 outcome, with D7 and D8 going to `'intermittent'` rather than `'good'`. Route-scope label added as a release gate. Unverified 3 km / 3 hour figures pulled while keeping the warning. Operator-provided items to render visually distinct from requirements. Mobile claims independently verified (7.1): four of six did not hold, one real bug found.
- 2026-07-27 v1.0 -- spec locked after /grill-me. 14 decisions resolved. Rates supplied by Adip during the session (horse+porter 4,000 Yuan, porter-only 1,500, Ashtapad 500 per head) which closed the largest content gap in the parent PRD. Two of the parent PRD's open items resolved by code inspection rather than discussion: the Diamox ER dose was already correct on the site, and the HACE/HAPE symptom table already exists in Acclimatisation and should be extended rather than duplicated.
