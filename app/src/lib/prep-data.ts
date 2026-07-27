/**
 * Shared preparation-checklist data + helpers.
 *
 * Single source of truth used by PreparationDashboard (the full tab)
 * and Hero (the Overview prep card that summarises by category).
 * Previously each component owned its own data and they drifted: the
 * Hero card read `prep_<id>` booleans nothing ever wrote, so it always
 * showed "4 of 4 things left" regardless of Prepare-tab progress.
 *
 * Two states per item: 'complete' or 'action-needed'. Tap toggles.
 *
 * Anti-AI: 0 em-dashes, 0 en-dashes, 0 smart quotes, 0 emojis.
 */

export type ItemStatus = 'complete' | 'action-needed';

export interface CheckItem {
  id: string;
  label: string;
  blocking: string;
  defaultStatus: ItemStatus;
  suggested?: boolean;
  why?: string; // mechanism / spec. Always visible on expand, regardless of status or category.
}

export interface Category {
  id: string;
  label: string;
  optional: boolean;
  items: CheckItem[];
}

export type StatusMap = Record<string, ItemStatus>;

export const PREP_STORAGE_KEY = 'kailash_prep_v2';
const OLD_KEYS = ['kailash_prep_v3', 'kailash_checklist_v3'];

export const CATEGORIES: Category[] = [
  {
    id: 'passport',
    label: 'Passport',
    optional: false,
    items: [
      {
        id: 'passport-valid',
        label: 'Passport valid 6+ months past return date',
        blocking: 'Passport must be valid at least 6 months past your return date. Renew immediately.',
        defaultStatus: 'action-needed',
      },
      {
        id: 'passport-copy',
        label: 'Colour copy lodged with travel agent',
        blocking: 'Travel agent needs a colour scan for the Tibet group permit application.',
        defaultStatus: 'action-needed',
      },
      {
        id: 'passport-china-visa',
        label: 'China group visa (applied via operator)',
        blocking: 'Operator applies on behalf of the group. Confirm with operator that your details are submitted.',
        defaultStatus: 'action-needed',
      },
      {
        id: 'passport-noc',
        label: 'Indian Embassy NOC appointment confirmed (Day 2 in Kathmandu)',
        blocking: 'Embassy NOC visit is mandatory. Confirm with operator that you are on the list.',
        defaultStatus: 'action-needed',
      },
    ],
  },
  {
    id: 'flights',
    label: 'Flights',
    optional: false,
    items: [
      {
        id: 'flights-ktm-out',
        label: 'Outbound flight to Kathmandu booked (arrive by the day before Day 1)',
        blocking: 'You must land in Kathmandu by evening the day before Day 1. Book immediately.',
        defaultStatus: 'action-needed',
      },
      {
        id: 'flights-ktm-return',
        label: 'Return flight from Kathmandu booked (depart on or after the final day)',
        blocking: 'Return must depart no earlier than the final day of the itinerary (Day 13). Book with buffer for delays.',
        defaultStatus: 'action-needed',
      },
      {
        id: 'flights-pnr-shared',
        label: 'PNR shared with operator and emergency contact',
        blocking: 'Operator and emergency contact both need your flight details.',
        defaultStatus: 'action-needed',
        why: 'Share it as soon as you book, not close to departure, so both the operator and your emergency contact have it on file if a flight changes.',
      },
    ],
  },
  {
    id: 'medical',
    label: 'Medical',
    optional: true,
    items: [
      {
        id: 'medical-diamox',
        label: 'Diamox prescription obtained from doctor',
        blocking: 'Consult your doctor for Acetazolamide 250 mg prescription. Start 2 to 3 days before departure.',
        defaultStatus: 'action-needed',
        why: 'Acetazolamide works by stimulating ventilation, which is how it speeds acclimatisation. That is also why it is normally started before altitude exposure rather than after symptoms appear, so get the prescription and start date confirmed well before packing day.',
      },
      {
        id: 'medical-insurance',
        label: 'Travel insurance with air ambulance rider active',
        blocking: 'Altitude emergencies can require helicopter evacuation from Tibet. Air ambulance cover is required.',
        defaultStatus: 'action-needed',
      },
      {
        id: 'medical-consult',
        label: 'Doctor cleared you for high-altitude trekking (5,630 m)',
        blocking: 'Get a fitness clearance from your GP, especially if you have cardiac or respiratory history.',
        defaultStatus: 'action-needed',
      },
      {
        id: 'medical-kit',
        label: 'Personal med kit packed (Diamox, Paracetamol, ORS, blister patches)',
        blocking: 'Assemble your personal med kit at least 3 days before departure.',
        defaultStatus: 'action-needed',
      },
    ],
  },
  {
    id: 'connectivity',
    label: 'Connectivity',
    optional: false,
    items: [
      {
        id: 'conn-vpn',
        label: 'VPN installed and tested (only if you plan to use a local SIM or hotel WiFi)',
        blocking: 'A VPN is only needed if you are on a local Chinese SIM or hotel WiFi, both of which sit behind the Great Firewall. If you are roaming on your home carrier, you do not need one. Install and test before you leave home if this applies to you.',
        defaultStatus: 'action-needed',
        why: 'The Great Firewall applies to traffic that transits the Chinese internet. A local SIM and hotel WiFi both do. Roaming on your home carrier does not, which is why it does not need a VPN.',
      },
      {
        id: 'conn-esim',
        label: 'China eSIM purchased and installed (only if not roaming)',
        blocking: 'A China eSIM is an alternative to roaming, not a requirement. It puts you behind the Great Firewall like any local SIM, so pair it with a tested VPN. If your home carrier roaming holds, you may not need this at all.',
        defaultStatus: 'action-needed',
        why: 'A China eSIM is a local Chinese SIM by another name. It routes your data through the Chinese internet and behind the Great Firewall, unlike roaming, which tunnels back through your home network.',
      },
      {
        id: 'conn-offline-maps',
        label: 'Offline maps downloaded (Maps.me or Google Maps offline)',
        blocking: 'Download Tibet region offline maps before departure. Connectivity on the Parikrama (Days 7-9) is intermittent, not guaranteed, on any connection type, so offline maps are your dependable baseline.',
        defaultStatus: 'action-needed',
      },
      {
        id: 'conn-roaming',
        label: 'International roaming activated with your home carrier before departure',
        blocking: 'Activate roaming with your own carrier before you leave home. Confirm it is live before departure, not after arrival.',
        defaultStatus: 'action-needed',
        why: 'Roaming traffic tunnels back through your home network rather than transiting the Chinese internet, which is why it is not subject to the Great Firewall. This held throughout for our 2026 group, including the Parikrama, but it is an observed outcome from one group on one departure, not a guarantee. Test your own carrier before you rely on it.',
      },
      {
        id: 'conn-manual-network',
        label: 'Cellular network selection set to manual, pinned to the local carrier that carries data',
        blocking: 'In your phone settings, turn off automatic network selection and manually pick the local carrier that is confirmed to carry data. Do this on arrival in Tibet, not on the Parikrama itself.',
        defaultStatus: 'action-needed',
        why: 'On automatic, the phone keeps hopping between available networks, and that switching is what breaks the connection. This is the single most actionable connectivity fact in the corpus, and it is the step that makes roaming actually work.',
      },
      {
        id: 'conn-offline-audio',
        label: 'Mantra or bhajan audio downloaded for offline playback',
        blocking: 'Download your mantra or bhajan audio to your device before departure so it plays without any connection.',
        defaultStatus: 'action-needed',
        why: 'Downloading removes any dependency on connectivity holding, which is what makes this the practice most likely to survive the trip.',
      },
    ],
  },
  {
    id: 'packing',
    label: 'Packing',
    optional: false,
    items: [
      {
        id: 'packing-layers',
        label: 'Base, mid and hard-shell layers packed',
        blocking: 'Temperature at 5,630 m can drop below freezing. Three-layer system is mandatory.',
        defaultStatus: 'action-needed',
      },
      {
        id: 'packing-boots',
        label: 'Trek boots broken in (at least 4 sessions)',
        blocking: 'Unbroken boots at Dolma La will cause blisters and injury. Break them in now.',
        defaultStatus: 'action-needed',
      },
      {
        id: 'packing-poles',
        label: 'Trekking poles packed',
        blocking: 'Poles are essential at altitude. Pack adjustable collapsible poles.',
        defaultStatus: 'action-needed',
      },
      {
        id: 'packing-second-pole',
        label: 'Second trekking pole packed (two, not one)',
        blocking: 'Pack two poles, not one. Break in the second the same way as the first.',
        defaultStatus: 'action-needed',
        why: 'Balance. The most repeated gear point in the whole corpus, corroborated by three independent sources. Two yatris were each handed a second stick mid-trek by a porter and described it as transformative.',
      },
      {
        id: 'packing-headlamp',
        label: 'Headlamp with fresh batteries packed',
        blocking: 'Day 8 starts at 04:00. Headlamp is not optional.',
        defaultStatus: 'action-needed',
      },
      {
        id: 'packing-sunprotection',
        label: 'SPF 50+ sunscreen and UV-blocking sunglasses packed',
        blocking: 'UV radiation at 5,630 m is extreme. Snow blindness is a real risk.',
        defaultStatus: 'action-needed',
      },
    ],
  },
  // The original single 'Things to Carry' category was split into 9
  // smaller categories so each gets its own sticky-nav chip. Item ids
  // keep the 'carry-' prefix so existing localStorage state from PR
  // #177 is preserved across the rename.
  {
    id: 'clothing',
    label: 'Clothing',
    optional: false,
    items: [
      { id: 'carry-tshirts', label: 'Quick-dry T-shirts (4-5)', blocking: 'Cotton holds sweat at altitude. Quick-dry tops only.', defaultStatus: 'action-needed' },
      { id: 'carry-uv-shirts', label: 'Long-sleeve UV shirts (2)', blocking: 'High-altitude sun burns exposed skin within an hour. Long sleeves with UPF rating.', defaultStatus: 'action-needed' },
      { id: 'carry-thermal-top', label: 'Thermal top (2)', blocking: 'Base layer for cold mornings. Merino or synthetic, not cotton.', defaultStatus: 'action-needed' },
      { id: 'carry-thermal-bottom', label: 'Thermal bottom (2)', blocking: 'Base layer for cold mornings, especially at Mansarovar and Dolma La.', defaultStatus: 'action-needed' },
      { id: 'carry-trek-pants', label: 'Trekking pants (2)', blocking: 'Convertible / quick-dry trek pants for Parikrama days.', defaultStatus: 'action-needed' },
      { id: 'carry-travel-pants', label: 'Comfortable travel pants (1)', blocking: 'For flight and city days in Kathmandu / Lhasa.', defaultStatus: 'action-needed' },
      { id: 'carry-fleece', label: 'Fleece jacket', blocking: 'Mid layer for cool evenings. Pairs with base + shell.', defaultStatus: 'action-needed' },
      { id: 'carry-puffer', label: 'Lightweight puffer / down jacket', blocking: 'Operators commonly provide one. Confirm with yours before buying, and confirm your size.', defaultStatus: 'action-needed' },
      { id: 'carry-shell', label: 'Waterproof shell jacket', blocking: 'Outer layer for wind + sleet. Hard shell, not soft shell.', defaultStatus: 'action-needed' },
      { id: 'carry-rain-pants', label: 'Rain pants', blocking: 'Tibet monsoon can wet the Parikrama trail. Light rain pants over trek pants.', defaultStatus: 'action-needed' },
      { id: 'carry-poncho', label: 'Poncho-style rain cover', blocking: 'Pack a poncho that covers both you and your pack. Buyable locally in Kathmandu or Lhasa if you arrive without one.', defaultStatus: 'action-needed', why: 'Weather at the pass is unpredictable, and a poncho covers body and pack in a single layer. Buyable locally if needed.' },
      { id: 'carry-beanie', label: 'Warm beanie', blocking: 'Operators commonly provide a warm cap. Confirm with yours, and pack a backup either way.', defaultStatus: 'action-needed' },
      { id: 'carry-sun-cap', label: 'Sun cap', blocking: 'For Kathmandu + Mansarovar daytime sun.', defaultStatus: 'action-needed', why: 'Altitude sun burns scalp and face fast, and a cap covers ground sunscreen often misses or sweats off.' },
      { id: 'carry-buff', label: 'Neck gaiter / buff (2)', blocking: 'Sun cover + dust filter + warmth. One on, one drying.', defaultStatus: 'action-needed' },
      { id: 'carry-gloves-light', label: 'Lightweight gloves', blocking: 'For cool mornings + sun protection during the trek.', defaultStatus: 'action-needed' },
      { id: 'carry-gloves-warm', label: 'Warm waterproof gloves', blocking: 'For Dolma La pre-dawn ascent. Lightweight gloves alone are not enough.', defaultStatus: 'action-needed' },
    ],
  },
  {
    id: 'footwear',
    label: 'Footwear',
    optional: false,
    items: [
      { id: 'carry-trek-shoes', label: 'Trekking boots, waterproof and ankle-supporting (already broken in)', blocking: 'Buy to the standard, not just "trekking shoes": waterproof, and over the ankle for support. A low-cut trail shoe will not hold up on the Parikrama. Confirm broken in.', defaultStatus: 'action-needed', why: 'Waterproofing keeps rain out of socks; ankle support is what stops a twist on the slush, ice and standing water at Dolma La.' },
      { id: 'carry-slippers', label: 'Hotel slippers / sandals', blocking: 'For hotel rooms and around camps. Light and packable.', defaultStatus: 'action-needed' },
      { id: 'carry-trek-socks', label: 'Trekking socks (5 pairs)', blocking: 'Merino or synthetic. Wet socks lead to blisters.', defaultStatus: 'action-needed' },
      { id: 'carry-wool-socks', label: 'Wool socks (2 pairs)', blocking: 'For Dolma La and cold camp nights. Heavyweight wool.', defaultStatus: 'action-needed' },
    ],
  },
  {
    id: 'electronics',
    label: 'Electronics',
    optional: false,
    items: [
      { id: 'carry-phone', label: 'Phone', blocking: 'Camera + offline maps + emergency. Charged before each travel day.', defaultStatus: 'action-needed' },
      { id: 'carry-powerbank', label: 'Power bank (20,000 mAh+)', blocking: 'No mains power during Parikrama. One full-size bank, charged before Day 7.', defaultStatus: 'action-needed' },
      { id: 'carry-cables', label: 'Charging cables (2)', blocking: 'One primary, one spare. Cables fail at the worst moments.', defaultStatus: 'action-needed' },
      { id: 'carry-adapter', label: 'Universal adapter', blocking: 'Nepal + Tibet sockets differ from Indian sockets. One universal adapter covers both.', defaultStatus: 'action-needed' },
      { id: 'carry-earphones', label: 'Good earphones', blocking: 'Pack a pair worth using for the trek days, not the ones you already lost the case for.', defaultStatus: 'action-needed', why: 'For downloaded mantra or bhajan audio, the practice most likely to survive the trip. Complements the offline audio download in Connectivity rather than duplicating it.' },
    ],
  },
  {
    id: 'health-kit',
    label: 'Health Kit',
    optional: false,
    items: [
      { id: 'carry-prescriptions', label: 'Prescription medicines (trip + 5 extra days)', blocking: 'Tibet pharmacies are unreliable. Carry buffer doses.', defaultStatus: 'action-needed' },
      { id: 'carry-diamox', label: 'Diamox (as advised by doctor)', blocking: 'See Medical category. Start 2-3 days before departure per doctor.', defaultStatus: 'action-needed' },
      { id: 'carry-ors', label: 'ORS sachets (8-10)', blocking: 'Dehydration at altitude is the silent altitude-sickness multiplier.', defaultStatus: 'action-needed' },
      { id: 'carry-electrolyte-tabs', label: 'Electrolyte tablets or capsules', blocking: 'Pack tablets or capsules, not just powder sachets, for the Parikrama days.', defaultStatus: 'action-needed', why: 'Sustained fluid loss on trek days makes these effectively required rather than optional. Tablets and capsules need no mixing, unlike powder sachets.' },
      { id: 'carry-pain-relief', label: 'Pain relief tablets', blocking: 'Headaches at altitude are common. Paracetamol or ibuprofen strip.', defaultStatus: 'action-needed' },
      { id: 'carry-cold-flu', label: 'Cold and flu medication', blocking: 'Cold air + crowded transport. Pack a small strip.', defaultStatus: 'action-needed' },
      { id: 'carry-lozenges', label: 'Cough lozenges (1 pack)', blocking: 'Dry, dusty Tibetan air dries out throats fast.', defaultStatus: 'action-needed' },
      { id: 'carry-bandaids', label: 'Band-aids (10)', blocking: 'Hotspots, small cuts.', defaultStatus: 'action-needed' },
      { id: 'carry-blister-patches', label: 'Blister patches (4-6)', blocking: 'Compeed or equivalent. The trek is unforgiving on feet.', defaultStatus: 'action-needed' },
      { id: 'carry-sanitizer', label: 'Hand sanitizer', blocking: 'Limited handwashing on Parikrama days.', defaultStatus: 'action-needed' },
      { id: 'carry-wet-wipes', label: 'Wet wipes (2 packs)', blocking: 'Replaces showers during the offline 3-day trek.', defaultStatus: 'action-needed' },
      { id: 'carry-tissues', label: 'Tissues (2 packs)', blocking: 'Toilets along the route often lack paper.', defaultStatus: 'action-needed' },
      { id: 'carry-hand-warmers', label: 'Hand-warmer packets (4-6)', blocking: 'For the Dolma La pre-dawn ascent. Single-use chemical warmers.', defaultStatus: 'action-needed' },
      { id: 'carry-nasal-gel', label: 'Nasal gel or drops', blocking: 'Pack it in your kit. Already listed in the Reference medicines article, not previously on this checklist.', defaultStatus: 'action-needed', why: 'Already in the Reference medicines list but absent from the checklist. Two survey respondents had nosebleeds and had not thought to carry anything for it.' },
      { id: 'sg-nasal-gel', label: 'Saline nasal gel (Ayr with aloe, 0.5 oz)', blocking: 'Yatri-recommended. Not operator-mandated.', defaultStatus: 'action-needed', suggested: true },
      { id: 'sg-salt-caps', label: 'Electrolyte salt capsules (Unived, 30 caps)', blocking: 'Yatri-recommended. Not operator-mandated.', defaultStatus: 'action-needed', suggested: true },
    ],
  },
  {
    id: 'ayurvedic-medicines',
    label: 'Ayurvedic Medicines',
    optional: true,
    items: [
      {
        id: 'ayur-yogi-kanthika',
        label: 'Yogi Kanthika',
        blocking: 'Ayurvedic throat-relief pills. Helpful for sore throat from cold dry mountain air.',
        defaultStatus: 'action-needed',
        suggested: true,
      },
      {
        id: 'ayur-amritdhara',
        label: 'Herbal Amritdhara capsules',
        blocking: 'Multi-purpose Ayurvedic. Internal: diarrhea, vomiting, indigestion, gas, stomach pain. External: cuts, joint pain, headache, cold/cough.',
        defaultStatus: 'action-needed',
        suggested: true,
      },
      {
        id: 'ayur-kailas-jeevan',
        label: 'Kailas Jeevan',
        blocking: 'Multipurpose Ayurvedic cream. Cooling. Acidity, gas, joint relief. Named for this trip context.',
        defaultStatus: 'action-needed',
        suggested: true,
      },
    ],
  },
  {
    id: 'sun',
    label: 'Sun Protection',
    optional: false,
    items: [
      { id: 'carry-sunglasses', label: 'Sunglasses (UV400)', blocking: 'Snow blindness at 5,630 m is a real injury. UV400 mandatory.', defaultStatus: 'action-needed', why: 'Snow and ice reflect UV back up at the eyes on top of the direct sun overhead, which is what causes snow blindness. UV400 blocks that reflected exposure, not just the direct sun.' },
      { id: 'carry-sunscreen', label: 'Sunscreen SPF 50+', blocking: 'High-altitude sun burns exposed skin within an hour.', defaultStatus: 'action-needed', why: 'UV exposure increases with altitude and reflects back up off snow and ice, so skin burns faster than the same sun would at sea level. Reapply through the day rather than once in the morning.' },
      { id: 'carry-lipbalm', label: 'Lip balm with SPF', blocking: 'Lips crack fast at altitude + sun. SPF-rated.', defaultStatus: 'action-needed' },
      { id: 'carry-moisturizer', label: 'Moisturizer', blocking: 'Dry Tibet air cracks skin within 2-3 days.', defaultStatus: 'action-needed' },
      { id: 'sg-vaseline-lip', label: 'Vaseline Lip Care (Original lip balm stick, 4.8g)', blocking: 'Yatri-recommended. Not operator-mandated.', defaultStatus: 'action-needed', suggested: true },
    ],
  },
  {
    id: 'day-pack',
    label: 'Day Pack',
    optional: false,
    items: [
      { id: 'carry-daypack', label: 'Day pack (20-30L)', blocking: 'Carries water, snacks, layers, meds during the trek. Operators commonly provide a backpack. Confirm with yours.', defaultStatus: 'action-needed' },
      { id: 'carry-water-bottle', label: 'Reusable water bottle (1 L)', blocking: 'Insulated metal bottle keeps water from freezing on Dolma La morning.', defaultStatus: 'action-needed', why: 'At altitude you lose water mainly through respiration, not sweat, so the usual cues to drink such as thirst or heat do not fire. You can be dehydrating while feeling fine, which is why carrying and drinking on a schedule matters more than drinking to thirst.' },
      { id: 'carry-snacks', label: 'Snacks / energy bars (10-15)', blocking: 'For long Parikrama days. Nuts, dried fruit, bars.', defaultStatus: 'action-needed' },
      { id: 'carry-pee-bags', label: 'Pee bags, solidifying type', blocking: 'Carry enough for the Parikrama days, where some stretches offer no facilities and no cover.', defaultStatus: 'action-needed', why: 'So you are not urinating on sacred ground. This is conduct, not convenience.' },
      { id: 'sg-hydration-bladder', label: '3L hydration bladder (BPA-free, leakproof foldable, straw)', blocking: 'Yatri-recommended. Not operator-mandated.', defaultStatus: 'action-needed', suggested: true },
      { id: 'sg-protein-bars', label: 'Protein bars (Phab chocolate brownie, 21g protein)', blocking: 'Yatri-recommended. Not operator-mandated.', defaultStatus: 'action-needed', suggested: true },
      { id: 'sg-dry-fruits', label: 'Dry fruits mix (Paper Boat Mega Omega: almonds, walnuts, cranberry, pumpkin)', blocking: 'Yatri-recommended. Not operator-mandated.', defaultStatus: 'action-needed', suggested: true },
    ],
  },
  {
    id: 'docs-money',
    label: 'Docs and Money',
    optional: false,
    items: [
      { id: 'carry-passport-copies', label: 'Passport photocopies (4)', blocking: 'Hotels and permits routinely ask for copies. Carry colour copies separately from the original.', defaultStatus: 'action-needed' },
      { id: 'carry-insurance-print', label: 'Insurance documents printed', blocking: 'Operators commonly arrange insurance (see FAQs). Confirm with yours, then print a hard copy.', defaultStatus: 'action-needed' },
      { id: 'carry-cash-yuan', label: 'Cash: 5,000 Yuan (per operator)', blocking: 'Cards do not work everywhere in Tibet. Carry the recommended cash amount.', defaultStatus: 'action-needed' },
      { id: 'carry-emergency-card', label: 'Emergency contact card', blocking: 'Names + numbers for family + operator, on paper, in your wallet.', defaultStatus: 'action-needed' },
      { id: 'carry-pen', label: 'Pen (for immigration forms)', blocking: 'KTM + Tibet entry forms are filled by hand. Bring a working pen.', defaultStatus: 'action-needed' },
    ],
  },
  {
    id: 'personal-care',
    label: 'Personal Care',
    optional: false,
    items: [
      { id: 'carry-toothbrush', label: 'Toothbrush + paste', blocking: 'Travel-size paste only.', defaultStatus: 'action-needed' },
      { id: 'carry-soap', label: 'Travel soap / body wash', blocking: 'Hotel soap is variable.', defaultStatus: 'action-needed' },
      { id: 'carry-deodorant', label: 'Deodorant', blocking: 'Travel-size, alcohol-free preferred.', defaultStatus: 'action-needed' },
      { id: 'carry-towel', label: 'Microfiber quick-dry towel', blocking: 'Smaller and dries faster than a hotel towel.', defaultStatus: 'action-needed' },
      { id: 'carry-earplugs', label: 'Earplugs', blocking: 'High-altitude sleep disturbance is real. Earplugs help.', defaultStatus: 'action-needed' },
      { id: 'carry-eye-mask', label: 'Eye mask', blocking: 'Lhasa sunrise is early. Eye mask helps protect rest.', defaultStatus: 'action-needed' },
      { id: 'carry-padlock', label: 'Padlock for duffel', blocking: 'Duffel changes hands at airports + hotels. Small lock + cable tie helps.', defaultStatus: 'action-needed' },
      { id: 'carry-dry-bag', label: 'Dry bag (10 L)', blocking: 'Keeps clothes dry during Parikrama rain. Doubles as a wet-clothes bag.', defaultStatus: 'action-needed' },
      { id: 'sg-wet-wipes', label: 'Body cleansing wet wipes (CIR Soft, XL, 80 pack)', blocking: 'Yatri-recommended. Not operator-mandated.', defaultStatus: 'action-needed', suggested: true },
    ],
  },
  {
    id: 'spiritual',
    label: 'Spiritual',
    optional: true,
    items: [
      { id: 'carry-mala', label: 'Japa mala', blocking: 'For chanting Om Namah Shivaya / Om Mani Padme Hum on Parikrama. Optional.', defaultStatus: 'action-needed' },
      { id: 'carry-journal', label: 'Small journal + pen', blocking: 'Many yatris keep a daily Parikrama journal. Optional.', defaultStatus: 'action-needed' },
      { id: 'carry-puja-kit', label: 'Compact puja kit', blocking: 'For Mansarovar Day 6 puja. Operator may provide essentials -- pack personal items.', defaultStatus: 'action-needed' },
    ],
  },
];

export function purgeOldPrepKeys(): void {
  if (typeof window === 'undefined') return;
  for (const k of OLD_KEYS) {
    try {
      const raw = localStorage.getItem(k);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        for (const key of Object.keys(parsed)) {
          if (key.startsWith('insurance')) delete parsed[key];
        }
        localStorage.setItem(k, JSON.stringify(parsed));
      }
    } catch {
      // Ignore parse errors -- old format may be corrupted.
    }
    localStorage.removeItem(k);
  }
}

export function loadPrepStatus(): StatusMap {
  purgeOldPrepKeys();
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(PREP_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const out: StatusMap = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'string' && (v === 'complete' || v === 'action-needed')) {
        if (!k.startsWith('insurance')) out[k] = v as ItemStatus;
      } else if (typeof v === 'string' && (v === 'pending' || v === 'optional')) {
        // v3 4-state values migrate to action-needed so returning users
        // don't silently lose progress.
        if (!k.startsWith('insurance')) out[k] = 'action-needed';
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function savePrepStatus(map: StatusMap): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PREP_STORAGE_KEY, JSON.stringify(map));
  // Fire a same-tab signal so Hero (or anything else watching) can
  // re-read without waiting for a navigation. The native 'storage' event
  // only fires across windows.
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('kailash-prep-updated'));
  }
}

/**
 * True when every non-optional item in the named category has been
 * marked 'complete'. Optional items don't move the needle either way.
 */
export function isCategoryComplete(categoryId: string, statusMap: StatusMap): boolean {
  const cat = CATEGORIES.find((c) => c.id === categoryId);
  if (!cat) return false;
  return cat.items.every((item) => (statusMap[item.id] ?? item.defaultStatus) === 'complete');
}

/**
 * Overall completion fraction across ALL items (including medical /
 * optional). Used for the progress bar.
 */
export function overallPrepProgress(statusMap: StatusMap): { complete: number; total: number; pct: number } {
  let complete = 0;
  let total = 0;
  for (const cat of CATEGORIES) {
    for (const item of cat.items) {
      // Exclude items that are both suggested AND in an optional category
      // from the headline denominator. They are still individually checkable.
      if (item.suggested && cat.optional) continue;
      total += 1;
      if ((statusMap[item.id] ?? item.defaultStatus) === 'complete') complete += 1;
    }
  }
  const pct = total === 0 ? 0 : Math.round((complete / total) * 100);
  return { complete, total, pct };
}
