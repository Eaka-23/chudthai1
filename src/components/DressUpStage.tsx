import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Info,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ANIME_CHARACTERS,
  CHARACTER_MAP,
  COSTUME_ITEMS,
  HAIR_COLORS,
  ITEM_MAP,
  SILK_COLORS,
  SILK_COLOR_MAP,
} from '../data/gameData';
import {
  ColorToneId,
  ContestEvent,
  GameMode,
  HairColorId,
  ItemCategory,
  OutfitSelection,
} from '../types/game';
import { evaluateOutfit } from '../utils/scoring';
import { AnimeThaiDoll } from './AnimeThaiDoll';
import { ItemThumbnail } from './ItemThumbnail';

interface DressUpStageProps {
  event: ContestEvent;
  gameMode: GameMode;
  outfit: OutfitSelection;
  onChangeOutfit: (next: OutfitSelection) => void;
  onSubmit: () => void;
  onBack: () => void;
  onReset: () => void;
  muted: boolean;
  onToggleMute: () => void;
  onPlaySound: (kind: 'select' | 'color') => void;
}

const CATEGORY_TABS: { id: ItemCategory; labelTh: string }[] = [
  { id: 'character', labelTh: 'คาร์แรคเตอร์' },
  { id: 'upper', labelTh: 'สไบ/เสื้อ' },
  { id: 'lower', labelTh: 'ผ้านุ่ง' },
  { id: 'hair', labelTh: 'ทรงผม' },
  { id: 'headwear', labelTh: 'เครื่องหัว' },
  { id: 'jewelry', labelTh: 'เครื่องประดับ' },
  { id: 'prop', labelTh: 'พร็อพ' },
];

export const DressUpStage: React.FC<DressUpStageProps> = ({
  event,
  gameMode,
  outfit,
  onChangeOutfit,
  onSubmit,
  onBack,
  onReset,
  muted,
  onToggleMute,
  onPlaySound,
}) => {
  const [activeTab, setActiveTab] = useState<ItemCategory>('upper');
  const [showBriefModal, setShowBriefModal] = useState(true);
  const [bgError, setBgError] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);

  // Reset modal & timer when event changes
  useEffect(() => {
    setBgError(false);
    setTimeLeft(60);
    setShowBriefModal(true);
  }, [event.id, gameMode]);

  // Countdown only in TIMED_DUEL after closing initial brief
  useEffect(() => {
    if (gameMode !== 'TIMED_DUEL' || showBriefModal) return;
    if (timeLeft <= 0) {
      onSubmit();
      return;
    }
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gameMode, showBriefModal, timeLeft, onSubmit]);

  const activeChar = CHARACTER_MAP.get(outfit.characterId) ?? ANIME_CHARACTERS[0];
  const liveScore = evaluateOutfit(outfit, event);

  const filteredItems = COSTUME_ITEMS.filter((item) => item.category === activeTab);

  const handleSelectItem = (itemId: string) => {
    onPlaySound('select');
    const item = ITEM_MAP.get(itemId);
    if (!item) return;

    if (item.category === 'hair') {
      onChangeOutfit({ ...outfit, hairId: itemId });
    } else if (item.category === 'upper') {
      onChangeOutfit({ ...outfit, upperId: itemId });
    } else if (item.category === 'lower') {
      onChangeOutfit({ ...outfit, lowerId: itemId });
    } else if (item.category === 'headwear') {
      onChangeOutfit({ ...outfit, headwearId: itemId });
    } else if (item.category === 'jewelry') {
      onChangeOutfit({ ...outfit, jewelryId: itemId });
    } else if (item.category === 'prop') {
      onChangeOutfit({ ...outfit, propId: itemId });
    }
  };

  const handleSelectCharacter = (charId: string) => {
    onPlaySound('select');
    const char = CHARACTER_MAP.get(charId);
    if (!char) return;
    onChangeOutfit({
      ...outfit,
      characterId: char.id,
    });
  };

  const handleSelectSilkColor = (colorId: ColorToneId) => {
    onPlaySound('color');
    if (activeTab === 'upper') {
      onChangeOutfit({ ...outfit, upperColorId: colorId });
    } else if (activeTab === 'lower') {
      onChangeOutfit({ ...outfit, lowerColorId: colorId });
    }
  };

  const handleSelectHairColor = (colorId: HairColorId) => {
    onPlaySound('color');
    onChangeOutfit({ ...outfit, hairColorId: colorId });
  };

  const isEquipped = (itemId: string): boolean => {
    return (
      outfit.hairId === itemId ||
      outfit.upperId === itemId ||
      outfit.lowerId === itemId ||
      outfit.headwearId === itemId ||
      outfit.jewelryId === itemId ||
      outfit.propId === itemId
    );
  };

  return (
    <div className="relative flex flex-col h-full w-full bg-[#FAF6EE] text-[#1E162B] overflow-hidden">
      {/* === STAGE UPPER SECTION (58% height of 9:16 frame) === */}
      <div className="relative h-[58%] w-full shrink-0 overflow-hidden bg-gradient-to-b from-[#2A1D3D] to-[#140D21]">
        {!bgError && (
          <img
            src={event.backgroundImage}
            alt={event.venueTh}
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {/* Subtle top & bottom gradient scrims for crisp HUD contrast */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/70 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/65 to-transparent pointer-events-none" />

        {/* Compact Top Bar HUD */}
        <header className="relative z-10 flex items-center justify-between gap-2 px-3 pt-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="กลับหน้าหลัก"
            className="min-h-[40px] min-w-[40px] rounded-lg bg-black/45 hover:bg-black/65 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex-1 min-w-0 text-center">
            <p className="text-[11px] text-amber-300 font-medium truncate">
              ด่าน {event.roundNumber} · {event.venueTh}
            </p>
            <h2 className="text-xs sm:text-sm font-bold text-white truncate">
              {event.titleTh}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowBriefModal(true)}
              aria-label="ดูโจทย์ประกวด"
              className="min-h-[40px] px-2.5 rounded-lg bg-black/45 hover:bg-black/65 text-amber-200 border border-amber-300/30 text-xs font-medium flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
              <span>โจทย์</span>
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'เปิดเสียง' : 'ปิดเสียง'}
              className="min-h-[40px] min-w-[40px] rounded-lg bg-black/45 hover:bg-black/65 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Left Floating Contest Clue Strip (Unboxed clean readability on translucent surface) */}
        <div className="relative z-10 px-3 pt-1.5 flex items-start justify-between pointer-events-none">
          <div className="bg-black/45 backdrop-blur-sm rounded-lg px-2.5 py-1.5 border border-white/15 text-[11px] text-white space-y-0.5 max-w-[168px]">
            <div className="flex items-center gap-1.5">
              <span className="text-amber-300 font-medium">โทนสีโจทย์:</span>
              <div className="flex items-center gap-1">
                {event.targetColors.map((cid) => {
                  const p = SILK_COLOR_MAP.get(cid);
                  return (
                    <span
                      key={cid}
                      title={p?.nameTh}
                      className="w-3 h-3 rounded-full border border-white/80 inline-block"
                      style={{ backgroundColor: p?.primary }}
                    />
                  );
                })}
              </div>
            </div>
            <p className="text-stone-200 truncate">
              นางแบบ: <span className="font-semibold text-white">{activeChar.nameTh}</span>
            </p>
            {liveScore.comboNameTh && (
              <p className="text-amber-300 font-medium truncate">
                ชุด: {liveScore.comboNameTh}
              </p>
            )}
          </div>

          <div className="flex flex-col items-end gap-1">
            {gameMode === 'TIMED_DUEL' && (
              <div
                className={`px-2.5 py-1 rounded-lg backdrop-blur-sm border text-xs font-mono-num font-bold flex items-center gap-1 ${
                  timeLeft <= 15
                    ? 'bg-rose-900/75 border-rose-400 text-rose-100'
                    : 'bg-black/50 border-white/20 text-amber-200'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{timeLeft}s</span>
              </div>
            )}

            <button
              type="button"
              onClick={onReset}
              title="รีเซ็ตชุดเริ่มต้น"
              className="pointer-events-auto min-h-[36px] px-2.5 rounded-lg bg-black/45 hover:bg-black/65 border border-white/15 text-[11px] text-stone-200 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>รีเซ็ต</span>
            </button>
          </div>
        </div>

        {/* Center Anime Character Stage */}
        <div className="absolute inset-x-0 bottom-1 top-14 flex items-end justify-center pointer-events-none">
          <AnimeThaiDoll
            outfit={outfit}
            className="h-full max-h-[380px] w-auto object-contain transition-transform duration-200"
          />
        </div>

        {/* Bottom-Right Submit Runway Action */}
        <div className="absolute bottom-3 right-3 z-20">
          <button
            type="button"
            onClick={onSubmit}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 active:scale-[0.97] text-[#191224] font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-lg shadow-black/40 transition-all whitespace-nowrap cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>ส่งชุดเข้าประกวด</span>
          </button>
        </div>

        {/* Bottom-Left Harmony Preview Meter */}
        <div className="absolute bottom-3 left-3 z-20 bg-black/55 backdrop-blur-sm border border-white/15 rounded-xl px-2.5 py-1.5 text-white">
          <div className="flex items-center gap-2 text-[11px]">
            <span className="text-stone-300">ความเข้ากัน</span>
            <span className="font-mono-num font-bold text-amber-300">
              {liveScore.total}/100
            </span>
          </div>
          <div className="w-24 h-1.5 bg-white/15 rounded-full overflow-hidden mt-1">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${liveScore.total}%` }}
            />
          </div>
        </div>
      </div>

      {/* === WARDROBE DRAWER (42% height, Ergonomic Thumb Zone) === */}
      <div className="flex-1 flex flex-col bg-[#FAF6EE] border-t border-amber-700/20 min-h-0">
        {/* Category Tabs */}
        <nav
          aria-label="หมวดหมู่เครื่องแต่งกาย"
          className="flex items-center gap-1 px-2.5 pt-2 pb-1.5 overflow-x-auto wardrobe-scroll border-b border-[#E7DEC8] shrink-0"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  onPlaySound('select');
                  setActiveTab(tab.id);
                }}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#2B1F3F] text-amber-300 shadow-sm'
                    : 'text-[#5C4E6E] hover:bg-[#EFE7D6] hover:text-[#1E162B]'
                }`}
              >
                {tab.labelTh}
              </button>
            );
          })}
        </nav>

        {/* Contextual Silk/Hair Color Swatch Bar */}
        {(activeTab === 'upper' || activeTab === 'lower' || activeTab === 'hair') && (
          <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-[#F3ECE0] border-b border-[#E5DAC4] shrink-0">
            <span className="text-[11px] font-semibold text-[#5C4E6E] whitespace-nowrap">
              {activeTab === 'hair' ? 'สีผม:' : 'โทนสีผ้าไหม:'}
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto wardrobe-scroll py-0.5">
              {activeTab === 'hair'
                ? HAIR_COLORS.map((hc) => {
                    const selected = outfit.hairColorId === hc.id;
                    return (
                      <button
                        key={hc.id}
                        type="button"
                        onClick={() => handleSelectHairColor(hc.id)}
                        title={hc.nameTh}
                        aria-label={`สีผม ${hc.nameTh}`}
                        className={`w-7 h-7 rounded-full border-2 transition-transform shrink-0 cursor-pointer ${
                          selected
                            ? 'border-amber-600 scale-110 ring-2 ring-amber-400/50'
                            : 'border-white hover:scale-105'
                        }`}
                        style={{ backgroundColor: hc.base }}
                      />
                    );
                  })
                : SILK_COLORS.map((sc) => {
                    const currentId =
                      activeTab === 'upper' ? outfit.upperColorId : outfit.lowerColorId;
                    const selected = currentId === sc.id;
                    const isTarget = event.targetColors.includes(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => handleSelectSilkColor(sc.id)}
                        title={`${sc.nameTh}${isTarget ? ' (สีโจทย์)' : ''}`}
                        aria-label={`โทนสี ${sc.nameTh}`}
                        className={`relative w-7 h-7 rounded-full border-2 transition-transform shrink-0 cursor-pointer ${
                          selected
                            ? 'border-[#1E162B] scale-110 ring-2 ring-amber-500/50'
                            : 'border-white hover:scale-105'
                        }`}
                        style={{ backgroundColor: sc.primary }}
                      >
                        {isTarget && (
                          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white" />
                        )}
                      </button>
                    );
                  })}
            </div>
          </div>
        )}

        {/* Item / Character Grid */}
        <div className="flex-1 overflow-y-auto wardrobe-scroll p-2.5">
          {activeTab === 'character' ? (
            <div className="grid grid-cols-2 gap-2">
              {ANIME_CHARACTERS.map((char) => {
                const selected = outfit.characterId === char.id;
                const isBestFit = event.preferredCharacterIds.includes(char.id);
                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => handleSelectCharacter(char.id)}
                    className={`text-left p-2.5 rounded-xl border transition-all flex flex-col gap-1.5 cursor-pointer ${
                      selected
                        ? 'bg-white border-amber-600 shadow-sm ring-1 ring-amber-500/40'
                        : 'bg-white/75 border-[#E5DAC4] hover:border-amber-500/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-6 h-6 rounded-full border border-black/10 shrink-0 flex items-center justify-center text-[11px] font-bold text-white"
                          style={{ backgroundColor: char.eyeBase }}
                        >
                          {char.nameJp[0]}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#1E162B] truncate">
                            {char.nameTh} ({char.nameJp})
                          </p>
                          <p className="text-[10px] text-[#6B5B7B] truncate">
                            {char.archetypeTh}
                          </p>
                        </div>
                      </div>
                      {selected && (
                        <Check className="w-4 h-4 text-amber-600 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-[#5C4E6E] line-clamp-2 leading-snug">
                      {char.bioTh}
                    </p>
                    {isBestFit && (
                      <p className="text-[10px] font-semibold text-amber-700">
                        ★ เข้ากับโจทย์งานนี้
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {filteredItems.map((item) => {
                const equipped = isEquipped(item.id);
                const colorForPreview =
                  item.category === 'upper'
                    ? outfit.upperColorId
                    : item.category === 'lower'
                      ? outfit.lowerColorId
                      : item.defaultColor;
                const isEventMatch =
                  item.eventAffinity.includes(event.id) ||
                  event.targetStyles.includes(item.styleTag);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectItem(item.id)}
                    className={`relative p-2 rounded-xl border text-center flex flex-col items-center justify-between gap-1 transition-all cursor-pointer min-h-[100px] ${
                      equipped
                        ? 'bg-white border-amber-600 shadow-sm ring-1 ring-amber-500/40'
                        : 'bg-white/75 border-[#E5DAC4] hover:bg-white hover:border-amber-500/50'
                    }`}
                  >
                    {equipped && (
                      <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-amber-600 text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                    )}
                    {isEventMatch && !equipped && (
                      <span
                        title="เหมาะกับโจทย์งานนี้"
                        className="absolute top-1.5 left-1.5 text-[10px] font-bold text-amber-600"
                      >
                        ★
                      </span>
                    )}

                    <ItemThumbnail item={item} activeColorId={colorForPreview} />

                    <div className="w-full">
                      <p className="text-[11px] font-semibold text-[#1E162B] leading-tight line-clamp-2">
                        {item.nameTh}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* === CONTEST BRIEF MODAL === */}
      {showBriefModal && (
        <div className="absolute inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-[360px] bg-[#FAF6EE] text-[#1E162B] rounded-2xl border border-amber-500/40 shadow-2xl overflow-hidden">
            <div className="bg-[#241938] text-white px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-amber-300 font-medium">
                  โจทย์ประกวดด่านที่ {event.roundNumber} · {event.venueTh}
                </p>
                <h3 className="font-display text-base font-bold">{event.titleTh}</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowBriefModal(false)}
                aria-label="ปิดหน้าต่างโจทย์"
                className="min-h-[36px] min-w-[36px] rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 text-xs leading-relaxed">
              <p className="text-[#2D2240] font-medium">{event.briefTh}</p>

              <div className="bg-[#F2E9D8] rounded-xl p-3 space-y-2 border border-[#E2D4BA]">
                <div className="flex items-center justify-between">
                  <span className="text-[#6B5B7B] font-medium">โทนสีหลักที่แนะนำ:</span>
                  <div className="flex items-center gap-2 font-semibold">
                    {event.targetColors.map((cid) => {
                      const p = SILK_COLOR_MAP.get(cid);
                      return (
                        <span key={cid} className="flex items-center gap-1">
                          <span
                            className="w-3 h-3 rounded-full border border-black/20 inline-block"
                            style={{ backgroundColor: p?.primary }}
                          />
                          <span>{p?.shortTh}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#6B5B7B] font-medium">คาร์แรคเตอร์เด่น:</span>
                  <span className="font-semibold">
                    {event.preferredCharacterIds
                      .map((id) => CHARACTER_MAP.get(id)?.nameTh)
                      .join(' / ')}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-amber-800 bg-amber-100/80 rounded-lg px-3 py-2 border border-amber-300/60">
                {event.hintTh}
              </p>

              <button
                type="button"
                onClick={() => setShowBriefModal(false)}
                className="w-full min-h-[44px] rounded-xl bg-[#241938] hover:bg-[#32234D] text-amber-300 font-bold text-sm transition-colors cursor-pointer"
              >
                เริ่มแต่งตัวเลย
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
