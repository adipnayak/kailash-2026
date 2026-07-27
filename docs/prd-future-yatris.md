# PRD -- Kailash for Future Yatris (public release)

**Status:** v0.4 DRAFT. Three evidence sources folded in, plus corrections from an external safety review. **Not finalised: 6 of the 9 decisions in section 10 are still open.**
**Supersedes:** nothing. `docs/PRD.md` (v2.15) remains the spec for the product as built.

**Decision status (section 10):**

| | Decision | State |
|---|---|---|
| D1 | Visitor sets their own trip dates | **OPEN** |
| D2 | Whose voice is it | **OPEN** |
| D3 | Single itinerary | **RESOLVED (a).** One reference itinerary, clearly labelled. The route-scope label is now a release gate in the build spec |
| D4 | How prescriptive on medical | **RESOLVED, then revised.** Risk-based and clinician-led with a physician gate |
| D5 | Are field reports attributed | **OPEN** |
| D6 | Is this still the year-stamped URL | **OPEN** |
| D7 | What is success | **OPEN.** The one that most needs an answer |
| D8 | What may be published from the debrief call | **RESOLVED.** Anonymous group attribution, no names. The group should still be told |
| D9 | Editorial tone on how hard it is | **OPEN** |

Also resolved outside section 10: audience is evergreen (any future yatri), and both 5.3 disambiguations are closed.

**Verification status (section 11):** Ashtapad rate closed (500 Yuan per head, 3 to 4 hour round trip from Darchen). Still open: tipping norms, which carriers were confirmed working, the exact walking-descent distance, logged oximeter readings, and whether T10 is a data gap or a discoverability one.

**Next step:** none of the open decisions block `docs/prepare-reference-update.md` v1.1, which is locked and buildable. They block the wider public release only.

> **Note on this file:** `adipnayak/kailash-2026` is a PUBLIC repo. The debrief call was a private group session. All quotes from it are unattributed and no participant is named. See D8 before publishing anything from it to the site itself.

---

## 1. The problem

The site was built for one group, one trip, one set of dates: 7-19 July 2026, 23 yatris, four origin cities. It shipped the night before departure and worked. The trip ended 19 July 2026.

Since 20 July, every visitor lands in the `after` phase permanently. `computePhase()` in `app/src/lib/journey-state.ts:50` compares today against the hardcoded `RETURN_DATE = '2026-07-19'` (`app/src/lib/trip-data.ts:131`), and there is no path back out. Concretely, a stranger who opens the site today sees:

- Hero renders the completion bento: "Yatra Sampoorna (yatra complete)", 100% progress, days-since-return. No countdown, no prep card.
- Itinerary renders all 13 day chips deactivated -- `opacity-45`, muted, check icons -- because v2.14 treats every day as past once the trip is over.
- Prepare renders the checklist under the after-phase banner "your packing record for the trip".
- Weather shows a static trip summary.
- Reference is the only tab that still reads as intended.

So the single best preparation resource anyone in that group had access to now presents itself to a new yatri as somebody else's finished holiday. That is the thing to fix.

Separately, three independent bodies of feedback now exist from people who did the trip. That feedback is the real reason to reopen the product, and it is more valuable than the reframe itself.

---

## 2. Evidence base

Three sources, collected independently over roughly ten days.

**Source A -- written survey.** "Help Future Kailash Yatris" Google Form, 14 responses collected 18-19 July 2026 (the two travel days home). 12 substantive, 2 blank. Two responses appear to be a couple submitting near-identical answers. Two questions: what information did you wish was there but wasn't, and what else would you add.

**Source B -- post-trip debrief call.** Roughly one hour, about a week after return, auto-transcribed. Returning yatris, the trip's spiritual guide, and members of the NEXT group who are about to depart. Structured around three questions to the returning group: best moment, guidance for the next group, what you are taking forward. The last third is the incoming group asking direct logistics questions, which is the richest passage in any source.

**Source C -- Adip's field notes.** Twelve points written after the fact, 27 July. Different in kind from A and B: where those are recollection and sentiment, these are operational and mechanistic. Several state *why* something happens rather than just that it does, and two of them resolve questions the earlier sources left open.

Source B is not a duplicate of A. Source A is what people wanted from the *website*. Source B is what they told the next cohort to their faces, plus the questions that cohort asked. Source C is the operator-level detail neither group volunteered. Where sources disagree, the disagreement is itself a finding (see 4.3 and 5.3).

Transcript caveat: Source B's auto-transcription mangles names and Sanskrit terms throughout. Anything lifted from it needs checking before it goes near the site.

---

## 3. Source A -- survey themes, ranked by signal

| # | Theme | Mentions | What they said |
|---|---|---|---|
| T1 | **Cash: how much, in what form, for what** | 4 | "5000 yuan is not enough", "the amount of money to carry for personal use", "fixed cost of 5000 yuan to be paid", "financials - rates for horses / porters / Ashtapad" |
| T2 | **Altitude physiology and an oxygen plan** | 4 | SpO2 "often in the 70s, and at times even below 60%", HR 100-110, "we had not been adequately prepared"; "travel with an experienced high-altitude doctor"; "have a clear oxygen strategy before you leave... we received conflicting advice"; "definitely take oxymeter"; "a medical sos plan" |
| T3 | **Horses, horsemen, porters: how it actually works** | 3 | "accurate detailed information on the horse, horse man and porter and what happens if you carry a backpack and later decide to ride on the horse"; rates; "for luxury travellers - get porters" |
| T4 | **Packing too much / bag choreography** | 3 | "we all packed too many things and a lot of time energy wasted in packing unpacking"; "duffle bag should be given in Lhasa"; "unnecessary articles that need not be carried" |
| T5 | **Gear quality, not gear presence** | 3 | "the quality of the jacket. the quality of the backpack. the kind of rain gear"; "better waterproof jacket and beanies"; "importance of good hat, sunscreen, walking stick(s), electrolytes, hydration" |
| T6 | **Parikrama-specific packing rules** | 2 | "packing instructions for the Parikrama specific... how much one can carry, weight restrictions"; "the luggage allowance allowed in the Parikrama" |
| T7 | **Nasal dryness and nosebleeds** | 2 | "my nose bled... I wish I had known, I would have carried some nose drops for dryness" (x2) |
| T8 | **Connectivity content is factually wrong** | 1 | "connectivity portion needs to be modified as Indian mobiles are working throughout and even VPN requirement was not there" |
| T9 | **Acclimatisation was too short** | 1 | "need more time to acclimatize. 2 days in Lhasa is not enough" |
| T10 | **Timed itinerary, not just sequenced** | 1 | "a set itinerary with times for each activity" |
| T11 | **Export the checklist** | 1 | "one should be able to download the list in Excel (was not able to find that option)" |
| T12 | **Physical training runway** | 1 | "train for 6 months" |
| T13 | **Pacing / dead time** | 1 | "wasting time going too early to airports and wasting time at spots" |
| T14 | **Practice and ritual prep** | 1 | "take camphor mala, do anulom vilom, eat well and rest well" |

Three respondents also volunteered that the site was already comprehensive. The gaps are gaps at the margin of something that mostly worked.

---

## 4. Source B -- debrief call

### 4.1 New themes

| # | Theme | What came out of the call |
|---|---|---|
| **T15** | **Coming home is its own phase** | The most consistent thread in the first ten minutes, from five or six people independently. Breathlessness appearing *after* return, not during ("I didn't get breathless there but I was getting breathless back in Delhi"). Fatigue landing about a week late ("the fatigue actually set in once I got back... we were just on a high"). Sleeping nonstop for days. Not wanting to leave the house. Someone had posted to the group that it takes about a week to settle and several people said that was exactly right. The site models the return as a trophy screen. |
| **T16** | **Rest is a strategy, not a comfort** | "Rest, rest till you get to Mansarovar. Your target should be: I need to be at my fittest to START the parikrama." Explicitly: skip the Lhasa sightseeing, do not run around seeing the town or another temple, bank the energy. Reframed by the guide as "contain your energies". An energy-budget strategy stated nowhere on the site. |
| **T17** | **You cannot ride the whole parikrama** | Confirmed twice, unprompted, as hard fact: even on a horse there is a stretch of roughly 3 km and about 3 hours on the descent you must walk yourself. The most consequential logistics fact in any source, the direct answer to T3, and nowhere on the site. |
| **T18** | **The horseman can separate you from your group** | One yatri spent an entire second day alone because her horseman went ahead at his own pace. Her conclusion: "if people want to be together, the horsemen need to know." An instruction a yatri has to give in advance, and nobody knows to give it. |
| **T19** | **There is a second, non-parikrama itinerary** | Triggered by an incoming yatri whose husband has a leg fracture, and answered in detail. Vehicles reach Yamadwar and no further. Parikrama is out with a fracture because of T17. Still fully available: Ashtapad, Lake Mansarovar, Rakshas Tal, Darchen, Yamadwar. Hotels have lifts and are clean and simple. Airports are flat. Dirapuk has Indian-style squat toilets. Vehicle rescue from Dirapuk is possible and happened to at least one person on this trip. A whole persona the site does not model. |
| **T20** | **Ashtapad is the emotional peak and is undersold** | Named the high point by four separate people, cited more often than Dolma La. "Make the time to go there. It's not that hard. They say it's very far away. It's not far away. It's just up the hill." You sit by the river at the south face. One person spent an hour meditating there. Also a paid add-on (T1 asks for its rate) and an optional excursion. On the site, a minor mention. |
| **T21** | **Parikrama pacing has a rule** | Day one is much easier than day two. "Go slow. Stop often. There is no rush to the finish. At the end of the day you are just doing 12 km to the place you are going to stay the night. It doesn't matter if you reach at 6 or 7 or 8." The reason: it does not come around again. |
| **T22** | **The spiritual plan does not survive contact** | Near-universal and stated with real regret. Everyone had planned meditation, satsang, journaling. Almost nobody managed it. Causes named: hotel changes every single day, constant movement, and low oxygen. One participant put his execution at "not more than 40%". Only 30 to 45 minutes at Lake Mansarovar. The guide told the incoming group that protecting this time is now a personal responsibility and to expect a busy, high-mobility yatra. The site has a Pre-trip Spiritual Practices article and nothing about practice *during* the trip. |
| **T23** | **Audio is the practice that survives** | One yatri ran Om Namah Shivaya continuously for roughly 48 hours, walking and sleeping. The group walked behind him chanting for long stretches. Hanuman Chalisa on the bus was missed enough afterwards that someone started playing it in their car at home. The recommendation: bring good earphones, load the audio before you go. |
| **T24** | **Group cohesion was a deliberate protocol** | "Let's go in groups. You must have a few people around you at all times." Consciously decided, stuck to, and credited. Reinforced by the guide as the headline takeaway for the incoming group. Related: two people describe a porter handing them a second walking stick or physically holding their hand on the descent. |
| **T25** | **Months of pre-departure sessions were load-bearing** | The group ran shared sessions with their guide for months before departure. Repeatedly credited: people already knew each other, had a shared vocabulary, and had a framework to fall back on when things went wrong. The incoming group is doing the same and one member had watched every recorded session. The site models a T-minus logistics runway and no social or spiritual runway. |
| **T26** | **The yatra is supposed to continue afterwards** | The guide's closing frame: carry nothing forward and it was a temporary experience rather than a permanent one. Paired with an explicit warning that the group will drift apart within months without deliberate effort. Whatever the `after` phase becomes, this is the question it should hold. |

### 4.2 Survey themes the call reinforced

- **T2** got stronger and more concrete. Low oxygen is named as a direct cause of the failed spiritual plan (T22), not just a health risk. Framing offered to the incoming group: at about 18,000 ft oxygen is roughly half what it is at home, keep breathable oxygen near you, carry an oximeter. Several people had breathing difficulty; one describes panicking at Darchen the night before the parikrama and nearly withdrawing.
- **T7** picked up a causal mechanism: dehydration drives both the exhaustion and the nosebleeds. Direct advice was to bring nasal creams. T7 is not standalone, it is downstream of hydration.
- **T5** finally got specifications. Two walking sticks, not one, stated emphatically and corroborated by two people who were each handed a second stick mid-trek and found it transformative. Ankle-height waterproof boots, reason given: rain getting into socks. A poncho, buyable at the hotel there. Layers. Good earphones.
- **T4** was restated by the person best placed to know: "now that I have done the yatra, I would carry even less than I carried."
- **T12** picks up a caution: "you can do your prep, but it is only really when you get there that you realise a lot of it is not helping you, because you are dealing with the altitude."

### 4.3 Where A and B disagree

**On time and pace.** A says time was wasted (airports too early, dead time at spots). B says go slower, stop more often. Not in conflict once you separate *transit* time from *time at the sacred sites*. One person spent 30 to 45 minutes at Lake Mansarovar and wanted far more. The synthesis is sharper than either source: the problem is allocation, not total. Guidance should say where to spend time and where to refuse to.

**On Lhasa.** A says two days is not enough. B says do not run around in Lhasa. Combined, that is the actual advice: more days there, spent resting. The 2026 trip lost its Lhasa acclimatisation day to the permit delay (`docs/PRD.md` v2.15), so this group experienced the compressed version and is telling the next group not to accept it.

**On how hard to say it is.** Genuine, unresolved, and argued on the call. One view: deliberately undersell, keep material expectations low, because overselling ruins it. The opposing view, from someone who arrived frightened by other people's warnings: "never listen to anyone around you, it is very doable" -- and that fear cost her real distress the night before the parikrama. Someone reported meeting two people describing the same trip so differently she asked whether they had been on the same one. Capture this honestly rather than resolving it into a single tone. See D9.

### 4.4 Operational details worth keeping

- Hotels are clean, simple, decent, and have lifts. The Darchen hotel has rooms with a direct view of Kailash.
- Dirapuk has Indian-style squat toilets. Everywhere else is fine.
- Lunches are basic, fruit is provided, snacks are largely unnecessary because appetite drops at altitude. Hydration matters far more than food.
- It did not rain during this trip, but it rained the day before they arrived and the day after they left. Rain gear is not optional on the basis of one group's luck.
- The descent from Dolma La is the hard part, not the ascent. Route choice down is effectively made for you by your porter.
- The trip was in doubt until the last night before departure due to permit issues.
- One participant with an acute knee problem, in physiotherapy until departure, had no pain for the entire trip and had it return on getting home. Interesting, and specifically not something to generalise into advice.

---

## 5. Source C -- Adip's field notes

### 5.1 What these resolve

**T8 connectivity is now settled, and the hypothesis was right.** The scoping explanation holds: if you arrive from outside China with your phone on international roaming, you have network and data throughout, including the parikrama. No VPN needed, because roaming traffic tunnels back through your home carrier rather than transiting the Chinese internet. A local Chinese SIM or hotel WiFi does not do this and remains behind the GFW.

There is one operational step that neither earlier source had, and it is the part that actually makes it work: **set cellular network selection to manual and pin the local provider that carries data, instead of leaving it on automatic.** On automatic the phone keeps hopping between available networks, and the switching is what breaks the connection. This is a phone-setting instruction that has to be given before departure, and it is currently nowhere.

This takes the two existing Reference articles from "wrong" to "wrongly scoped", which is a rewrite rather than a rebuild. It also unblocks T23, though downloading audio rather than streaming remains the safer instruction.

**T5 gear specifications are now locked** where all three sources agree:
- **Two walking sticks, not one.** Adip's reason: balance. Triple-corroborated across all three sources and the single most repeated gear point in the whole corpus.
- **Boots that are waterproof AND support the ankle against twisting.** Source B gave the waterproofing rationale (rain into socks). Adip adds the ankle-twist rationale, which is the more serious of the two given the terrain in T28.
- **Electrolytes are mandatory, not optional**, because of sustained fluid loss. Tablets or capsules are the practical form since they do not need mixing with water. The site already carries salt caps in the meds list, but as an item rather than a requirement.

**T9 and T12 resolve into one statement.** The longer you acclimatise at altitude the better, there is no way to recreate the conditions at sea level, and altitude affects the fittest people too. That last clause is the one that kills the "I will just train harder" fallacy, and it sharpens the caveat B already hinted at: fitness is necessary and not sufficient.

**~~T14 is upgraded from ritual to intervention.~~ RETRACTED 2026-07-27** after external safety review. "Anulom vilom is the fastest way to raise your oxygen levels" has no reliable clinical basis, and Adip has confirmed it was general understanding from the trip rather than clinician-sourced. It stays in spiritual practices and must never sit alongside oxygen, medication or descent guidance.

What survives is the weaker and still useful observation: the two practices that survived the trip, breathing technique and mantra audio, are both ones that work while moving rather than requiring stillness and privacy. That is a plausible explanation for why they survived when journaling and seated meditation did not, and it is the basis for item 15. It is a claim about practicality, not physiology.

**T4 and T6 get their rule.** For the parikrama, carry only the bare minimum. Excess weight is unnecessary and unsupported. (See 5.3 for the part that needs disambiguating.)

### 5.2 New themes

| # | Theme | Detail |
|---|---|---|
| **T27** | **Diamox: what it does and what it costs you** | ~~The mechanism is that Diamox raises your respiratory rate and heart rate so the body oxygenates better.~~ **CORRECTED 2026-07-27 after external safety review.** Acetazolamide acts by stimulating ventilation; the heart-rate half of this was trip lore, not clinician-sourced, and framing tachycardia as the drug working is unsupported and unsafe, since a climbing pulse at altitude is also how HAPE and dehydration present. It therefore does **not** reframe T2 as originally written here. What survives: a raised respiratory rate is expected; some yatris reported it taking longer to fall asleep; dose is 125 mg twice daily (one 250 mg tablet split), described as a common prophylactic dose rather than the dose; an extended-release version exists at 500 mg once daily. On "mandatory", see D4 as revised: prophylaxis is risk-dependent, this ascent profile is high-risk, and guidance strongly recommends it for such profiles. |
| **T28** | **Dolma La is a hazard, not just an altitude** | The pass is very narrow, and carries slush, ice and standing water. Weather is unpredictable and it may be raining. The site currently represents Dolma La as a number (5,630 m, the red reference line on the altitude chart). It is the one place where the two locked gear specs -- ankle-supporting waterproof boots and two sticks -- stop being comfort items and start being the reason you do not fall. Combine with T17 (you walk this stretch regardless of whether you booked a horse) and B's "the descent is the hard part". |
| **T29** | **You lose water through breathing, not sweating** | Rest as much as possible, and drink even when you are not sweating, because at altitude you lose fluid through respiration. This is the mechanism under half the corpus. It explains the nosebleeds (T7), the exhaustion, and why hydration advice keeps outranking food advice. It matters because the normal cues for drinking -- thirst, heat, sweat -- are absent, so people under-drink while believing they are fine. A yatri who knows the mechanism drinks on a schedule instead of on a cue. |
| **T30** | **Facilities on the parikrama route** | Food and water are available throughout the parikrama. Public bathrooms are available. This meaningfully reduces what you need to carry and directly serves T4 and T6. See 5.3. |

### 5.3 Two things needing your disambiguation

**Facilities.** Two of your points read as contradictory: "carry only the bare minimum as you do not have facilities" and "food and water is available throughout the parikrama, even public bathrooms are available". My reading is that "no facilities" means no luggage handling, no charging, no showers, no shops, nowhere to store anything you brought -- while basic food, water and toilets do exist. If that is right the message is clean and reassuring: carry little precisely *because* the basics are provided. But this is the sentence that determines what people put in their pack, so it needs to be exact rather than inferred.

**Diamox ER dose.** You note the extended-release version is taken once daily but not at what dose. The site's existing content (`docs/PRD.md` v2.12, the capsule safety warning) states the SR protocol as once daily 500 mg, versus 125 mg twice daily for standard tablets. Your 250 mg split into two per day matches the standard protocol exactly. The ER figure needs confirming so the two do not contradict each other, because that section already exists specifically to stop people getting the two protocols mixed up.

---

## 6. What all of this says about the product

**A. The checklist answers "what" and never "which one" or "why".** Prepare has ~75 items across 15 categories. Every gear complaint in Source A is about an item that IS on the list, where the yatri did not know what standard to buy to. Sources B and C now supply the missing specifications. The failure is specification, not coverage, and we now have the specifications.

**B. Nothing on the site models money.** No fixed operator cost, no per-service rates (horse, horseman, porter, Ashtapad, tips), no personal-spend guidance, no currency-form guidance. Four people hit this and two had their trip constrained by it. Largest single hole, and no source fills it. It has to be sourced.

**C. Mechanism is the missing layer, and it is what turns facts into behaviour.** This is the clearest thing Source C adds. The site is full of correct instructions with the reasons removed. Drink water becomes a different instruction once you know you are losing it through your breath and your thirst cue will not fire. Two sticks is a different item once it is about balance on ice at a narrow pass. Waterproof boots is a different item once it is about not twisting an ankle. In every case the fact was already roughly present and the mechanism was not, and the mechanism is the part that makes someone actually comply. This should be a rule for the rewrite rather than a list of additions.

**Caveat added 2026-07-27.** Two examples originally listed here (elevated heart rate as Diamox working, anulom vilom as an oxygen intervention) have been retracted as unsourced. That is a warning about the pattern itself: supplying a mechanism is persuasive precisely because it changes behaviour, which makes an unsourced mechanism more dangerous than an unsourced fact. Every mechanism published needs a source, and where there is none the instruction goes out without one.

**D. The site under-modelled the body, and the cost was spiritual as well as medical.** We shipped a good Diamox regime, altitude chart, and acclimatisation article. We did not ship the lived reality: what your SpO2 will actually read, what is normal versus alarming, when to take oxygen and who decides, what happens if someone goes down. Source B adds the part that makes it urgent: hypoxia is the direct reason nearly everyone abandoned the practice they had spent months preparing. The physical and spiritual failures are the same failure.

**E. Sleep is the hidden variable connecting three themes.** T27 says Diamox delays sleep onset. B says nobody slept much. T15 says the fatigue lands a week after you get home. T22 says the practice plan collapsed. These are one causal chain: a drug that is mandatory and impairs sleep, plus altitude, plus a hotel change every night, produces a sleep debt that shows up as failed practice during the trip and as a delayed crash afterwards. No source states this connection and no single participant would see it, because each of them only lived one part. It is the strongest argument for the "coming home" content in item 17, and worth saying plainly.

**F. The site models one body and one path.** Full parikrama, on foot, healthy. Source B contains a detailed second itinerary for the yatri who cannot do the circuit, and the person asking was real, not hypothetical. Given the age profile of these groups this is not an edge case.

**G. The site ends at the airport.** Both the return-home crash (T15) and the carry-forward question (T26) are outside anything the product represents. The `after` phase is the natural home for both. The Diamox regime already extends to a post-descent buffer on 20-21 July, so there is data to build on.

**H. The best content in this project is other yatris talking.** Nothing we could write matches "you cannot ride the whole way", "tell your horseman you want to stay with your group", or "set your phone to manual network selection". Whatever else this becomes, it should be built to keep capturing this.

---

## 7. Gap analysis

| Theme | Already in the product | Actual gap |
|---|---|---|
| T1 Cash | FAQs has a "Cash" section | No rate card, no fixed-cost line, no personal-spend range, no denomination guidance. Needs to be first-class. **Unfilled by any source -- must be sourced** |
| T2 / T27 Altitude and Diamox | Diamox regime, Acclimatisation article, altitude chart | No SpO2 expectation bands, no oxygen decision rule, no escalation ladder, no SOS plan. Missing the mechanism that makes an elevated heart rate legible rather than frightening |
| T3 / T17 / T18 Horses and porters | FAQs "Porters and Horses" section | No rates, no weight limits, no booking mechanics. Missing the two facts that matter most: the mandatory walking descent, and instructing your horseman to keep you with the group |
| T4 / T6 / T30 Packing volume | 15 categories, ~75 items, `bagState` per day, Bag Transitions article | The list is additive by design. Nothing says what to leave home. Nothing states the parikrama minimum, and nothing says the basics are provided en route |
| T5 Gear quality | Checklist item labels | No specs. Now supplied and locked for sticks, boots and electrolytes |
| T7 / T29 Hydration and nasal care | Nasal gel is one row in a 12-row meds table | Not surfaced where it matters. Needs symptom-first framing and the respiratory-water-loss mechanism as the upstream cause |
| T8 Connectivity | Two articles on a GFW/VPN premise | **Resolved.** Rewrite to scope by connection type, and add the manual network selection step |
| T9 / T12 / T16 Acclimatisation, fitness, rest | Acclimatisation Rules article | Nothing about energy budgeting, declining optional activity in Lhasa, or the fact that altitude affects the fittest and cannot be trained for at sea level |
| T10 Timed itinerary | Timeline events with times | Times exist. Possibly discoverability. Check before building |
| T11 Excel export | None | Genuinely missing, most trivially shippable item in the corpus |
| T13 Pacing | None | Reframed by 4.3 as time allocation, not time waste |
| T14 / T22 / T23 Practice | Pre-trip Spiritual Practices article | Nothing about practice during the trip. Anulom vilom is filed as ritual when it is an oxygen intervention. Nothing about the audio practice that survived |
| T15 / T26 Coming home | None. `after` is a trophy screen | Entire missing phase |
| T19 Non-parikrama path | None | Entire missing persona, content already in the transcript |
| T20 Ashtapad | Minor mention | Undersold relative to how people experienced it. Also a cost line and an optional excursion |
| T21 / T28 Parikrama pacing and Dolma La | Day cards with distances; Dolma La as an altitude number | No pacing rule, no day-one-versus-day-two warning, and no description of the pass as a hazard |
| T24 Group cohesion | None | A protocol this group ran deliberately and credited |
| T25 Pre-departure runway | T-minus logistics only | No social or spiritual runway |

---

## 8. The reframe

**From:** a phase-aware companion for 23 named people on one dated trip, shared once on WhatsApp.

**To:** an evergreen preparation resource for anyone doing Kailash Mansarovar, with the July 2026 trip preserved as the worked example that gives it authority.

The 2026 trip is not baggage to be stripped out. It is the credential. Every generic Kailash page is written by an operator selling a package. This one has a timed 13-day itinerary, real altitude and weather data, a real Diamox regime, 14 written field reports, an hour of returning yatris briefing the next cohort, and a set of first-hand mechanistic notes. That is the differentiator, and it argues for keeping the trip visible and dated rather than sanding it into an anonymous guide.

What has to change is that the site must stop behaving as if the visitor is on that trip.

---

## 9. Proposed shape (provisional, contingent on section 10)

### P0 -- the site must work for a stranger

1. **Break the hardcoded date dependency.** `DEPART` / `RETURN_DATE` become a derived trip context. Everything downstream (phase, countdown, Diamox calendar, weather confidence, chip deactivation, city tracker) reads from it.
2. **Un-freeze the phases.** A visitor with no trip date gets a default "planning" state rather than falling through to `after`.
3. **De-personalise the identity layer.** "23 yatris from 4 origin cities" in `app/index.html:148` and `app/public/llms.txt:10`; title, OG description and JSON-LD all assert a specific dated event.
4. **Reframe the 2026 trip explicitly** as a reference itinerary from a specific operator on a specific route (fly Kathmandu to Lhasa, road via Purang), not as "the" Kailash itinerary. A future yatri on the Kerung overland or Lipulekh route would be actively misled today. Correctness, not positioning.
5. **Rewrite connectivity (T8).** Scope by connection type: roaming SIM from outside China works throughout including the parikrama and needs no VPN; local Chinese SIM and hotel WiFi remain behind the GFW. Add the manual network selection step as a pre-departure phone task. Now unblocked.

### P1 -- the content the sources asked for

6. **Money.** New Reference article: fixed operator cost, service rate card (horse, horseman, porter, Ashtapad, tips), personal spend range with a stated basis, currency form and denominations, where cash is and is not accepted, what to do if you run out. Every number sourced and dated.
7. **Altitude, Diamox, oxygen, and the medical SOS plan.** Expected SpO2 bands by day and altitude with the 2026 group's observed range stated plainly. The Diamox mechanism and its sleep cost, so an elevated heart rate is legible rather than alarming. A pre-departure oxygen decision rule to agree with your own physician. Red-flag escalation ladder. Who to call, where the nearest help is by day, and what evacuation from Dirapuk looks like.
8. **Horses, horsemen and porters.** Rates, weight limits, booking mechanics, mid-trek switching. Lead with the mandatory walking descent (T17) and the instruction to keep your horseman with your group (T18).
9. **The non-parikrama itinerary.** Second path for injured, older, or unwell yatris: vehicles reach Yamadwar and no further; Ashtapad, Mansarovar, Rakshas Tal and Darchen remain fully available; toilet and lift realities; rescue options.
10. **Parikrama packing rules and pacing.** The bare-minimum rule, what is provided en route (T30), weight limits, the duffle-versus-daypack split for D7-D9, plus the pacing rule: day two is harder than day one, go slow, stop often, arrival time does not matter.
11. **Gear specifications.** Upgrade checklist items from names to specs with the reason attached, starting with the three that are locked. Probably a new field on `CheckItem` rendered on expand, not a new tab.
12. **Hydration and the symptom index.** Lead with respiratory water loss and drinking on a schedule rather than a cue. Then nosebleed, headache, nausea, cough, sleeplessness, swelling: what it is, what to carry, when it stops being normal.
13. **A do-not-carry list.** The counter-list to the checklist.
14. **Energy budgeting and acclimatisation.** Arrive at Mansarovar at your fittest, decline optional activity in Lhasa, where to spend time versus where to refuse to (4.3), and the plain statement that altitude cannot be trained for at sea level and affects the fittest.
15. **Practice under altitude.** Lead with anulom vilom as an oxygen intervention and downloaded mantra audio as the practice that survives movement and hypoxia. Set the expectation that a stillness-and-privacy plan will not survive this trip.
16. **Fitness runway.** Training window, what to train, a self-test benchmark, and the honest caveat from item 14.
17. **Coming home.** New `after`-phase content: delayed fatigue, late-onset breathlessness, the week to settle, sleep debt as the likely mechanism (6E). Plus the carry-forward question. The Diamox post-descent buffer is the natural anchor.
18. **Dolma La as a hazard.** Narrow, slush, ice, standing water, unpredictable weather, and the stretch you walk regardless. The place where the gear specs stop being comfort items.
19. **Checklist export.** CSV/Excel download with current status.

### P2 -- the compounding loop

20. **Field reports as a first-class section.** Subject to D5 and D8. The three debrief questions are a good reusable template.
21. **Keep collecting.** Embed the feedback form. Better: run the debrief-call format after every group, because it produced more than the form did.
22. **Discovery.** A `github.io` subpath with no inbound path. If it is meant to be found it needs a real domain, real titles, and a reason for search and LLMs to surface it.

---

## 10. Open decisions (need Adip)

**D1. Does a visitor set their own trip dates?**
- (a) Fully date-agnostic. Drop the countdown, present Day 1-13 as a template. Simplest, loses the Diamox calendar, weather, and the phase engine.
- (b) Visitor enters their departure date once; everything re-derives from it.
- **Recommendation: (b).** Roughly one localStorage key plus replacing two constants with a context, and it reactivates most of what is already built. T15 and T27 strengthen this: a Diamox calendar that runs from your own test dose through your own post-descent buffer is only possible if the site knows your dates.

**D2. Whose voice is it?** (a) Adip's, first person. (b) Neutral third-person guide. **Recommendation: (a).** The authority comes from having done it, and Source C is written in that voice already.

**D3. Does it stay single-itinerary?** (a) One reference itinerary, clearly labelled. (b) Multiple route templates. **Recommendation: (a) now, structured so (b) is possible later.** Partly overtaken: T19 means a second path *within* the 2026 route is needed regardless.

**D4. How prescriptive do we get on medical content?** Now live rather than hypothetical. Source C states Diamox is mandatory and gives a dose. The site currently frames it as "Adip's prescription, compare with your own doctor". Publishing "mandatory, 250 mg split morning and evening" to strangers is a different level of exposure, and it is also the single most useful thing on the page. Options: keep it observational ("this is what we did and what we recorded"), or go prescriptive with heavier framing and an explicit see-your-physician gate. Shapes items 7, 12 and 15.

**D5. Are field reports attributed?** Named quotes are more powerful and need consent from the 2026 group. Anonymous is safe and weaker.

**D6. Is this still `adipnayak.github.io/kailash-2026`?** The URL asserts a year, which works against a future-yatri audience.

**D7. What is success?** No target exists. N future yatris using it, N field reports collected, search presence, or explicitly nothing. Determines whether item 22 matters at all.

**D8. What may be published from the debrief call, and does the group know?** Gates much of P1 as well as P2. The call was private and included health details, a named person's fracture, and one person's account of panicking the night before the parikrama. This repo is public. At minimum the group should be told the material is being used to help future yatris. Verbatim, paraphrased, named, or anonymous is your call and needs making before item 20 or any content item that quotes the call.

**D9. What tone on how hard it is?** Genuinely contested by the people who went (4.3). My read: state material facts plainly and without softening (T17, T28, SpO2, cold), and separately be reassuring about capability, since almost everyone who was frightened turned out to be capable. But it is an editorial call and it sets the voice of the whole site.

---

## 11. Things to establish before v1.0

**11.1 The two disambiguations in 5.3** -- facilities on the parikrama, and the Diamox ER dose. Both block content items.

**11.2 The rate card.** Every number in item 6 needs a source and a date. Ask the 2026 group what they actually paid. Second-hand numbers from blogs are worse than no numbers. This is the only major theme no source has touched.

**11.3 T17, the mandatory walking descent.** Stated twice on the call and treated as settled, but it is the most consequential claim we would publish and it determines whether an injured yatri attempts the circuit. Confirm the exact stretch, distance and duration with the operator.

**11.4 Which carriers actually worked.** T8 is resolved in principle. "Roaming from outside China" is confirmed by Adip and one survey respondent independently, which is reasonably solid, but naming the carriers that worked and the local provider to pin would make item 5 actionable rather than directional.

**11.5 T10, timed itinerary.** Times already exist in the timeline data. Find out whether the respondent missed them or found them insufficiently precise.

**11.6 SpO2 data.** Several people were tracking oximeter readings. If anyone logged them, that dataset is unique. It would turn item 7 from advice into evidence.

**11.7 Ashtapad.** Cost, booking, duration, and whether it is standard or an add-on. Four people called it the high point and the site barely mentions it.

---

## 12. Risks

- **Medical exposure.** See D4, now concrete rather than hypothetical.
- **Consent and privacy.** See D8. The debrief material is the most valuable content this project has and the most sensitive.
- **Route mismatch.** A future yatri on a different operator or route follows a plan that does not match theirs. Mitigated by P0 item 4, and it must land before any promotion.
- **Publishing T17 wrong in either direction.** Say the descent is optional and an injured yatri gets stranded at 5,600 m. Say it is mandatory when it is not and someone cancels a trip they could have done. Worth the extra verification pass.
- **Connectivity advice that is right for one visitor and wrong for another.** The T8 rewrite depends entirely on getting the scoping right. A yatri who reads "roaming works, no VPN needed", buys a local SIM, and skips the VPN has been actively harmed by us.
- **Stale data.** Rates, permit rules, connectivity and airline allowances drift year to year. Everything needs a visible "as of July 2026" stamp and an accepted decay rate.
- **Scope.** Items 6 to 19 are all new content, and content is the slow part. The build is small; the writing and sourcing is not.
- **Effort versus return.** D7 exists because this may be worth building regardless of whether anyone finds it.

---

## 13. Non-goals (carried forward from `docs/PRD.md`, still true)

Accounts, backend, payments, booking, real-time tracking, cross-yatri sharing, native app, photo galleries, comments. Adding a public audience does not add a server.

---

## 14. Change log

- 2026-07-27 v0.1 -- initial draft from the 14-response post-trip survey plus a read of the shipped product. 14 themes ranked, gap analysis, reframe proposed, 7 open decisions.
- 2026-07-27 v0.2 -- post-trip debrief call folded in as a second source. 12 new themes (T15-T26), including the return-home phase, the mandatory walking descent, the non-parikrama itinerary, the collapse of the spiritual plan under hypoxia, and Ashtapad as the actual emotional peak. Added 4.3 on where the sources disagree. P1 grew from 9 to 13 items. New decisions D8 (consent) and D9 (editorial tone).
- 2026-07-27 v0.4 -- corrections after an external safety review of the build spec. T27 corrected and the anulom vilom upgrade in 5.1 retracted, both confirmed by Adip as trip lore rather than clinician-sourced. 6C caveated: an unsourced mechanism is more dangerous than an unsourced fact, precisely because supplying a reason is what changes behaviour. D4 revised from prescriptive to risk-based and clinician-led. Scoped build decisions live in `docs/prepare-reference-update.md` v1.1.
- 2026-07-27 v0.3 -- Adip's field notes folded in as a third source. **T8 connectivity resolved** (roaming from outside China works throughout including the parikrama, no VPN; requires manual network selection pinned to the local data carrier) and moved from verification to a P0 rewrite. Gear specs locked for sticks, boots and electrolytes. Four new themes: T27 Diamox mechanism and its sleep cost, T28 Dolma La as a physical hazard, T29 respiratory water loss, T30 facilities available on the parikrama route. Anulom vilom reclassified from ritual to oxygen intervention, which partly explains T22. Two new syntheses in section 6: mechanism as the missing layer across the whole rewrite (6C), and sleep debt as the chain connecting Diamox, failed practice and the delayed crash on return (6E). Two items sent back for disambiguation (5.3). D4 upgraded from hypothetical to live.
