import React from 'react';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { CHARACTER_MAP } from '../data/gameData';
import { SavedLook } from '../types/game';
import { AnimeThaiDoll } from './AnimeThaiDoll';

interface LookbookModalProps {
  looks: SavedLook[];
  onDeleteLook: (id: string) => void;
  onClose: () => void;
}

export const LookbookModal: React.FC<LookbookModalProps> = ({
  looks,
  onDeleteLook,
  onClose,
}) => {
  return (
    <div className="flex flex-col h-full w-full bg-[#191224] text-[#FAF6EE]">
      <header className="flex items-center justify-between px-4 py-3 border-b border-white/10 shrink-0">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[40px] min-w-[40px] rounded-lg bg-[#271D3A] hover:bg-[#34274C] flex items-center justify-center text-white cursor-pointer"
          aria-label="กลับ"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="text-center">
          <h2 className="font-display text-base font-bold text-white">
            สมุดภาพชุดไทยอนิเมะ
          </h2>
          <p className="text-[11px] text-stone-400">
            บันทึกแล้ว {looks.length} ชุด
          </p>
        </div>
        <div className="w-10" />
      </header>

      <div className="flex-1 overflow-y-auto wardrobe-scroll p-4">
        {looks.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-6 space-y-2">
            <p className="text-sm font-semibold text-amber-200">
              ยังไม่มีชุดที่บันทึกไว้
            </p>
            <p className="text-xs text-stone-400 leading-relaxed">
              เข้าประกวดและกดปุ่ม &ldquo;บันทึกชุด&rdquo; ในหน้าผลคะแนนเพื่อเก็บผลงานชุดไทยสวยๆ ไว้ในสมุดภาพ
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {looks.map((look) => {
              const char = CHARACTER_MAP.get(look.outfit.characterId);
              return (
                <div
                  key={look.id}
                  className="bg-[#231934] rounded-2xl border border-amber-300/20 overflow-hidden flex flex-col"
                >
                  <div className="h-52 bg-gradient-to-b from-[#2E2046] to-[#171024] flex items-end justify-center pt-2">
                    <AnimeThaiDoll outfit={look.outfit} className="h-full w-auto" />
                  </div>
                  <div className="p-2.5 space-y-1">
                    <div className="flex items-center justify-between gap-1 text-[10px] text-amber-300 font-mono-num">
                      <span>อันดับ #{look.rank}</span>
                      <span>{look.totalScore}/100</span>
                    </div>
                    <p className="text-xs font-bold text-white truncate">
                      {look.eventTitleTh}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-stone-300">
                        {char?.nameTh ?? 'ฮานะ'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteLook(look.id)}
                        aria-label="ลบชุดนี้"
                        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-400 hover:bg-white/5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
