import {
  ANIME_CHARACTERS,
  CHARACTER_MAP,
  ITEM_MAP,
  SILK_COLOR_MAP,
} from '../data/gameData';
import {
  ContestEvent,
  ContestantResult,
  OutfitSelection,
  ScoreBreakdown,
  ThaiCostumeItem,
} from '../types/game';

function getItem(id: string): ThaiCostumeItem {
  return ITEM_MAP.get(id) ?? ITEM_MAP.values().next().value!;
}

export function evaluateOutfit(
  outfit: OutfitSelection,
  event: ContestEvent
): ScoreBreakdown {
  const char = CHARACTER_MAP.get(outfit.characterId) ?? ANIME_CHARACTERS[0];
  const hair = getItem(outfit.hairId);
  const upper = getItem(outfit.upperId);
  const lower = getItem(outfit.lowerId);
  const headwear = getItem(outfit.headwearId);
  const jewelry = getItem(outfit.jewelryId);
  const prop = getItem(outfit.propId);

  // 1. EVENT APPROPRIATENESS (Max 35 pts)
  let eventRaw = 0;

  // Upper & Lower style match (up to 16 pts)
  const upperStyleHit = event.targetStyles.includes(upper.styleTag);
  const lowerStyleHit = event.targetStyles.includes(lower.styleTag);
  if (upperStyleHit) eventRaw += 8;
  else if (upper.eventAffinity.includes(event.id)) eventRaw += 5;
  else eventRaw += 2;

  if (lowerStyleHit) eventRaw += 8;
  else if (lower.eventAffinity.includes(event.id)) eventRaw += 5;
  else eventRaw += 2;

  // Formality fit (up to 7 pts)
  const avgFormality = (upper.formality + lower.formality) / 2;
  if (avgFormality >= event.minFormality && avgFormality <= event.maxFormality) {
    eventRaw += 7;
  } else {
    const dist =
      avgFormality < event.minFormality
        ? event.minFormality - avgFormality
        : avgFormality - event.maxFormality;
    eventRaw += Math.max(1, Math.round(7 - dist * 2.5));
  }

  // Headwear, Jewelry, Prop affinity (up to 12 pts)
  if (headwear.eventAffinity.includes(event.id)) eventRaw += 4;
  else if (event.targetStyles.includes(headwear.styleTag)) eventRaw += 3;
  else if (headwear.id === 'head_none' && event.minFormality <= 3) eventRaw += 3;
  else eventRaw += 1;

  if (jewelry.eventAffinity.includes(event.id)) eventRaw += 4;
  else if (event.targetStyles.includes(jewelry.styleTag)) eventRaw += 3;
  else eventRaw += 1;

  if (prop.eventAffinity.includes(event.id)) eventRaw += 4;
  else if (event.targetStyles.includes(prop.styleTag)) eventRaw += 3;
  else eventRaw += 1;

  const eventScore = Math.min(35, Math.max(8, eventRaw));

  // 2. COLOR HARMONY (Max 25 pts)
  let colorRaw = 0;
  const uColor = outfit.upperColorId;
  const lColor = outfit.lowerColorId;

  const scoreSingleColor = (cId: typeof uColor) => {
    if (event.targetColors.includes(cId)) return 10;
    if (event.secondaryColors.includes(cId)) return 7;
    if (cId === 'gold' || cId === 'pearl') return 4; // neutral Thai heritage metals/ivory
    return 2;
  };

  colorRaw += scoreSingleColor(uColor);
  colorRaw += scoreSingleColor(lColor);

  // Internal palette harmony between Upper & Lower (up to 5 pts)
  const isClassicPair =
    uColor === lColor ||
    uColor === 'gold' ||
    lColor === 'gold' ||
    uColor === 'pearl' ||
    lColor === 'pearl' ||
    (event.targetColors.includes(uColor) && event.targetColors.includes(lColor));

  if (uColor === lColor && event.targetColors.includes(uColor)) {
    colorRaw += 5;
  } else if (isClassicPair) {
    colorRaw += 4;
  } else {
    colorRaw += 1;
  }

  const colorScore = Math.min(25, Math.max(5, colorRaw));

  // 3. CHARACTER SYNERGY (Max 25 pts)
  let charRaw = 0;
  // Does character match event mood? (up to 8 pts)
  if (event.preferredCharacterIds.includes(char.id)) {
    charRaw += 8;
  } else {
    charRaw += 4;
  }

  // Does outfit style match character's aura? (up to 8 pts)
  let styleMatches = 0;
  if (char.preferredStyles.includes(upper.styleTag)) styleMatches += 1;
  if (char.preferredStyles.includes(lower.styleTag)) styleMatches += 1;
  if (hair.characterAffinity.includes(char.id)) styleMatches += 1;
  if (headwear.characterAffinity.includes(char.id)) styleMatches += 1;
  charRaw += Math.min(8, styleMatches * 2 + 1);

  // Does chosen color flatter the character? (up to 9 pts)
  const uCharHit = char.preferredColors.includes(uColor);
  const lCharHit = char.preferredColors.includes(lColor);
  if (uCharHit && lCharHit) charRaw += 9;
  else if (uCharHit || lCharHit) charRaw += 6;
  else charRaw += 3;

  const characterScore = Math.min(25, Math.max(8, charRaw));

  // 4. THAI ENSEMBLE COMBO & COHESION (Max 15 pts)
  let comboScore = 6;
  let comboNameTh: string | null = null;

  // Detect authentic named Thai combos
  if (
    upper.id === 'upper_chakkri_gold' &&
    lower.id === 'lower_yokdok_pleat' &&
    (headwear.id === 'head_chada' || headwear.id === 'head_ratklao') &&
    (jewelry.id === 'jewel_krongkho' || jewelry.id === 'jewel_sangwan')
  ) {
    comboScore = 15;
    comboNameTh = 'ชุดไทยจักรีเต็มยศ';
  } else if (
    upper.id === 'upper_lanna_pat' &&
    lower.id === 'lower_lanna_tinjok' &&
    (headwear.id === 'head_lanna_crown' || hair.id === 'hair_lanna_bun')
  ) {
    comboScore = 15;
    comboNameTh = 'ชุดแม่ญิงล้านนาเวียงพิงค์';
  } else if (
    upper.id === 'upper_rama5_lace' &&
    (lower.id === 'lower_chong_kraben' || lower.id === 'lower_rama5_skirt') &&
    (jewelry.id === 'jewel_pearls' || headwear.id === 'head_rama5_pearl')
  ) {
    comboScore = 15;
    comboNameTh = 'ชุดไทยประยุกต์สมัย ร.5';
  } else if (
    upper.id === 'upper_boromphiman' &&
    (lower.id === 'lower_yokdok_pleat' || lower.id === 'lower_wrap_sinh') &&
    (jewelry.id === 'jewel_krongkho' || jewelry.id === 'jewel_belt_earring')
  ) {
    comboScore = 14;
    comboNameTh = 'ชุดไทยบรมพิมานทรงคุณค่า';
  } else if (
    upper.id === 'upper_chitralada' &&
    lower.id === 'lower_wrap_sinh'
  ) {
    comboScore = 13;
    comboNameTh = 'ชุดไทยจิตรลดาพิธีการ';
  } else if (
    upper.id === 'upper_pleated_sabai' &&
    (lower.id === 'lower_festive_pleat' || lower.id === 'lower_chong_kraben')
  ) {
    comboScore = 13;
    comboNameTh = 'ชุดไทยสไบพลีทอ่อนช้อย';
  } else if (upper.styleTag === lower.styleTag) {
    comboScore = 12;
    comboNameTh = 'องค์ประกอบเข้าชุดกลมกลืน';
  } else {
    // Check era clashes (e.g. R.5 lace with Chada crown, or Lanna top with Royal Chada)
    const isClash =
      (upper.styleTag === 'rama5' && headwear.id === 'head_chada') ||
      (upper.styleTag === 'lanna' && headwear.id === 'head_chada') ||
      (upper.styleTag === 'rueanton' && headwear.id === 'head_chada');
    comboScore = isClash ? 4 : 9;
  }

  const total = Math.min(100, eventScore + colorScore + characterScore + comboScore);
  const stars: 1 | 2 | 3 = total >= 85 ? 3 : total >= 68 ? 2 : 1;

  // Dynamic Judge Feedback
  const targetColorNames = event.targetColors
    .map((id) => SILK_COLOR_MAP.get(id)?.shortTh ?? id)
    .join(' / ');

  const eventComment =
    eventScore >= 29
      ? `แต่งชุดได้ตรงกาลเทศะของ "${event.titleTh}" อย่างสมบูรณ์แบบ`
      : eventScore >= 21
        ? `ภาพรวมเหมาะกับงาน แต่ลองปรับทรงเสื้อ-ผ้านุ่งหรือพร็อพให้ตรงธีมมากขึ้น`
        : `สไตล์ชุดยังไม่ตรงกับบริบทของงาน "${event.titleTh}" เท่าที่ควร`;

  const colorComment =
    colorScore >= 21
      ? `โทนสี${SILK_COLOR_MAP.get(uColor)?.shortTh}และ${SILK_COLOR_MAP.get(lColor)?.shortTh}ขับผิวและตรงโจทย์สี${targetColorNames}มาก!`
      : colorScore >= 14
        ? `โทนสีดูกลมกลืนดี แต่หากเน้นสี${targetColorNames}จะโดดเด่นขึ้นอีก`
        : `สีชุดยังไม่ตรงกับโทนสีโจทย์ (${targetColorNames}) ลองปรับสีสไบและผ้านุ่ง`;

  const charComment =
    characterScore >= 21
      ? `ออร่าของ "${char.nameTh}" ส่งเสริมชุดไทยลุคนี้ได้อย่างมีเสน่ห์สุดๆ`
      : characterScore >= 15
        ? `"${char.nameTh}" ใส่ชุดนี้ได้น่ารัก หากเลือกสีหรือทรงผมเข้าบุคลิกจะยิ่งปัง`
        : `ลองเลือกคาร์แรคเตอร์หรือโทนสีที่เข้ากับบุคลิกเฉพาะตัวให้มากขึ้น`;

  const comboComment = comboNameTh
    ? `ได้รับโบนัส "${comboNameTh}" จัดวางเครื่องประดับและชุดได้งดงามลงตัว`
    : comboScore <= 5
      ? `เครื่องหัวหรือช่วงยุคของชุดดูขัดกันเล็กน้อย ลองจับคู่ให้เป็นยุคเดียวกัน`
      : `การผสมผสานชิ้นส่วนชุดไทยมีความสร้างสรรค์ดี`;

  return {
    eventScore,
    colorScore,
    characterScore,
    comboScore,
    total,
    stars,
    comboNameTh,
    commentsTh: {
      event: eventComment,
      color: colorComment,
      character: charComment,
      combo: comboComment,
    },
  };
}

export function evaluateContestStandings(
  playerOutfit: OutfitSelection,
  event: ContestEvent
): ContestantResult[] {
  const playerBreakdown = evaluateOutfit(playerOutfit, event);

  const entries: Omit<ContestantResult, 'rank'>[] = [
    {
      id: 'player',
      isPlayer: true,
      stylistNameTh: 'คุณ (ผู้เข้าแข่งขัน)',
      stylistTitleTh: 'สไตลิสต์ไทยอนิเมะ',
      outfit: playerOutfit,
      breakdown: playerBreakdown,
    },
    ...event.rivals.map((rival) => ({
      id: rival.id,
      isPlayer: false,
      stylistNameTh: rival.rivalNameTh,
      stylistTitleTh: rival.rivalTitleTh,
      outfit: rival.outfit,
      breakdown: evaluateOutfit(rival.outfit, event),
    })),
  ];

  // Sort descending by total score; player wins ties for rewarding UX
  entries.sort((a, b) => {
    if (b.breakdown.total !== a.breakdown.total) {
      return b.breakdown.total - a.breakdown.total;
    }
    return a.isPlayer ? -1 : 1;
  });

  return entries.map((entry, idx) => ({
    ...entry,
    rank: (idx + 1) as 1 | 2 | 3,
  }));
}
