import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookmarkCheck,
  BookmarkPlus,
  Crown,
  Home,
  RotateCcw,
  Star,
} from 'lucide-react';
import { ContestEvent, ContestantResult } from '../types/game';
import { AnimeThaiDoll } from './AnimeThaiDoll';

interface RunwayResultsProps {
  event: ContestEvent;
  standings: ContestantResult[];
  hasNextStage: boolean;
  isSaved: boolean;
  onSaveLook: () => void;
  onRetry: () => void;
  onNextStage: () => void;
  onBackHome: () => void;
}

export const RunwayResults: React.FC<RunwayResultsProps> = ({
  event,
  standings,
  hasNextStage,
  isSaved,
  onSaveLook,
  onRetry,
  onNextStage,
  onBackHome,
}) => {
  const playerResult = standings.find((s) => s.isPlayer) ?? standings[0];
  const [inspectId, setInspectId] = useState<string>(playerResult.id);

  const inspected =
    standings.find((s) => s.id === inspectId) ?? playerResult;
  const isWinner = playerResult.rank === 1;

  // Order for 3-person podium display: 2nd (left), 1st (center), 3rd (right)
  const first = standings.find((s) => s.rank === 1) ?? standings[0];
  const second = standings.find((s) => s.rank === 2) ?? standings[1];
  const third = standings.find((s) => s.rank === 3) ?? standings[2];
  const podiumOrder = [second, first, third].filter(Boolean);

  return (
    <div className="relative flex flex-col h-full w-full bg-[#191224] text-[#FAF6EE] overflow-hidden">
      {/* Runway Showcase Stage Header + 3 Contestants */}
      <div className="relative h-[47%] w-full shrink-0 overflow-hidden bg-[#140D20]">
        <img
          src={event.backgroundImage}
          alt={event.venueTh}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#191224] via-[#191224]/30 to-black/65" />

        {/* Result Banner */}
        <div className="relative z-10 px-4 pt-3 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-amber-300 font-medium">
              ผลการตัดสิน · {event.titleTh}
            </p>
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-1.5">
              {isWinner ? (
                <>
                  <Crown className="w-5 h-5 text-amber-400" />
                  <span>ชนะเลิศอันดับ 1!</span>
                </>
              ) : (
                <>
                  <Award className="w-5 h-5 text-amber-300" />
                  <span>ได้อันดับที่ {playerResult.rank}</span>
                </>
              )}
            </h2>
          </div>

          <div className="text-right">
            <div className="flex items-center justify-end gap-0.5">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-4 h-4 ${
                    s <= playerResult.breakdown.stars
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-white/25'
                  }`}
                />
              ))}
            </div>
            <p className="font-mono-num text-base font-bold text-amber-300">
              {playerResult.breakdown.total} / 100
            </p>
          </div>
        </div>

        {/* 3-Contestant Runway Podium */}
        <div className="absolute inset-x-2 bottom-0 top-14 grid grid-cols-3 items-end gap-1">
          {podiumOrder.map((c) => {
            const isSelected = c.id === inspected.id;
            const isFirst = c.rank === 1;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setInspectId(c.id)}
                className={`relative flex flex-col items-center justify-end h-full transition-transform cursor-pointer group ${
                  isFirst ? 'pb-2 z-10' : 'pb-0 opacity-90'
                }`}
              >
                <div
                  className={`w-full flex items-end justify-center transition-transform ${
                    isFirst ? 'h-[82%]' : 'h-[72%]'
                  } ${isSelected ? 'scale-[1.04]' : 'group-hover:scale-[1.02]'}`}
                >
                  <AnimeThaiDoll outfit={c.outfit} className="h-full w-auto" />
                </div>

                {/* Podium Label */}
                <div
                  className={`w-full px-1.5 py-1 rounded-lg text-center border transition-colors ${
                    isSelected
                      ? 'bg-amber-500 text-[#191224] border-amber-300'
                      : 'bg-black/65 text-white border-white/15'
                  }`}
                >
                  <p className="text-[10px] font-bold truncate">
                    #{c.rank} {c.isPlayer ? 'คุณ' : c.stylistNameTh.split(' ')[0]}
                  </p>
                  <p className="font-mono-num text-[10px] font-semibold">
                    {c.breakdown.total} คะแนน
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Score Breakdown & Judge Comments */}
      <div className="flex-1 overflow-y-auto wardrobe-scroll px-4 py-3 space-y-2.5">
        <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2">
          <div>
            <span className="text-stone-400">กำลังดูผลคะแนนของ: </span>
            <span className="font-bold text-amber-300">{inspected.stylistNameTh}</span>
          </div>
          {inspected.breakdown.comboNameTh && (
            <span className="text-[11px] font-semibold text-emerald-300">
              ★ {inspected.breakdown.comboNameTh}
            </span>
          )}
        </div>

        {/* 4 Scoring Bars */}
        <div className="space-y-2">
          {[
            {
              label: 'ตรงตามงานและกาลเทศะ',
              score: inspected.breakdown.eventScore,
              max: 35,
              comment: inspected.breakdown.commentsTh.event,
              barColor: 'bg-amber-400',
            },
            {
              label: 'ความกลมกลืนของโทนสี',
              score: inspected.breakdown.colorScore,
              max: 25,
              comment: inspected.breakdown.commentsTh.color,
              barColor: 'bg-rose-400',
            },
            {
              label: 'เข้ากับคาร์แรคเตอร์อนิเมะ',
              score: inspected.breakdown.characterScore,
              max: 25,
              comment: inspected.breakdown.commentsTh.character,
              barColor: 'bg-sky-400',
            },
            {
              label: 'คอมโบและความลงตัวชุดไทย',
              score: inspected.breakdown.comboScore,
              max: 15,
              comment: inspected.breakdown.commentsTh.combo,
              barColor: 'bg-emerald-400',
            },
          ].map((row) => (
            <div key={row.label} className="bg-[#231934] rounded-xl p-2.5 border border-white/10">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-semibold text-white">{row.label}</span>
                <span className="font-mono-num font-bold text-amber-300">
                  {row.score} / {row.max}
                </span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-1.5">
                <div
                  className={`h-full ${row.barColor} transition-all duration-500`}
                  style={{ width: `${Math.round((row.score / row.max) * 100)}%` }}
                />
              </div>
              <p className="text-[11px] text-stone-300 leading-snug">{row.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="px-3 py-2.5 bg-[#150F20] border-t border-white/10 flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onBackHome}
          aria-label="กลับหน้าหลัก"
          className="min-h-[44px] min-w-[44px] rounded-xl bg-[#271D3A] hover:bg-[#34274C] text-stone-200 flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <Home className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onSaveLook}
          disabled={isSaved}
          className={`min-h-[44px] px-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isSaved
              ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300'
              : 'bg-[#271D3A] hover:bg-[#34274C] border-amber-300/25 text-amber-200'
          }`}
        >
          {isSaved ? (
            <>
              <BookmarkCheck className="w-4 h-4" />
              <span>บันทึกแล้ว</span>
            </>
          ) : (
            <>
              <BookmarkPlus className="w-4 h-4" />
              <span>บันทึกชุด</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onRetry}
          className="min-h-[44px] px-3 rounded-xl bg-[#271D3A] hover:bg-[#34274C] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>แต่งใหม่</span>
        </button>

        {hasNextStage && (
          <button
            type="button"
            onClick={onNextStage}
            className="flex-1 min-h-[44px] px-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-[#191224] font-bold text-xs flex items-center justify-center gap-1 transition-all whitespace-nowrap cursor-pointer"
          >
            <span>ด่านถัดไป</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
