/**
 * Reference articles data.
 * Parsed verbatim from kailash-reference-content.txt (7 sections).
 *
 * Anti-AI: 0 em-dashes, 0 en-dashes, 0 smart quotes, 0 emojis.
 * Icon names confirmed present in @aliimam/icons dist.
 */

export type RefBlock =
  | { type: "prose"; body: string }
  | { type: "heading"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "ordered-list"; items: string[] }
  | { type: "unordered-list"; items: string[] }
  | { type: "callout"; tone: "info" | "warning" | "critical"; title?: string; body: string }
  | { type: "accordion"; items: Array<{ question: string; answer: string }> }
  | { type: "diamox-calendar" };

export interface RefArticle {
  id: string;
  title: string;
  icon: string;
  intro?: string;
  blocks: RefBlock[];
}

export const REFERENCE_ARTICLES: RefArticle[] = [
  {
    id: "medicines-and-diamox",
    title: "Medicines and Diamox Protocol",
    icon: "Pill",
    blocks: [
      {
        type: "callout",
        tone: "critical",
        title: "TALK TO YOUR DOCTOR FIRST",
        body: "Diamox (acetazolamide) is a prescription medicine. Nothing on this page is a prescription or medical advice. See your own doctor before you start it, share your full medical and allergy history, and let your doctor set your dose, start date and stop date. Everything below is context for that conversation, not a substitute for it.",
      },
      { type: "heading", text: "IS THIS A HIGH-RISK ASCENT PROFILE" },
      {
        type: "prose",
        body: "The CDC Yellow Book grades ascent risk for acute mountain sickness on two things: how high you sleep on your first day at altitude, and how fast you gain sleeping altitude after that. Sleeping above 3,400 m on day one at altitude is its own highest-risk band by that guidance, and so is gaining more than 500 m a day in sleeping altitude above 3,000 m without an extra acclimatization day for every 1,000 m gained.",
      },
      {
        type: "prose",
        body: "This itinerary does both. Day 4 goes from 1,380 m in Kathmandu to sleeping at 3,656 m in Lhasa in a single day, arriving by air. Day 5 adds a further 1,014 m to a 4,670 m sleeping altitude, with no extra acclimatization day built in for that jump. Later on the route you sleep above 4,700 m on multiple nights and cross Dolma La at 5,630 m, above the roughly 5,200 m ceiling the same guidance gives for what the body can fully adjust to.",
      },
      {
        type: "callout",
        tone: "warning",
        title: "HIGH-RISK ASCENT PROFILE",
        body: "By the Yellow Book's own criteria, this is a high-risk ascent profile. For high-risk profiles, that guidance strongly recommends acetazolamide prophylaxis and carrying dexamethasone for emergency use. It does not say the drug, or any one dose of it, applies to every person on every itinerary. Whether you take it, and at what dose, is a decision for you and your own doctor, made with this risk profile in front of them.",
      },
      {
        type: "callout",
        tone: "info",
        title: "ON THE 125 MG DOSE",
        body: "125 mg twice daily is a common prophylactic dose for adults in published guidance, usually started the day before ascent. It is a common dose, not the dose: published guidance gives 250 mg twice daily for body weight over 100 kg, pediatric dosing is by body weight, and your own doctor may set something different for your history. Confirm your dose, start date and stop date with your doctor before you travel.",
      },
      { type: "heading", text: "MASTER MEDICINES LIST" },
      {
        type: "table",
        headers: ["WHAT", "WHY", "WHEN", "NOTES"],
        rows: [
          ["Diamox", "Altitude prevention", "T-3 onwards", "Sulfa cross-reactivity not established. Severe drug allergy history warrants clinician review."],
          ["Ibuprofen", "Pain, NSAID", "As needed at altitude", "Hydrate. Check renal load."],
          ["ORS", "Dehydration", "Daily Days 5 to 10", "Even when not thirsty."],
          ["Imodium", "Stomach upset", "Tent-toilet leg backup", "Days 7 to 8 risk window."],
          ["Antacid", "Diamox comfort", "As needed", "Diamox metabolic acidosis."],
          ["Lip balm", "UV skin", "Hourly", "SPF 30+."],
          ["Sunscreen", "UV skin", "Every 2 h", "SPF 50+."],
          ["Yogi Kanthika", "Sore throat from cold dry mountain air", "As needed", "Ayurvedic. Lozenge-style pills."],
          ["Herbal Amritdhara", "Multi-purpose. Internal: stomach upset, gas, indigestion. External: cuts, joint pain, headache, cold/cough.", "As needed", "Ayurvedic capsules. Both internal and external use."],
          ["Kailas Jeevan", "Acidity, gas, joint relief. Cooling cream.", "As needed", "Ayurvedic multipurpose cream. Named for this trip context."],
          ["Ayr Saline Nasal Gel", "Nasal dryness at altitude", "Daily Days 3-10", "Aloe-based. Apply morning + evening."],
          ["Unived Salt Capsules", "Electrolyte replacement during sweat-heavy days", "Days 5-10", "Especially helpful on trek days."],
        ],
      },
      { type: "heading", text: "HYDRATION - WHY YOU WILL UNDER-DRINK WITHOUT NOTICING" },
      {
        type: "prose",
        body: "At altitude you lose water mainly through respiration, not sweat. Cold, dry mountain air pulls moisture out of every breath you exhale, and the drier and faster your breathing, including the raised respiratory rate that is part of how Diamox works, the more water leaves this way.",
      },
      {
        type: "prose",
        body: "The cues that normally tell you to drink, thirst, heat and visible sweat, are built for a hot, sweaty environment. They do not fire reliably in a cold, dry, high one. You can be genuinely behind on fluids while feeling fine, because the warning system itself is the wrong one for this environment.",
      },
      {
        type: "callout",
        tone: "warning",
        title: "DRINK ON A SCHEDULE, NOT ON A CUE",
        body: "Do not wait to feel thirsty. Set yourself a personal drinking schedule for the day and hold to it regardless of whether you feel like drinking. This is exactly why the ORS row in the master list above is marked \"even when not thirsty\": that instruction is not caution for its own sake, it is compensating for a thirst signal that will not fire when you need it to.",
      },
      {
        type: "prose",
        body: "The 2026 group's own experience traces back to this mechanism. Yatris reported nosebleeds, which dry nasal passages and low humidity make more likely when the body is also short on fluids, and much of the exhaustion reported through the trip is consistent with a fluid deficit that built up quietly over several days rather than any single bad day. Treat the schedule, not how you feel, as the instruction to follow.",
      },
      { type: "heading", text: "SYMPTOM-FIRST INDEX - WHAT TO CARRY AND WHEN IT STOPS BEING NORMAL" },
      {
        type: "prose",
        body: "The master list above is organised by medicine. If you have a nosebleed at 4,900 m, you should not have to scan a twelve-row table to find out what helps. This index is organised by symptom instead, covering what it is, what to carry for it, and when it stops being ordinary and becomes something to act on.",
      },
      {
        type: "table",
        headers: ["SYMPTOM", "WHAT IT IS", "WHAT TO CARRY", "WHEN IT STOPS BEING NORMAL"],
        rows: [
          [
            "Nosebleed",
            "Common at altitude. Dry air irritates the blood vessels lining the nose. It is a dryness problem, not a distinct illness.",
            "Ayr Saline Nasal Gel, already in the master list above. Apply it morning and evening from day 3 as prevention, not only after a nosebleed starts. Carry tissues.",
            "Bleeding that does not stop with steady pressure and leaning forward, is unusually heavy, or keeps recurring. That warrants medical attention rather than more gel.",
          ],
          [
            "Headache",
            "The most common early altitude symptom. On its own, a mild headache is part of ordinary acclimatization.",
            "Ibuprofen, already in the master list above. Stay on your hydration schedule (see above), since under-hydration makes an altitude headache worse.",
            "Headache severity and escalation are already defined in the Acclimatization Rules article's AMS Symptom Escalation Flow. That table is the authoritative escalation path for headache. Refer to it rather than judging severity here.",
          ],
          [
            "Nausea",
            "Common in the first day or two at a new altitude, and also a known Diamox side effect (see the side effects table above). Usually mild and settles with food and time.",
            "Antacid, already in the master list above, if it feels more like acidity. Take Diamox with food if the nausea is drug-related.",
            "Vomiting, especially alongside a headache that will not clear or any loss of coordination, is part of the Moderate AMS pattern in the Acclimatization Rules article's AMS Symptom Escalation Flow. Follow that table rather than treating vomiting as a standalone stomach issue.",
          ],
          [
            "Cough",
            "A mild dry cough from cold, dry air is common on its own and not automatically a red flag.",
            "Yogi Kanthika or Herbal Amritdhara, already in the master list above, for throat comfort. A buff or scarf over the mouth and nose helps warm and humidify the air you breathe.",
            "Cough is one of the defined HAPE markers in the Acclimatization Rules article's AMS Symptom Escalation Flow, specifically alongside severe breathlessness at rest. That table, not this one, is the authoritative line between a dry-air cough and an emergency. Refer to it rather than judging your own cough here.",
          ],
          [
            "Sleeplessness",
            "Common at altitude on its own, and yatris in the 2026 group also reported it taking longer to fall asleep on Diamox (see the sleep observation above), plausibly linked to two of its documented side effects, tingling and more frequent urination.",
            "Nothing altitude-specific beyond what is already in the master list. Discuss any sleep aid with your prescribing doctor given the drug interactions covered above.",
            "Sleeplessness alone is not an escalation trigger in the Acclimatization Rules article's AMS Symptom Escalation Flow. Escalate only if it appears together with the symptoms that table defines, not for poor sleep by itself.",
          ],
          [
            "Swelling",
            "Mild swelling of the hands, feet or face can occur at altitude. It is a separate, usually minor process from the cerebral and pulmonary edema in HACE and HAPE, despite the similar name.",
            "Nothing altitude-specific beyond staying on your hydration schedule (see above) and keeping rings and footwear loose enough to remove if needed.",
            "Swelling on its own is not a HACE or HAPE marker. If it appears together with confusion, severe breathlessness at rest, or the other markers in the Acclimatization Rules article's AMS Symptom Escalation Flow, treat it under that table, not as a swelling issue on its own.",
          ],
        ],
      },
      {
        type: "callout",
        tone: "critical",
        title: "THIS INDEX DOES NOT REPLACE THE ACCLIMATIZATION ARTICLE",
        body: "For headache and cough specifically, and for any combination of symptoms with confusion or severe breathlessness at rest, follow the AMS Symptom Escalation Flow in the Acclimatization Rules article. It is the single authoritative escalation path on this site, and nothing in this index overrides it.",
      },
      { type: "heading", text: "DIAMOX (ACETAZOLAMIDE) PROTOCOL" },
      {
        type: "table",
        headers: ["QUESTION", "STANDARD ANSWER", "YATRI-SPECIFIC CHECK"],
        rows: [
          ["What is it", "Carbonic anhydrase inhibitor. Stimulates ventilation, which is how it speeds acclimatization. Expect a raised respiratory rate as part of that mechanism.", "Confirm at doctor consult."],
          ["When to start", "T-3 to T-2 before arriving at the first high-altitude location.", "Doctor-led decision."],
          ["Common dose (prophylaxis)", "125 mg twice daily is a common prophylactic dose for most adults. Published guidance gives 250 mg twice daily for body weight over 100 kg. Not the dose for everyone.", "Doctor sets per yatri."],
          ["Duration", "Normally tied to your ascent profile and time at altitude; your doctor sets the end date. One yatri's own clinician had them continue twice daily through their return-home day plus a 1 to 2 day buffer, shown as an example in the regime calendar below.", "Doctor confirms exact dose and end date."],
          ["Taper", "Most protocols do not require a taper at this dose.", "Doctor confirms."],
          ["Sulfa allergy check", "Acetazolamide is a non-antibiotic sulfonamide. Cross-reactivity with sulfonamide antibiotics is not established.", "A history of severe drug allergy still warrants clinician review before starting."],
          ["Alternative to Diamox", "Ginkgo Biloba (less effective but viable), if your doctor chooses not to prescribe Diamox for any reason.", "Doctor confirms alternative dose."],
          ["Pregnancy or breastfeeding", "Discuss with doctor.", "Doctor confirms."],
        ],
      },
      {
        type: "callout",
        tone: "critical",
        title: "PULSE AND SPO2 ARE NOT A VERDICT",
        body: "Do not read a pulse or SpO2 number on its own and decide you are fine, or not fine. Both move for many reasons at altitude, including Diamox itself, dehydration, exertion and altitude illness, and a rising pulse is not a sign the drug is working. Follow your own doctor's plan for what to watch and when to act, and seek help for symptoms that worsen or feel wrong to you, rather than for a number on a screen.",
      },
      { type: "heading", text: "CAPSULES VS TABLETS - DO NOT SPLIT CAPSULES" },
      {
        type: "callout",
        tone: "critical",
        body: "Capsules cannot be safely split. Three problems: powder spills make dosing inconsistent; if it is an extended-release SR or ER capsule, breaking it destroys the timed-release mechanism and dumps the full dose at once; the capsule cannot be resealed accurately.",
      },
      { type: "heading", text: "CHECK YOUR STRIP LABEL FIRST" },
      { type: "prose", body: "Before you take your first dose, read the strip the pharmacy gave you." },
      {
        type: "table",
        headers: ["Strip says", "Form", "Protocol"],
        rows: [
          ["Iopar SR, Diamox SR, Acetazolamide ER, XR, or SR", "Extended-release 500 mg capsule", "ONCE daily. Take whole. Do not cut. Different protocol entirely from the 125 mg twice-daily plan below. Ask your doctor to confirm."],
          ["Acetazolamide 250 mg (no SR or ER marker) capsule", "Plain immediate-release capsule", "Do not cut. Capsules cannot be split safely. Ask your pharmacy for 250 mg TABLETS instead, so you can split them in half (125 mg twice daily per the regime calendar below)."],
          ["Acetazolamide 250 mg tablet", "Standard tablet", "Splittable. Half tab twice daily per the regime calendar below. This is the canonical regime."],
          ["Acetazolamide 125 mg tablet", "Pre-split tablet", "Take one whole twice daily per the regime calendar below. No cutting needed."],
        ],
      },
      {
        type: "callout",
        tone: "warning",
        body: "If you ended up with SR or ER capsules instead of standard tablets, do NOT just take half. The regime calendar below ASSUMES standard 250 mg tablets. Confirm your formulation with the prescribing doctor before your first dose.",
      },
      { type: "heading", text: "DIAMOX REGIME CALENDAR" },
      {
        type: "callout",
        tone: "info",
        body: "Example regime for the Mumbai cohort (28 Jun to 21 Jul), shown as one worked example, not a protocol for every yatri. Your doctor sets your own start date, dose, and end date for your ascent profile and time at altitude.",
      },
      { type: "diamox-calendar" },
      { type: "heading", text: "ABOUT THE POST-DESCENT DATES" },
      {
        type: "prose",
        body: "The two dates after return in the calendar above (20 and 21 Jul) were one yatri's own clinician's prescription: continue twice daily for a short buffer after reaching home rather than stopping the same day. Acetazolamide does not carry a taper requirement; that concern belongs to dexamethasone, a different drug. Whether and how long to continue after descent is normally tied to your ascent profile and time at altitude, and is set by your own doctor.",
      },
      {
        type: "callout",
        tone: "info",
        body: "If you have onward travel after the parikrama, your own doctor decides whether and how long to continue Diamox for your itinerary and medical profile. There is no fixed buffer that applies to every yatri's return schedule.",
      },
      { type: "heading", text: "DIAMOX COMMON SIDE EFFECTS" },
      {
        type: "table",
        headers: ["SIDE EFFECT", "FREQUENCY", "WHAT IT FEELS LIKE", "WHEN TO ESCALATE"],
        rows: [
          ["Paresthesias (tingling fingers, toes, face)", "Very common", "Mild pins-and-needles first 2 to 3 days", "Usually fades. If severe or persistent, doctor."],
          ["Frequent urination", "Very common (diuretic)", "Wake 1 to 2 times at night", "Hydrate aggressively. Do not reduce water."],
          ["Altered taste", "Common", "Carbonated drinks taste flat or metallic", "Self-limited. Avoid carbonation."],
          ["Mild nausea", "Common", "First 1 to 2 days", "Take with food."],
          ["Drowsiness", "Common", "Mild", "Avoid driving or piloting. Let it pass."],
          ["Photosensitivity", "Common", "Skin burns faster in sun", "Reapply sunscreen aggressively."],
          ["Increased breathing rate", "Expected mechanism", "Subjective shortness of breath at rest", "This is the drug working."],
          ["Kidney stones", "Rare", "Flank pain", "Stop drug. Doctor immediately."],
          ["Severe rash or Stevens-Johnson", "Rare but serious", "Spreading rash, fever", "Stop drug. Emergency immediately."],
          ["Severe metabolic acidosis", "Rare", "Confusion, deep rapid breathing", "Stop drug. Doctor immediately."],
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "SLEEP, AS REPORTED BY THE JULY 2026 GROUP",
        body: "Yatris in the July 2026 group reported it taking longer to fall asleep. Two of the side effects in the table above, the tingling in fingers and toes and the more frequent trips to pee, plausibly explain part of that, and altitude itself disrupts sleep independent of any medication. This is one group's observation, not a claimed mechanism, and it does not change your dose or your own doctor's plan.",
      },
      { type: "heading", text: "CLASS-LEVEL DRUG INTERACTIONS TO DISCUSS WITH THE DOCTOR" },
      {
        type: "table",
        headers: ["DRUG CLASS", "INTERACTION WITH DIAMOX"],
        rows: [
          ["NSAIDs (ibuprofen, naproxen)", "Reduce renal clearance. Can increase Diamox levels and risk of metabolic acidosis at altitude. Use lowest effective NSAID dose and hydrate."],
          ["Aspirin (high-dose)", "Same renal interaction. Low-dose cardiac aspirin usually fine but confirm."],
          ["Other carbonic anhydrase inhibitors (topiramate, methazolamide)", "Additive metabolic acidosis. Do not stack."],
          ["Loop diuretics or thiazides", "Additive electrolyte loss (potassium). Monitor."],
          ["Lithium", "Diamox can reduce lithium levels. Doctor adjusts dose."],
          ["Allopurinol", "Shared renal clearance pathway. Monitor uric acid. Standard dose usually fine."],
          ["Methotrexate", "Increased methotrexate toxicity risk."],
          ["Metformin", "Increased metabolic acidosis risk. Doctor evaluates."],
          ["Aminoglycoside antibiotics", "Increased ototoxicity risk."],
          ["Berberine and other glucose-lowering supplements", "Diamox can shift metabolic state. Monitor blood sugar if diabetic or prediabetic."],
          ["Vitamin C, methylfolate, B12, D3, K2", "No significant interaction expected."],
          ["Ursodeoxycholic acid", "No significant interaction expected."],
          ["NAC (N-acetylcysteine)", "No significant interaction expected. Mildly renoprotective."],
          ["Omega 3 fish oil", "No significant interaction expected."],
        ],
      },
      {
        type: "callout",
        tone: "warning",
        body: "The yatri must hand a written list of their entire medication and supplement stack to the prescribing doctor before the Diamox Rx is written.",
      },
      { type: "heading", text: "QUESTIONS TO ASK YOUR DOCTOR" },
      {
        type: "ordered-list",
        items: [
          "Do I have any history of severe drug allergy that you should review before prescribing Diamox?",
          "What dose of Diamox do you recommend for my body weight and medical history?",
          "Should I take it prophylactically from T-3, or only if symptoms appear?",
          "Are there any drugs or supplements in my current stack that interact with Diamox?",
          "What are my safe NSAID limits at altitude with Diamox?",
          "What is my personal pee-clear hydration baseline?",
          "What is the escalation protocol if I develop severe paresthesias, rash, or breathing difficulty?",
          "Do I need a glucose-monitoring plan given Diamox metabolic effects?",
          "Should I update any of my chronic medications (dose or timing) for the trip duration?",
          "If you have any reason to avoid Diamox for me, what is the alternative (Ginkgo Biloba dose and duration)?",
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "DISCLAIMER",
        body: "This is reference information for trip planning, not medical advice. Diamox is a prescription medication. The yatri must consult their own doctor for prescription, dose, and interactions with their personal medication stack. Do not take any drug listed here without the prescribing doctor's confirmation that it is safe for the yatri's specific health profile.",
      },
    ],
  },

  {
    id: "connectivity",
    title: "Connectivity by Connection Type",
    icon: "Wifi",
    intro:
      "This site used to say the parikrama was a three-day blackout and built its advice on the Great Firewall / VPN premise for everyone. That was wrong for the common case. What actually matters is which of three connection types you are on, not whether you are 'in Tibet.'",
    blocks: [
      { type: "heading", text: "THE THREE CONNECTION TYPES" },
      {
        type: "table",
        headers: ["CONNECTION TYPE", "2026 OBSERVATION", "VPN NEEDED"],
        rows: [
          ["International roaming, home carrier, from outside China", "Held throughout for our 2026 group, including the Parikrama", "No"],
          ["Local Chinese SIM (including a China eSIM)", "Behind the Great Firewall", "Yes"],
          ["Hotel WiFi", "Behind the Great Firewall", "Yes"],
        ],
      },
      {
        type: "prose",
        body: "Roaming traffic tunnels back through your home carrier's network rather than transiting the Chinese internet, which is why it is not subject to the Great Firewall. A local SIM and hotel WiFi both put your traffic on the Chinese internet, which is why both need a VPN.",
      },
      {
        type: "callout",
        tone: "warning",
        title: "OBSERVED, NOT GUARANTEED",
        body: "The roaming row above is an observed 2026 outcome, not a promise: the evidence is two yatris from one group on one departure. Test your own carrier's roaming before you depart, since coverage and roaming agreements between carriers change. Offline maps and downloaded audio, not connectivity holding, are your dependable baseline regardless of connection type.",
      },
      { type: "heading", text: "THE STEP THAT MAKES ROAMING ACTUALLY WORK" },
      {
        type: "callout",
        tone: "critical",
        title: "SET NETWORK SELECTION TO MANUAL",
        body: "As soon as you have signal in Tibet, go into your phone's network settings, turn off automatic network selection, and manually pin the local carrier that is confirmed to carry data. On automatic, the phone keeps hopping between available networks, and that switching is what breaks the connection. This is the single most actionable connectivity fact in this corpus.",
      },
      {
        type: "callout",
        tone: "info",
        title: "OPEN GAP: CARRIERS AND PROVIDER NOT YET CONFIRMED",
        body: "Which specific home carriers were confirmed working, and which local provider to pin, are not documented for this route. This article will not guess a name. Confirm your own carrier's roaming agreement before departure, and confirm the local provider to pin with your operator or group once you have signal in Tibet.",
      },
      { type: "heading", text: "CONNECTIVITY BY LOCATION (AS OF JULY 2026)" },
      {
        type: "table",
        headers: ["LOCATION", "DAYS", "ROAMING (HOME CARRIER)", "LOCAL SIM / HOTEL WIFI"],
        rows: [
          ["Kathmandu", "D1, D2, D11, D12", "Normal home-network service", "Excellent"],
          ["Lhasa", "D3, D4, D10", "Held for our 2026 group", "Good, VPN needed"],
          ["Purang", "D5, D10", "Held for our 2026 group", "Moderate, VPN needed"],
          ["Mansarovar", "D5, D6", "Held for our 2026 group", "Limited, phone only at hotel"],
          ["Darchen", "D7, D9", "Held for our 2026 group", "Limited"],
          ["Dirapuk", "D7", "Held for our 2026 group", "Very limited"],
          ["Dolma La", "D8", "Held for our 2026 group", "None"],
          ["Zuthulphuk", "D8", "Held for our 2026 group", "Very limited"],
        ],
      },
      {
        type: "callout",
        tone: "info",
        body: "If you have not heard from the yatri during the parikrama, that is not unusual. Even where roaming held for our 2026 group, it is one observation, not a guarantee for every carrier, route or year. A day or two of quiet is not a cause for concern.",
      },
      { type: "heading", text: "IF YOU ARE ON A LOCAL SIM OR HOTEL WIFI: WHAT IS BLOCKED" },
      {
        type: "prose",
        body: "Everything in this section describes the Great Firewall as it affects a local Chinese SIM or hotel WiFi. None of it applies if you are roaming on your home carrier, since that traffic never enters the Chinese internet.",
      },
      {
        type: "table",
        headers: ["SERVICE", "BLOCKED", "WORKAROUND"],
        rows: [
          ["WhatsApp", "Yes", "A tested VPN reconnects, or use WeChat as fallback."],
          ["Google (search, maps, drive, gmail)", "Yes", "A tested VPN reconnects, or download Maps.me offline before entry."],
          ["Instagram, Facebook, YouTube", "Yes", "A tested VPN reconnects."],
          ["iMessage, FaceTime", "Mostly yes", "A tested VPN reconnects."],
          ["WeChat", "No (allowed by design)", "Useful Tibet-side backup channel."],
          ["Banking and payment apps", "Variable", "Do critical actions before entry."],
          ["Streaming (Netflix etc.)", "Yes", "Skip. Download offline content before entry."],
        ],
      },
      { type: "heading", text: "COMMUNICATION APPS" },
      {
        type: "table",
        headers: ["App", "Works on local SIM / WiFi", "Notes", "Chinese alternative"],
        rows: [
          ["WhatsApp", "Blocked", "VPN required", "WeChat"],
          ["Facebook Messenger", "Blocked", "VPN required", "WeChat"],
          ["Instagram", "Blocked", "VPN required", "Xiaohongshu (RED)"],
          ["Facebook", "Blocked", "VPN required", "Weibo"],
          ["X (Twitter)", "Blocked", "VPN required", "Weibo"],
          ["Telegram", "Unreliable", "VPN often required", "WeChat"],
          ["Gmail", "Blocked", "VPN required", "Outlook"],
          ["Google Meet", "Blocked", "VPN required", "Zoom"],
          ["Zoom", "Usually works", "Most reliable Western option", "-"],
          ["Microsoft Teams", "Usually works", "Generally accessible", "-"],
          ["WeChat", "Works", "China's primary comms app -- install and verify before you go", "-"],
        ],
      },
      { type: "heading", text: "Maps and navigation" },
      {
        type: "table",
        headers: ["App", "Works", "Notes"],
        rows: [
          ["Google Maps", "Limited / blocked on local SIM or WiFi", "Not reliable behind the Great Firewall"],
          ["Apple Maps", "Generally works", "Default for iOS users"],
          ["Maps.me", "Excellent offline", "Download Tibet region before departure. Works regardless of connection type."],
          ["Organic Maps", "Excellent offline", "Open-source alternative to Maps.me. Works regardless of connection type."],
          ["Amap (Gaode)", "Works", "China's local map app"],
          ["Baidu Maps", "Works", "China's other local map app"],
        ],
      },
      {
        type: "callout",
        tone: "warning",
        body: "For this yatra, you will not need navigation much (the operator handles all routing). But offline maps are still useful for orientation, and they are the one thing here that does not depend on any connection type holding. Download Tibet region in Maps.me or Organic Maps before departure.",
      },
      { type: "heading", text: "Email" },
      {
        type: "table",
        headers: ["App", "Works on local SIM / WiFi", "Notes"],
        rows: [
          ["Gmail", "VPN required", "Both web + app blocked"],
          ["Outlook", "Generally works", "Recommended for the trip"],
          ["Yahoo Mail", "Variable", "Inconsistent reachability"],
          ["Apple Mail", "Works for non-Gmail accounts", "iCloud Mail works; Gmail accounts via Apple Mail still need VPN"],
        ],
      },
      { type: "heading", text: "Cloud storage" },
      {
        type: "table",
        headers: ["App", "Works on local SIM / WiFi", "Notes"],
        rows: [
          ["Google Drive", "VPN required", ""],
          ["Google Photos", "VPN required", ""],
          ["Dropbox", "Inconsistent", "Sometimes works, sometimes not"],
          ["OneDrive", "Usually works", ""],
          ["iCloud", "Usually works", ""],
        ],
      },
      {
        type: "callout",
        tone: "warning",
        body: "Keep offline copies on your device of: passport, visa, insurance, flight tickets. Do not rely on cloud retrieval, regardless of connection type.",
      },
      { type: "heading", text: "Search and translation" },
      {
        type: "table",
        headers: ["App", "Works on local SIM / WiFi", "Notes"],
        rows: [
          ["Google Search", "Blocked", "Use Bing or DuckDuckGo"],
          ["Google Translate", "Blocked", "Use Microsoft Translator or Apple Translate"],
          ["Microsoft Translator", "Works", "Download offline English-Chinese pack before departure"],
          ["Apple Translate", "Works", "Download offline packs before departure"],
          ["Pleco", "Works", "Best Chinese-English dictionary; offline-capable"],
        ],
      },
      {
        type: "callout",
        tone: "warning",
        body: "Download offline language packs before you leave: English <-> Chinese for navigation, Hindi <-> English for the group, plus Tibetan if you want signage support. This holds regardless of connection type.",
      },
      { type: "heading", text: "VPN OPTIONS (LOCAL SIM OR HOTEL WIFI ONLY)" },
      {
        type: "prose",
        body: "A VPN is only relevant if you plan to use a local Chinese SIM or hotel WiFi. If your home carrier's roaming holds, you do not need one. Common VPN options that have historically worked behind the Great Firewall: ExpressVPN, NordVPN, Surfshark, Astrill. VPN reliability is a moving target -- what worked last month may fail today.",
      },
      {
        type: "callout",
        tone: "critical",
        body: "If you are going local SIM or WiFi, install AND test your VPN before entering China. Downloading or activating VPN services from inside China is difficult -- the app stores themselves are throttled. The day you arrive is the worst day to discover your VPN does not work.",
      },
      { type: "heading", text: "Payment apps" },
      {
        type: "table",
        headers: ["App", "Works", "Notes"],
        rows: [
          ["Visa / Mastercard", "Limited", "Accepted at major hotels and airports; not at smaller shops"],
          ["Google Pay", "Blocked on local SIM or WiFi", ""],
          ["Apple Pay", "Limited", "Some merchants only"],
          ["WeChat Pay", "Limited for foreign visitors", "Requires Chinese bank linkage or temporary tourist mode (recently rolled out for international cards)"],
          ["Alipay", "Limited for foreign visitors", "Same as WeChat Pay; tourist mode available"],
          ["Cash (CNY)", "Always works", "Carry enough for incidentals, tips, food not covered by the operator"],
        ],
      },
      {
        type: "callout",
        tone: "warning",
        body: "Carry CNY cash in small denominations for personal expenses and emergencies. The operator covers meals and accommodation, but you will want cash for snacks, water, souvenirs, and tips.",
      },
      { type: "heading", text: "PRE-DEPARTURE SETUP" },
      {
        type: "prose",
        body: "Set up for whichever connection type you plan to rely on. Most of the 2026 group relied on roaming; a local SIM or hotel WiFi is the fallback path if your carrier's roaming does not hold.",
      },
      { type: "heading", text: "If roaming on your home carrier" },
      {
        type: "unordered-list",
        items: [
          "Activate international roaming with your home carrier before departure.",
          "Confirm the roaming plan is live before you leave home, not after arrival.",
          "Set cellular network selection to manual and pin the local carrier that carries data, as soon as you have signal in Tibet.",
          "Test your own carrier's roaming before you rely on it. Coverage and agreements change.",
        ],
      },
      { type: "heading", text: "If going local SIM or hotel WiFi" },
      {
        type: "unordered-list",
        items: [
          "Purchase and install a China eSIM (or arrange a local SIM), and confirm it activates on arrival.",
          "Install a VPN and actually test it against a foreign server before you fly, not just install it.",
          "WhatsApp installed and logged in before departure, since first-time sign-ins are unreliable behind the Great Firewall.",
          "WeChat installed, verified, and a small balance loaded if you want to try paying with it.",
        ],
      },
      { type: "heading", text: "Regardless of connection type" },
      {
        type: "unordered-list",
        items: [
          "Offline maps downloaded (Tibet region in Maps.me or Organic Maps).",
          "Mantra or bhajan audio downloaded for offline playback.",
          "Passport, visa and insurance scans saved offline on the device.",
          "Emergency contacts saved offline, not just in the cloud address book.",
          "Important PDFs (permits, tickets, hotel confirmations) downloaded to device storage.",
          "Offline language packs downloaded (Microsoft Translator or Apple Translate, English <-> Chinese).",
          "This site saved as a home-screen icon so it behaves like a native app during the trip.",
        ],
      },
      { type: "heading", text: "FALLBACK HIERARCHY WHEN CONNECTIVITY DROPS" },
      {
        type: "ordered-list",
        items: [
          "Confirm network selection is set to manual and pinned to the carrier that actually carries data. Single most common fix, and it applies whether you are roaming or local.",
          "If on a local SIM or hotel WiFi, toggle the VPN off and on.",
          "Switch VPN server location. Try Hong Kong, Singapore, Japan.",
          "Switch between WiFi and mobile data. Hotel WiFi sometimes filters more aggressively than a local SIM.",
          "Wait 30 minutes. Great Firewall enforcement varies through the day.",
          "Use WeChat as fallback. Works without a VPN.",
          "Switch to the operator-issued China phone for low-grade emergencies.",
          "Operator sat phone. Genuine emergency only, regardless of connection type.",
        ],
      },
      { type: "heading", text: "WHAT FAMILY SHOULD KNOW" },
      {
        type: "callout",
        tone: "info",
        title: "WHAT FAMILY SHOULD INSTALL",
        body: "Install WeChat before the yatri's departure as a backup communication channel. WeChat works inside Tibet without a VPN. If the yatri is on a local SIM or hotel WiFi rather than roaming, WeChat is the most reliable backup channel.",
      },
      { type: "heading", text: "Add the site to your home screen" },
      {
        type: "prose",
        body: "On iPhone: open the site in Safari, tap the share icon, scroll to 'Add to Home Screen'. On Android: open the site in Chrome, tap the three-dot menu, select 'Install app' or 'Add to home screen'. The site then behaves like a native app -- launches without browser chrome, loads instantly from cache, and works during the trip even when connectivity is intermittent.",
      },
    ],
  },

  {
    id: "money-and-costs",
    title: "Money and Costs",
    icon: "Wallet",
    intro:
      "What the parikrama actually costs against what most yatris carry, and why the gap catches people out. Rates below are as of July 2026 and will drift; confirm current pricing with your operator before you travel.",
    blocks: [
      { type: "heading", text: "THE RATE CARD (AS OF JULY 2026)" },
      {
        type: "table",
        headers: ["ITEM", "COST", "NOTE"],
        rows: [
          ["Suggested cash to carry", "5,000 Yuan", "A carry recommendation, not a separate charge"],
          ["Horse and porter combo", "4,000 Yuan", "You cannot take a horse without a porter"],
          ["Porter only", "1,500 Yuan", "-"],
          ["Ashtapad", "500 Yuan per head", "3 to 4 hour round trip from Darchen"],
          ["Tips for horsemen and porters", "Not documented", "Open gap. Do not guess. See below."],
        ],
      },
      {
        type: "callout",
        tone: "warning",
        title: "RATES DRIFT",
        body: "These figures are as of July 2026, supplied by yatris who were on the ground that month. Confirm current pricing with your operator before you travel. Do not treat them as fixed.",
      },
      { type: "heading", text: "THE ARITHMETIC THAT EXPLAINS THE COMPLAINTS" },
      {
        type: "prose",
        body: "Carry the suggested 5,000 Yuan. Book a horse and porter for the parikrama (4,000 Yuan) and do Ashtapad (500 Yuan per head), and 4,500 Yuan is already committed before a single meal, before any shopping, and before any tip. That leaves 500 Yuan out of the original 5,000 Yuan for food, shopping and tips across the entire trip. Yatris in the July 2026 group reported running short of cash for exactly this reason, and for two of them it materially constrained the trip.",
      },
      {
        type: "prose",
        body: "Ashtapad is worth the 500 Yuan. It was named the high point of the trip by more people than Dolma La, and it costs an eighth of the horse and porter combo.",
      },
      { type: "heading", text: "TIPS FOR HORSEMEN AND PORTERS" },
      {
        type: "callout",
        tone: "warning",
        title: "OPEN GAP, NOT A FIGURE",
        body: "Tipping norms for horsemen and porters are not documented for this route. This article will not guess a number or offer a range. Treat any tip as a separate discretionary line on top of the 500 Yuan of headroom above, budget for it accordingly, and confirm expectations with your operator or group before the parikrama begins.",
      },
      { type: "heading", text: "HOW PAYMENT ACTUALLY WORKS" },
      {
        type: "unordered-list",
        items: [
          "Horses, porters and Ashtapad are user-pay services. The operator does not include them in the trip cost.",
          "Bookings are made roughly a day in advance, not before you leave home.",
          "Requirements are arranged with the group before the parikrama begins, once the group can see who wants a horse, who wants a porter only, and who is doing Ashtapad.",
          "These are cash transactions in Yuan. Card and app payment options covered elsewhere on this site (see Connectivity by Connection Type) are unreliable outside major hotels and airports, so plan to pay for these services in cash.",
        ],
      },
      { type: "heading", text: "IF YOU RUN OUT" },
      {
        type: "prose",
        body: "There is no documented ATM or card fallback for the parikrama leg. If your cash is running low, say so to your operator and group early, before a payment is due, rather than after. Plan your carry amount against the arithmetic above rather than assuming a top-up option on route.",
      },
    ],
  },

  {
    id: "horses-porters-and-parikrama",
    title: "Horses, Porters and the Parikrama",
    icon: "Footprints",
    intro:
      "How the horse and porter system works on the parikrama, and the one fact that should shape your decision before anything else, including whether to attempt the circuit at all.",
    blocks: [
      { type: "heading", text: "THE FACT THAT CHANGES DECISIONS" },
      {
        type: "callout",
        tone: "critical",
        title: "A WALKING STRETCH IS UNAVOIDABLE",
        body: "Even if you book a horse for the parikrama, there is a stretch on the descent that every rider must walk on foot. This holds regardless of fitness, or of which horse or porter you have. If you are weighing whether to attempt the circuit at all, including with a healing injury such as a fracture, plan around this fact first: a horse does not remove the need to walk this stretch yourself. The exact distance and duration of this stretch are not yet confirmed for this route. Do not plan against a specific number; confirm the length of the stretch with your operator before you decide.",
      },
      { type: "heading", text: "TELL YOUR HORSEMAN TO STAY WITH YOUR GROUP" },
      {
        type: "callout",
        tone: "warning",
        title: "GIVE THIS INSTRUCTION BEFORE YOU SET OFF",
        body: "One yatri in the July 2026 group spent an entire second day alone on the route because their horseman rode ahead at a pace of their own choosing, not the group's. Nobody tells you in advance that you need to give this instruction, so give it yourself, before you set off each day: tell your horseman you want to stay with your group.",
      },
      { type: "heading", text: "RATES" },
      {
        type: "prose",
        body: "Current horse and porter rates, including the combo price and the open question on tipping, are covered in full in the Money and Costs reference article rather than repeated here. The one rule to know in advance: you cannot take a horse without also taking a porter. A horse-only booking is not offered.",
      },
      { type: "heading", text: "WHAT YOUR PORTER DOES" },
      {
        type: "prose",
        body: "Porters carry your things and, on the descents, physically steady you as you walk. In practice, your porter also makes the route choice down: they judge in the moment what you can handle and choose the path accordingly, more than you choosing it yourself.",
      },
      { type: "heading", text: "PACING: DAY TWO IS HARDER THAN DAY ONE" },
      {
        type: "prose",
        body: "Day one is the easier of the two days; day two is harder, and this is where pacing decisions matter most. Go slow and stop often on both days. You are covering about 12 km to reach where you sleep each night, so arriving at 6, 7 or 8 in the evening makes no practical difference. This day does not come around again, so there is no advantage to rushing it.",
      },
      { type: "heading", text: "WHAT IS PROVIDED EN ROUTE" },
      {
        type: "unordered-list",
        items: [
          "Food, water and public toilets exist along the route, but timing and quality are unreliable. Carry a margin rather than nothing.",
          "Carry the bare minimum otherwise. There is no luggage handling, no charging, no showers and nowhere to store anything on the parikrama.",
        ],
      },
      { type: "heading", text: "IF YOU CANNOT DO THE PARIKRAMA" },
      {
        type: "callout",
        tone: "info",
        title: "THE PARIKRAMA IS NOT THE WHOLE TRIP",
        body: "If the mandatory descent above rules out the circuit for you, most of the yatra remains fully available without it: Ashtapad, Lake Mansarovar, Rakshas Tal, Darchen and Yamadwar are all reachable without walking the parikrama. Vehicles reach Yamadwar and no further. Hotels along the way have lifts and are clean and simple, and airports are flat. Dirapuk, the parikrama's overnight stop, has Indian-style squat toilets. Vehicle rescue from Dirapuk is possible: it happened on the 2026 trip.",
      },
      { type: "heading", text: "CONDUCT ON SACRED GROUND" },
      {
        type: "prose",
        body: "This is a parikrama, a circumambulation, not a trek. Carry pee bags so you are not urinating on the mountain, and pack out everything you bring in. Leave no trace.",
      },
      {
        type: "prose",
        body: "Pilgrims performing full-body prostrations around the mountain are common on the route. Yatris in the July 2026 group noted that a full prostration circuit takes about four weeks, against the two or three days most yatris take on foot or horse. Give them room, keep a respectful distance, and be restrained with photography.",
      },
    ],
  },

  {
    id: "bag-transitions",
    title: "Bag Transitions - The 4-Bag System",
    icon: "Backpack",
    intro: "Knowing which bag is where on each day is the single biggest operational unlock.",
    blocks: [
      { type: "heading", text: "THE 4 BAGS" },
      {
        type: "table",
        headers: ["#", "BAG", "SOURCE", "ROLE"],
        rows: [
          ["1", "Main suitcase or duffel 50 to 70 L", "Yatri brings from home", "Checked baggage home to KTM and KTM to Lhasa. Stays in Lhasa hotel storage Days 5 to 10."],
          ["2", "Trek duffle ~50 L", "Operator distributes Day 2", "Trek-leg primary. Porters carry on Parikrama Days 7 to 10."],
          ["3", "Personal Parikrama daypack 20 to 25 L with hip-belt", "Yatri brings (new purchase)", "Always with the yatri Day 1 onward. Carries everything irreplaceable."],
          ["4", "Spare daypack + sidebag", "Operator distributes Day 2", "Spare or backup."],
        ],
      },
      { type: "heading", text: "WHAT STAYS WHERE (10 PHASES)" },
      {
        type: "table",
        headers: ["PHASE", "MAIN SUITCASE", "OPERATOR DUFFLE", "PERSONAL DAYPACK"],
        rows: [
          ["Days 1, 2 (KTM)", "Kathmandu hotel room", "Not yet distributed (Day 2 PM)", "With yatri"],
          ["Day 3 (KTM to Lhasa)", "Checked on flight", "Loading begins evening", "Cabin"],
          ["Days 3, 4 (Lhasa)", "Lhasa hotel room", "Loading complete by Day 4 evening", "With yatri (sightseeing)"],
          ["Day 5 (Lhasa to Mansarovar) THE HANDOFF", "Stays in Lhasa hotel storage (next 5 nights)", "Travels with group", "Cabin baggage on the flight"],
          ["Days 5, 6 (Mansarovar)", "Lhasa", "At hotel", "With yatri"],
          ["Days 7, 8, 9 (Parikrama)", "Lhasa", "Porters carry. Meets at each tent or hotel.", "Always with yatri. 4 to 6 kg target. The critical bag."],
          ["Day 10 (Darchen to Lhasa) THE REUNION", "Back in hand at Lhasa hotel", "Travels with group", "With yatri"],
          ["Day 11 (Lhasa to KTM)", "Checked on flight", "Lighter load", "Cabin"],
          ["Days 11, 12, 13 (KTM return)", "Kathmandu hotel room", "With group", "With yatri"],
        ],
      },
      { type: "heading", text: "5 CRITICAL BAG RULES" },
      {
        type: "ordered-list",
        items: [
          "Days 7 to 10 critical items NEVER go in the main suitcase. It is locked in Lhasa for 5 nights.",
          "Personal daypack contents on Day 8 = every must-not-lose item. If porters delay the duffle, you survive Day 8 on what is in the daypack.",
          "Daypack weight ceiling: 6 kg. Above 7 kg on Day 8 is miserable. Pack twice, weigh once.",
          "Suitcase reserve = lost-bag insurance. Keep a month of personal meds, spare power bank, and one clean return-trip outfit in the suitcase.",
          "The handoff moment (Day 5 morning): confirm with the Lhasa hotel front desk. Get a printed claim ticket. Photograph it. Keep it in the daypack documents pouch.",
        ],
      },
      { type: "heading", text: "PARIKRAMA MINIMUM" },
      {
        type: "callout",
        tone: "info",
        title: "PACK LIGHT, WITH A MARGIN",
        body: "Carry the bare minimum on the parikrama, but build in a margin rather than packing to the exact minimum. Facilities exist along the route but are unreliable, so a margin covers the gap rather than a spare kilo of things you will not use. Food, water and public toilets exist along the route, but timing and quality are unreliable. What does not exist: luggage handling, charging, showers, or anywhere to store what you brought. See the Horses, Porters and the Parikrama reference article for the full detail on what is and is not available en route.",
      },
      { type: "heading", text: "AIRLINE WEIGHT ALLOWANCES" },
      {
        type: "callout",
        tone: "warning",
        body: "Numbers below are typical for these routes. Verify with your operator before packing day. The LXA-Purang leg is the binding constraint for Days 5-10 packing.",
      },
      {
        type: "table",
        headers: ["Leg", "Carrier", "Check (kg)", "Cabin (kg)", "Notes"],
        rows: [
          ["BOM -> KTM (Day 1)", "Confirm with operator", "30", "7", "Standard international economy"],
          ["KTM -> LXA (Day 3)", "Confirm with operator", "20", "5 to 7", "High-altitude route, lower limits common"],
          ["LXA -> Purang (Day 5)", "Confirm with operator", "10 to 20", "5", "Small plane, strict limits, LiPo over 100 Wh restricted, no drones"],
          ["Purang -> LXA (Day 10)", "Confirm with operator", "10 to 20", "5", "Same as Day 5"],
          ["LXA -> KTM (Day 11)", "Confirm with operator", "20", "5 to 7", "Same as Day 3 reverse"],
          ["KTM -> BOM (Day 13)", "Confirm with operator", "30", "7", "Standard international economy"],
        ],
      },
    ],
  },

  {
    id: "customs-and-immigration",
    title: "Customs and Immigration Tips",
    icon: "ShieldCheck",
    intro: "Tibet customs at Lhasa airport on Day 3 is the strictest immigration checkpoint of the trip.",
    blocks: [
      { type: "heading", text: "PHONE-CLEAN PROTOCOL (T-2)" },
      {
        type: "prose",
        body: "Tibet customs will scroll the phone gallery. The following content is confiscated, detained, or used as grounds for refusal of entry.",
      },
      {
        type: "table",
        headers: ["CONTENT TYPE", "ACTION BEFORE T-2"],
        rows: [
          ["Dalai Lama photographs (any context)", "Delete from gallery and downloads. Clear iCloud cache."],
          ["\"Free Tibet\" content", "Delete. Including social media bookmarks."],
          ["Political books or magazines on the Tibet situation", "Remove from Kindle or iBooks downloads."],
          ["Maps of Tibet showing borders different from Chinese cartography", "Delete. Use Maps.me Tibet which follows Chinese cartography."],
          ["Flags or imagery of the Tibetan flag", "Delete."],
          ["News articles critical of Chinese policy", "Delete. Clear browser history."],
          ["Pictures of Taiwan in a sovereign-nation context", "Delete."],
          ["Social media posts referencing the above", "Delete."],
        ],
      },
      {
        type: "prose",
        body: "Empty the phone gallery aggressively. A small gallery (under 500 items) gets cleared faster than a 50,000 photo gallery.",
      },
      { type: "heading", text: "ALLOWED (NO NEED TO HIDE)" },
      {
        type: "table",
        headers: ["CONTENT TYPE", "STATUS"],
        rows: [
          ["Family photos, selfies, personal pictures", "Fine"],
          ["General travel photos", "Fine"],
          ["Religious imagery of Lord Shiva, Hindu deities, non-political Buddhist imagery", "Fine. The yatra is religious. This is expected."],
          ["Maps.me Tibet (Chinese cartography)", "Fine"],
          ["Operator brief and branded materials", "Fine. Proves you are on an organised trip."],
        ],
      },
      { type: "heading", text: "CCC CERTIFICATION CHECK (POWER BANKS AND ELECTRONICS)" },
      {
        type: "unordered-list",
        items: [
          "Verify the CCC mark physically on the power bank casing before packing.",
          "If buying new, choose Anker or Xiaomi or brands that publish CCC certification.",
          "Capacity ceiling: most airlines allow up to 20,000 mAh in carry-on. Above this, restricted.",
          "Pack power banks in carry-on only. Lithium batteries in checked baggage trigger automatic confiscation.",
        ],
      },
      { type: "heading", text: "WHAT TO BRING PRINTED (IN CASE THE PHONE FAILS)" },
      {
        type: "unordered-list",
        items: [
          "Passport (original) plus 2 photocopies",
          "Tibet Group Permit (operator-issued)",
          "Chinese Group Visa (operator-issued, stamped in passport)",
          "Travel insurance policy with helpline number",
          "Flight tickets KTM to Lhasa and Lhasa to KTM",
          "Hotel confirmation (operator's letter)",
          "Emergency contact card",
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "DAY 2 EMBASSY NOC VISIT",
        body: "The Indian Embassy NOC is operator-coordinated. The yatri shows up at the embassy with the group. Operator handles paperwork. Bring: passport (with valid Chinese Group Visa stamped), one photocopy of the passport bio page, a modest collared shirt and pants (embassy dress code). Routine same-morning visit.",
      },
    ],
  },

  {
    id: "acclimatization-rules",
    title: "Acclimatization Rules",
    icon: "Mountain",
    intro: "The biggest risk on this trip is not the pass. It is acute mountain sickness (AMS) from sleep-altitude accumulation.",
    blocks: [
      { type: "heading", text: "CLIMB HIGH, SLEEP LOW" },
      {
        type: "prose",
        body: "Sleep altitude matters more than peak altitude. You can visit higher than you sleep (briefly) and recover. You cannot sleep higher than your body has acclimatized to and recover overnight.",
      },
      {
        type: "prose",
        body: "This reference itinerary builds this in (Day 3 to 4 Lhasa rest, Day 5 to 6 Mansarovar rest, Day 7 Dirapuk pre-pass), but the yatri must understand the principle to interpret their own symptoms correctly.",
      },
      { type: "heading", text: "AMS SYMPTOM ESCALATION FLOW" },
      {
        type: "table",
        headers: ["LEVEL", "WHAT IT FEELS LIKE", "ACTION"],
        rows: [
          ["Normal acclimatization", "Mild headache, slight breathlessness on exertion, waking 1 to 2 times at night to pee, slight nausea on Day 1 at altitude.", "Continue. Hydrate. Rest. Normal Diamox dose."],
          ["Mild AMS", "Persistent headache despite ibuprofen, poor appetite, fatigue beyond expected, trouble sleeping.", "Stop ascending. Rest at current altitude. Hydrate. Ibuprofen 400 mg every 6 h max. Do not ascend further until headache clears."],
          ["Moderate AMS", "Severe headache, vomiting, ataxia (cannot walk a straight line heel-to-toe), breathlessness at rest.", "DESCEND immediately. Oxygen if available. Operator Sherpa team has cylinders."],
          ["HACE (Cerebral Edema)", "Confusion, severe ataxia, personality change, drowsiness escalating to coma.", "EMERGENCY DESCENT. Oxygen + dexamethasone. Operator sat phone for evacuation."],
          ["HAPE (Pulmonary Edema)", "Severe breathlessness at rest, cough with pink frothy sputum, gurgling in chest, lips blue.", "EMERGENCY DESCENT. Oxygen + nifedipine. Operator sat phone for evacuation."],
        ],
      },
      {
        type: "callout",
        tone: "critical",
        title: "THE DESCENT RULE",
        body: "If symptoms worsen or are not clearly improving in 12 to 24 hours, descend. Pride at altitude kills. The yatri who insists on continuing through moderate AMS to \"not miss Dolma La\" is the yatri who needs evacuation.",
      },
      {
        type: "callout",
        tone: "critical",
        title: "SYMPTOMS DECIDE, NOT PULSE OR SPO2",
        body: "The table above is the escalation path, and it stays the escalation path regardless of what a pulse or SpO2 reading shows at the same time. Confusion, loss of coordination, breathlessness at rest, and cough with pink frothy sputum mean descend now, on their own. Do not interpret pulse or SpO2 in isolation, and do not let a reading talk you out of descending when the symptoms above are present.",
      },
      { type: "heading", text: "SPO2 AND PULSE, AS ONE GROUP OBSERVED THEM" },
      {
        type: "prose",
        body: "Yatris in the July 2026 group recorded oxygen saturation readings in the 70s, and at times below 60, with heart rates of 100 to 110. Being unprepared for numbers like these was the loudest single complaint in the post-trip survey, so it is stated here plainly rather than left for someone to discover for themselves at altitude.",
      },
      {
        type: "callout",
        tone: "critical",
        title: "ONE GROUP'S READINGS, NOT A SAFETY THRESHOLD",
        body: "The numbers above describe what one group's oximeters showed on one departure. They are not a target, not a normal range, and not a threshold to measure yourself against. Do not use them to decide you are fine, and do not use them to decide you are not fine. The AMS Symptom Escalation Flow above, using what you feel and how you are functioning rather than a number on a screen, is what decides that.",
      },
      {
        type: "callout",
        tone: "info",
        title: "WHY THE READING ITSELF CAN MISLEAD YOU",
        body: "Oximeter readings at altitude are unreliable for ordinary reasons that have nothing to do with altitude illness: cold fingers and poor peripheral perfusion both suppress the reading on their own. A low number can mean your hands are cold. It can also mean something serious. The reading alone cannot tell you which, which is one more reason to read it alongside how you feel and how you are functioning, never on its own.",
      },
      { type: "heading", text: "WHAT THE OPERATOR DOES AT ALTITUDE" },
      {
        type: "unordered-list",
        items: [
          "Sherpa team carries oxygen cylinders, dexamethasone, nifedipine.",
          "Pre-Parikrama health check at Mansarovar.",
          "Sat phone for genuine evacuation.",
          "Local Tibetan guide knows descent paths and helicopter pickup points.",
          "China phone issued to the group for low-grade emergencies.",
        ],
      },
      { type: "heading", text: "OXYGEN STRATEGY - DECIDE BEFORE YOU GO" },
      {
        type: "prose",
        body: "Agree in advance with your own physician under what circumstances you would use supplemental oxygen, before you are at altitude and someone is asking you to decide in the moment. The July 2026 group received conflicting advice in the moment, and that inconsistency, more than any single reading or symptom, was the problem.",
      },
      {
        type: "callout",
        tone: "info",
        title: "CONFIRM WITH YOUR OPERATOR, DO NOT ASSUME",
        body: "Operators typically carry oxygen cylinders, and a doctor typically does not accompany the group. Confirm both of these with your own operator rather than assuming either, and bring your physician's guidance with you so the in-the-moment decision is one you already made, not one you are making for the first time at altitude.",
      },
      { type: "heading", text: "ACCLIMATIZATION-DAY DISCIPLINE" },
      {
        type: "prose",
        body: "Day 3 evening and Day 4 (Lhasa) are mandatory acclimatization. The yatri who treats Day 4 as \"extra Lhasa sightseeing\" and walks 8 km plus Potala steps without pacing can trigger AMS by Day 5. Pace decisions on Day 3 to 4 determine Day 8 outcomes.",
      },
      { type: "heading", text: "REST AS STRATEGY" },
      {
        type: "prose",
        body: "Your target is to be at your fittest when the parikrama starts, not when you land. Decline optional sightseeing in the days before if it costs you rest: the group's own phrase for this was to contain your energies.",
      },
      { type: "heading", text: "FITNESS IS NECESSARY, NOT SUFFICIENT" },
      {
        type: "prose",
        body: "Altitude cannot be trained for at sea level, and it affects the fittest people in the group as readily as anyone else. Being fit does not exempt you from AMS, HACE or HAPE, and it is not a substitute for pacing, hydration or the acclimatization days built into the itinerary. Longer acclimatization is always better than more fitness.",
      },
      { type: "heading", text: "DOLMA LA IS A HAZARD, NOT JUST AN ALTITUDE" },
      {
        type: "prose",
        body: "Dolma La is narrow, and the surface underfoot mixes slush, ice and standing water, with weather that can turn without warning. This is where waterproof, ankle-supporting boots and two walking sticks stop being comfort items and start being what keeps you upright. See Horses, Porters and the Parikrama for the walking stretch on the descent that every rider must cover on foot, regardless of whether you have booked a horse.",
      },
    ],
  },

  {
    id: "visa-and-permits",
    title: "Visa and Permits Workflow",
    icon: "FileText",
    intro: "The Chinese Group Visa is the single biggest pre-trip dependency the yatri does not control directly.",
    blocks: [
      { type: "heading", text: "T-30 TO T-1 TIMELINE" },
      {
        type: "table",
        headers: ["WHEN", "STEP", "OWNER", "RISK IF DELAYED"],
        rows: [
          ["T-30 to T-25", "Operator emails passport-courier instructions", "Operator", "Low. Normal lead time."],
          ["T-25 to T-22", "Yatri couriers passport to Delhi visa agent with signature-on-delivery", "Yatri", "Critical. Late dispatch = late visa = missed trip."],
          ["T-22 to T-21", "Passport arrives at the visa agent", "Courier", "Track AWB. Escalate if delivery missed."],
          ["T-21 to T-15", "Chinese embassy in Delhi processes Group Visa", "Embassy via agent", "Operator handles. Yatri waits."],
          ["T-15 to T-7", "Visa stamped. Passport ready for return courier.", "Visa agent", "If still stamping at T-7, escalate urgently."],
          ["T-7 to T-4", "Return courier to yatri", "Visa agent", "Track AWB. Signature-on-delivery for return."],
          ["T-4 to T-1", "Passport in hand. All documents verified.", "Yatri", "If not back by T-4, operator handles escalation. Trip may be re-scheduled."],
        ],
      },
      { type: "heading", text: "WHAT TO DO IF DELAYED" },
      {
        type: "table",
        headers: ["DELAY SCENARIO", "ACTION"],
        rows: [
          ["Outbound courier delayed (T-22 missed)", "Contact courier company immediately. Request priority handling. Notify operator and visa agent same day."],
          ["Visa agent slow to confirm receipt", "Forward courier AWB to visa agent and operator. Request acknowledgment within 24 h."],
          ["Embassy processing slow (T-7, no return AWB)", "Escalate to operator emergency contact. Operator has direct embassy liaison."],
          ["Return courier delayed (T-3, still in transit)", "Track AWB live. Contact courier customer care. Request urgent diversion. Operator can sometimes courier replacement permit copies."],
          ["Passport not in hand by T-1", "Operator handles trip re-scheduling. Insurance covers if rider includes trip disruption."],
        ],
      },
      { type: "heading", text: "OPERATOR VS YATRI VS VISA AGENT OWNERSHIP" },
      {
        type: "table",
        headers: ["OWNER", "ITEMS"],
        rows: [
          ["Operator", "Group permit application, embassy liaison, group visa stamping, NOC visit on Day 2, permit copies for Tibet border crossing."],
          ["Yatri", "Passport courier to visa agent, return courier tracking, escalation if delayed, backup photocopies plus insurance docs ready."],
          ["Visa agent (operator partner)", "Embassy submission, stamping, return courier dispatch, same-day status updates to operator."],
        ],
      },
      {
        type: "callout",
        tone: "warning",
        title: "PHOTOGRAPH EVERYTHING BEFORE COURIERING",
        body: "Before the passport leaves the yatri's hands, photograph every page (bio page, all visa stamps, blank pages) and back up to private cloud storage. If the passport is lost in transit, the yatri can apply for an emergency replacement using the photographs as proof of identity.",
      },
    ],
  },

  {
    id: "pre-trip-spiritual-practices",
    title: "Spiritual Practices Before and During the Yatra (Optional)",
    icon: "Heart",
    intro: "These are presented as optional practices, not requirements. The yatra is open to yatris across the spiritual spectrum. What you plan before departure and what actually happens once the trip is underway often diverge, so this article covers both: what to prepare beforehand, and what tends to actually survive once you are on the move.",
    blocks: [
      { type: "heading", text: "BEFORE DEPARTURE" },
      {
        type: "table",
        headers: ["PRACTICE", "WHEN", "WHAT"],
        rows: [
          ["Intention setting (sankalpa)", "T-7 to T-3", "Write one sentence in a notebook. \"This yatra is for ______\". Bring the notebook on the trip. Re-read at Mansarovar on Day 6."],
          ["Mantra familiarisation", "T-14 to T-1", "The mantra most often spoken on the Parikrama is Om Mani Padme Hum, the six-syllable Buddhist mantra of compassion. Hindu yatris may carry Om Namah Shivaya or the Maha Mrityunjaya Mantra. The yatri does not have to chant. Familiarity helps when others around them chant."],
          ["Light fasting (optional)", "T-1 evening", "Some yatris choose a vegetarian-light dinner the night before departure. Optional. The trip itself becomes vegetarian by default."],
          ["Ancestral remembrance", "T-3 to T-1", "Some yatris carry a name or photograph of ancestors to remember at the Mansarovar Day 6 puja. Per tradition."],
          ["Closing the home (optional)", "T-1", "Some yatris light a lamp at home before leaving. Per family tradition."],
        ],
      },
      { type: "heading", text: "THE PLAN WILL NOT SURVIVE CONTACT WITH THE TRIP" },
      {
        type: "callout",
        tone: "info",
        title: "SET THIS EXPECTATION NOW",
        body: "Almost everyone in the July 2026 group had planned to keep up meditation, satsang or journaling once the trip started. Almost nobody managed it. The group named the same three causes: a hotel change most nights, near-constant movement, and low oxygen. One yatri put their own execution of their plan at \"not more than 40 percent.\" Go in expecting the plan to slip rather than treating a slip as personal failure.",
      },
      { type: "heading", text: "WHAT ACTUALLY SURVIVES" },
      {
        type: "prose",
        body: "Two things held up across the group where the rest did not: downloaded mantra or bhajan audio, and anulom vilom (alternate-nostril breathing). Both share one property that the practices above do not. They work while you are moving, in a vehicle, on the trail, in a transit queue, rather than needing stillness and privacy that a hotel-change-every-night schedule rarely offers. That is the reason they survived, not anything special about the practices themselves.",
      },
      {
        type: "callout",
        tone: "warning",
        title: "ANULOM VILOM: A GROUNDING AND BREATHING PRACTICE, NOTHING MORE",
        body: "Present and use anulom vilom purely as a grounding and breathing practice. It carries no oxygen claim, no saturation claim and no clinical claim of any kind, and it has no bearing on descent or medication decisions. If you are managing symptoms at altitude, follow your acclimatisation plan and your clinician's guidance, not a breathing exercise. See the Acclimatisation Rules reference article for how altitude symptoms are actually assessed and acted on.",
      },
      {
        type: "prose",
        body: "Download your mantra or bhajan audio before you leave, since it removes any dependency on connectivity holding once you are on the move. See Connectivity by Connection Type for what to expect on that front.",
      },
      { type: "heading", text: "PROTECTING PRACTICE TIME" },
      {
        type: "prose",
        body: "On a trip this mobile, nobody schedules practice time for you. Protecting a few minutes for it, in a queue, on a drive, before sleep, is a personal responsibility rather than something the itinerary provides for. Claim the moment when it appears rather than waiting for a dedicated slot that, per the group above, is unlikely to arrive.",
      },
    ],
  },
  {
    id: "faqs",
    title: "FAQs",
    icon: "HelpCircle",
    intro:
      "Common questions about the Mansarovar Yatra. Sections cover insurance, the kit provided, medical support, porters and horses, accommodation, cash, the China group visa, and operator contacts. Provision details vary by operator, so treat answers below as things to confirm with yours rather than guarantees.",
    blocks: [
      { type: "heading", text: "INSURANCE" },
      {
        type: "accordion",
        items: [
          {
            question: "Are we getting insurance through our travel agent?",
            answer: "Operators commonly arrange comprehensive insurance for the Yatra, including high-altitude coverage and medical evacuation. Confirm with your operator whether this is included, and get the coverage details in writing before you rely on it.",
          },
          {
            question: "Do we need to purchase travel insurance on our own?",
            answer: "Confirm with your operator whether insurance for the Yatra period is included in your booking or needs to be arranged separately. Do not assume either way. If your operator does not provide it, arrange your own high-altitude and evacuation coverage before you travel.",
          },
        ],
      },

      { type: "heading", text: "KIT PROVIDED" },
      {
        type: "accordion",
        items: [
          {
            question: "What items are typically provided by the operator?",
            answer: "Operators commonly provide a duffle bag, backpack, side bag, warm cap and puffer jacket in a range of sizes. This is a common pattern, not a guarantee. Confirm the exact list with your operator before packing day, since an item you assumed was provided and pack against is one you will not have on the trek if it was not.",
          },
          {
            question: "Does the provided kit include two bags and a jacket?",
            answer: "Confirm with your operator. Some operators provide two bags, a backpack and a side bag, alongside a puffer jacket and the other kit items, but this varies. Do not treat it as settled until your operator confirms it.",
          },
          {
            question: "Do we need sleeping bags during the Yatra?",
            answer: "Typically no, since accommodation along the route usually provides bedding, but confirm with your operator rather than leaving your own sleeping bag behind on that assumption.",
          },
        ],
      },

      { type: "heading", text: "MEDICAL SUPPORT" },
      {
        type: "accordion",
        items: [
          {
            question: "Are emergency medical kits and medications available?",
            answer: "Operators typically carry emergency medical kits and oxygen cylinders with the travel crew. Confirm what your operator carries and how it is accessed during an emergency.",
          },
          {
            question: "Will a doctor accompany the group?",
            answer: "Typically no. A doctor does not usually accompany the group, and the travel team carries medical supplies instead. Confirm this with your operator, and agree in advance, with your own physician, under what circumstances you would use supplemental oxygen, since conflicting in-the-moment advice has caused problems for past groups. In a serious medical emergency, local authorities can assist with transfer to the nearest medical facility.",
          },
        ],
      },

      { type: "heading", text: "PORTERS AND HORSES" },
      {
        type: "accordion",
        items: [
          {
            question: "Can porters and horses be booked now?",
            answer: "Porters and horses are typically available on a user-pay basis, with bookings arranged roughly a day in advance and requirements discussed with the group before the parikrama begins. Confirm the exact process, rates and lead time with your operator. See Money and Costs and Horses, Porters and the Parikrama for the rest of what to plan around.",
          },
        ],
      },

      { type: "heading", text: "ACCOMMODATION" },
      {
        type: "accordion",
        items: [
          {
            question: "What are the hotel accommodation details?",
            answer: "Accommodation type and standard in Kathmandu and Lhasa vary by operator. Confirm your specific hotels and their standard with your operator before you travel.",
          },
        ],
      },

      { type: "heading", text: "CASH" },
      {
        type: "accordion",
        items: [
          {
            question: "Do we need to carry cash? How much?",
            answer: "5,000 Yuan is a starting carry recommendation, not a sufficient total for the trip. Horse, porter and Ashtapad costs alone can commit most of that amount before you have paid for a single meal, done any shopping, or left anything for a tip. See the Money and Costs reference article for the full rate card and the arithmetic behind this. Carrying more than 5,000 Yuan is worth planning for rather than treating 5,000 as a ceiling.",
          },
        ],
      },

      { type: "heading", text: "CHINA GROUP VISA" },
      {
        type: "prose",
        body: "For the Kailash Mansarovar Yatra via Tibet, the Chinese visa is not an ordinary individual visa. It is a group visa issued only after the Tibet Travel Permit and other approvals are obtained, and the process differs according to nationality and passport type. All members generally have to enter and exit together.",
      },
      {
        type: "prose",
        body: "Because the visa is issued collectively, there is no fixed per-person visa fee that can easily be found online. The cost depends on several factors:",
      },
      {
        type: "unordered-list",
        items: [
          "Nationality and passport held",
          "Whether the traveler is an Indian citizen, NRI, OCI holder, or foreign national",
          "Size and composition of the group",
          "Route taken (Nepal, Lhasa, etc.)",
          "Permit charges and government fees",
          "Standard versus expedited processing",
          "Additional documentation requirements",
        ],
      },

      { type: "heading", text: "OPERATOR CONTACTS" },
      {
        type: "table",
        headers: ["ROLE", "DETAILS"],
        rows: [
          ["Travel agency", "Confirm current contact details directly with your booking agency."],
          ["Yatra admin / group coordinator", "Confirm current contact details with your operator."],
        ],
      },
    ],
  },

  {
    id: "coming-home",
    title: "Coming Home",
    icon: "Home",
    intro:
      "What several yatris in the July 2026 group experienced only after they got home, not during the trip. Nothing on this site covered it before, and it was the most consistent thread in the post-trip debrief: five or six people raised it independently within the first ten minutes.",
    blocks: [
      { type: "heading", text: "FATIGUE THAT ARRIVES LATE" },
      {
        type: "prose",
        body: "Fatigue tends to land roughly a week after you get back, not during the trip itself. Several yatris in the July 2026 group described being on a high throughout the yatra, and then crashing once they were home. If you feel fine through the trip and low a week later, that is a reported pattern, not a sign that something is wrong.",
      },
      { type: "heading", text: "BREATHLESSNESS CAN SHOW UP AFTER YOU RETURN" },
      {
        type: "prose",
        body: "Breathlessness can appear after return rather than at altitude itself. One yatri in the group had no trouble at all on the mountain and found themselves breathless back at low altitude, after coming home. If breathlessness after return does not settle within a few days, is getting worse rather than better, or comes with chest pain, see a doctor.",
      },
      {
        type: "callout",
        tone: "info",
        title: "THIS IS COMMON, AND IT PASSES",
        body: "Sleeping for days. Not wanting to leave the house. Not wanting to speak to anyone. Yatris in the July 2026 group described this too, and several found it disorienting until they learned others in the group had gone through the same thing. This is common, and it passes.",
      },
      { type: "heading", text: "A LIKELY MECHANISM" },
      {
        type: "prose",
        body: "No single yatri would have seen this pattern on their own, because each of them only lived one part of it. Put the accounts of five or six people together and a likely explanation emerges: altitude itself impairs sleep, Diamox (acetazolamide) disturbs it further for some people, and a hotel change most nights compounds both. The resulting sleep debt is a plausible explanation both for the practice, such as meditation, journaling and satsang, that people planned and then could not sustain during the trip, and for the delayed crash after they got home.",
      },
      {
        type: "callout",
        tone: "info",
        title: "AN EXPLANATION, NOT A DIAGNOSIS",
        body: "This is offered as a likely explanation for a pattern several people reported, not as a diagnosis of any individual's symptoms. If something you are experiencing does not fit this pattern, or does not settle, see a doctor rather than assuming it is explained by the above.",
      },
      { type: "heading", text: "CONTINUING DIAMOX AFTER YOU ARE HOME" },
      {
        type: "callout",
        tone: "warning",
        title: "A CLINICIAN DECISION, NOT A RULE",
        body: "Whether to continue acetazolamide after you descend, and for how long, is a decision for your own clinician, not a fixed rule to follow from this site. Duration is normally tied to your ascent profile and time at altitude, and acetazolamide carries no taper requirement. See the Medicines and Diamox Protocol article for the full picture.",
      },
      { type: "heading", text: "WHAT CARRIES FORWARD" },
      {
        type: "prose",
        body: "What you take from the yatra is what makes it permanent rather than temporary. The group's own guide framed it plainly: the difference between a temporary experience and a lasting one is what you do with it afterward, and groups drift apart within months without deliberate effort. That effort is a personal decision, not something the trip itself provides.",
      },
      {
        type: "callout",
        tone: "info",
        body: "This article describes what people in one group experienced. It is not medical advice. If a symptom is severe, is getting worse, or does not settle, see a doctor.",
      },
    ],
  },
];
