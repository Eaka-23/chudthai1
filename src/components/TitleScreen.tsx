import React, { useState } from 'react';
import { BookOpen, Clock, Play, Star, Trophy, Volume2, VolumeX } from 'lucide-react';
import { CONTEST_EVENTS, HERO_COVER_IMAGE } from '../data/gameData';
import { ContestEvent, GameMode, StageProgress } from '../types/game';

interface TitleScreenProps {
  selectedEventId: string;
  onSelectEvent: (eventId: string) => void;
  gameMode: GameMode;
  onChangeMode: (mode: GameMode) => void;
  onStartGame: () => void;
  onOpenGallery: () => void;
  progressMap: Record<string, StageProgress>;
  savedLooksCount: number;
  muted: boolean;
  onToggleMute: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  selectedEventId,
  onSelectEvent,
  gameMode,
  onChangeMode,
  onStartGame,
  onOpenGallery,
  progressMap,
  savedLooksCount,
  muted,
  onToggleMute,
}) => {
  const [heroError, setHeroError] = useState(false);

  const totalWins = Object.values(progressMap).reduce((sum, p) => sum + (p.wins > 0 ? 1 : 0), 0);
  const totalStars = Object.values(progressMap).reduce((sum, p) => sum + p.bestStars, 0);

  const activeEvent: ContestEvent =
    CONTEST_EVENTS.find((e) => e.id === selectedEventId) ?? CONTEST_EVENTS[0];

  return (
    <div className="relative flex flex-col h-full w-full bg-[#191224] text-[#FAF6EE] overflow-hidden">
      {/* Top Hero Cover Area */}
      <div className="relative h-[46%] w-full shrink-0 overflow-hidden bg-gradient-to-b from-[#2E1F47] to-[#191224]">
        {!heroError && (
          <img
            src={HERO_COVER_IMAGE}
            alt="ตัวละครอนิเมะสวมชุดไทยจักรีสีทอง"
            referrerPolicy="no-referrer"
            onError={() => setHeroError(true)}
            className="w-full h-full object-cover object-top"
          />
        )}
        {/* Measured contrast scrim for crisp readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#191224] via-[#191224]/35 to-black/35" />

        {/* Compact Top Controls */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 pt-3 pb-2">
          <div className="flex items-center gap-2 text-xs text-amber-200/90 font-medium">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-mono-num">ชนะ {totalWins}/5 เวที</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">{totalStars}/15 ดาว</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenGallery}
              className="min-h-[40px] px-3 rounded-lg bg-black/45 hover:bg-black/65 border border-amber-300/25 text-xs font-medium text-amber-100 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span>สมุดภาพ ({savedLooksCount})</span>
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'เปิดเสียง' : 'ปิดเสียง'}
              className="min-h-[40px] min-w-[40px] rounded-lg bg-black/45 hover:bg-black/65 border border-amber-300/25 flex items-center justify-center text-amber-100 transition-colors cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-3 left-4 right-4">
          <p className="text-xs font-medium text-amber-300 tracking-wide mb-0.5">
            Siamese Muse · เวทีประกวดชุดไทยอนิเมะ 9:16
          </p>
          <h1 className="font-display text-2xl sm:text-[26px] font-bold leading-tight text-white [text-wrap:balance]">
            ประชันโฉมชุดไทยสไตล์อนิเมะ
          </h1>
          <p className="text-xs text-stone-300 mt-1 line-clamp-2 leading-relaxed">
            สร้างสรรค์ชุดไทยให้ตรงตามงาน โทนสี และคาร์แรคเตอร์ แข่งขันกับสไตลิสต์คู่แข่งเพื่อคว้ามงกุฎอันดับ 1
          </p>
        </div>
      </div>

      {/* Scrollable Stage Selector Body */}
      <div className="flex-1 overflow-y-auto wardrobe-scroll px-4 pt-2 pb-3 space-y-3">
        {/* Mode Switcher */}
        <div className="flex items-center justify-between gap-2 bg-[#241B35] p-1 rounded-xl border border-amber-300/15">
          <button
            type="button"
            onClick={() => onChangeMode('CONTEST')}
            className={`flex-1 min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              gameMode === 'CONTEST'
                ? 'bg-amber-500 text-[#191224]'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            โหมดประกวดชิงรางวัล
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('TIMED_DUEL')}
            className={`flex-1 min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
              gameMode === 'TIMED_DUEL'
                ? 'bg-amber-500 text-[#191224]'
                : 'text-stone-300 hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>แข่งจับเวลา 60 วิ</span>
          </button>
        </div>

        {/* Contest Stage List */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-amber-200">
              เลือกเวทีประกวด (5 โจทย์)
            </h2>
            <span className="text-[11px] text-stone-400">
              วัดผล งาน · สี · คาร์แรคเตอร์
            </span>
          </div>

          <div className="space-y-2">
            {CONTEST_EVENTS.map((ev) => {
              const isSelected = ev.id === activeEvent.id;
              const prog = progressMap[ev.id];
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => onSelectEvent(ev.id)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-[#2C2042] border-amber-400 shadow-[0_0_0_1px_rgba(251,191,36,0.35)]'
                      : 'bg-[#211831] border-white/10 hover:border-amber-300/35'
                  }`}
                >
                  <div className="w-11 h-14 rounded-lg overflow-hidden shrink-0 bg-[#140E1F] border border-white/10">
                    <img
                      src={ev.backgroundImage}
                      alt={ev.titleTh}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-amber-300 font-medium">
                        ด่านที่ {ev.roundNumber} · {ev.venueTh}
                      </span>
                      {prog && (
                        <span className="flex items-center gap-0.5 text-[11px] text-amber-300 font-mono-num shrink-0">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          {prog.bestScore}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-white truncate mt-0.5">
                      {ev.titleTh}
                    </p>
                    <p className="text-[11px] text-stone-300/90 truncate mt-0.5">
                      {ev.subtitleTh}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Sticky Primary CTA */}
      <div className="px-4 py-3 bg-[#150F20] border-t border-amber-300/15 shrink-0">
        <button
          type="button"
          onClick={onStartGame}
          className="w-full min-h-[48px] rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 active:scale-[0.99] text-[#191224] font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40 transition-all cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>เริ่มแต่งตัว · {activeEvent.titleTh}</span>
        </button>
      </div>
    </div>
  );
};
