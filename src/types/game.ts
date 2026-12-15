export type GameScreen = 'TITLE' | 'DRESSUP' | 'RESULTS' | 'GALLERY';

export type GameMode = 'CONTEST' | 'TIMED_DUEL';

export type ColorToneId =
  | 'gold'
  | 'lotus'
  | 'indigo'
  | 'crimson'
  | 'emerald'
  | 'plum'
  | 'pearl';

export type HairColorId =
  | 'obsidian'
  | 'chestnut'
  | 'honey'
  | 'sakura'
  | 'midnight';

export type ThaiStyleTag =
  | 'chakkri'
  | 'boromphiman'
  | 'chitralada'
  | 'rueanton'
  | 'rama5'
  | 'lanna'
  | 'festive';

export type ItemCategory =
  | 'character'
  | 'hair'
  | 'upper'
  | 'lower'
  | 'headwear'
  | 'jewelry'
  | 'prop';

export interface SilkColorPalette {
  id: ColorToneId;
  nameTh: string;
  shortTh: string;
  primary: string;
  light: string;
  dark: string;
  trim: string;
  accent: string;
}

export interface HairColorPalette {
  id: HairColorId;
  nameTh: string;
  base: string;
  highlight: string;
  shadow: string;
}

export interface AnimeCharacter {
  id: string;
  nameTh: string;
  nameJp: string;
  archetypeTh: string;
  bioTh: string;
  skinBase: string;
  skinShadow: string;
  blushColor: string;
  eyeBase: string;
  eyeDeep: string;
  eyeAccent: string;
  lipColor: string;
  eyeStyle: 'gentle' | 'regal' | 'cheerful' | 'serene';
  preferredColors: ColorToneId[];
  preferredStyles: ThaiStyleTag[];
  defaultHairId: string;
  defaultHairColor: HairColorId;
}

export interface ThaiCostumeItem {
  id: string;
  nameTh: string;
  category: Exclude<ItemCategory, 'character'>;
  styleTag: ThaiStyleTag;
  formality: number; // 1 (casual heritage) to 5 (grand royal)
  colorable: boolean;
  defaultColor: ColorToneId;
  descriptionTh: string;
  eventAffinity: string[];
  characterAffinity: string[];
}

export interface OutfitSelection {
  characterId: string;
  hairId: string;
  hairColorId: HairColorId;
  upperId: string;
  upperColorId: ColorToneId;
  lowerId: string;
  lowerColorId: ColorToneId;
  headwearId: string;
  jewelryId: string;
  propId: string;
}

export interface RivalEntry {
  id: string;
  rivalNameTh: string;
  rivalTitleTh: string;
  outfit: OutfitSelection;
}

export interface ContestEvent {
  id: string;
  roundNumber: number;
  titleTh: string;
  subtitleTh: string;
  venueTh: string;
  backgroundImage: string;
  targetColors: ColorToneId[];
  secondaryColors: ColorToneId[];
  targetStyles: ThaiStyleTag[];
  preferredCharacterIds: string[];
  minFormality: number;
  maxFormality: number;
  briefTh: string;
  hintTh: string;
  rivals: RivalEntry[];
}

export interface ScoreBreakdown {
  eventScore: number; // max 35
  colorScore: number; // max 25
  characterScore: number; // max 25
  comboScore: number; // max 15
  total: number; // max 100
  stars: 1 | 2 | 3;
  comboNameTh: string | null;
  commentsTh: {
    event: string;
    color: string;
    character: string;
    combo: string;
  };
}

export interface ContestantResult {
  id: string;
  isPlayer: boolean;
  stylistNameTh: string;
  stylistTitleTh: string;
  outfit: OutfitSelection;
  breakdown: ScoreBreakdown;
  rank: 1 | 2 | 3;
}

export interface SavedLook {
  id: string;
  eventId: string;
  eventTitleTh: string;
  outfit: OutfitSelection;
  totalScore: number;
  rank: number;
  savedAt: string;
}

export interface StageProgress {
  bestScore: number;
  bestStars: number;
  wins: number;
}
