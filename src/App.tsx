import { useEffect, useState } from 'react';
import { CONTEST_EVENTS, getDefaultOutfit } from './data/gameData';
import { DressUpStage } from './components/DressUpStage';
import { LookbookModal } from './components/LookbookModal';
import { RunwayResults } from './components/RunwayResults';
import { TitleScreen } from './components/TitleScreen';
import {
  ContestantResult,
  GameMode,
  GameScreen,
  OutfitSelection,
  SavedLook,
  StageProgress,
} from './types/game';
import { evaluateContestStandings } from './utils/scoring';
import { soundFX } from './utils/sound';

const STORAGE_PROGRESS_KEY = 'siamese_muse_progress_v1';
const STORAGE_LOOKS_KEY = 'siamese_muse_looks_v1';

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [selectedEventId, setSelectedEventId] = useState<string>(CONTEST_EVENTS[0].id);
  const [gameMode, setGameMode] = useState<GameMode>('CONTEST');
  const [outfit, setOutfit] = useState<OutfitSelection>(() => getDefaultOutfit('hana'));
  const [standings, setStandings] = useState<ContestantResult[]>([]);
  const [savedCurrentLook, setSavedCurrentLook] = useState(false);
  const [muted, setMuted] = useState(false);

  const [progressMap, setProgressMap] = useState<Record<string, StageProgress>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, StageProgress>) : {};
    } catch {
      return {};
    }
  });

  const [savedLooks, setSavedLooks] = useState<SavedLook[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_LOOKS_KEY);
      return raw ? (JSON.parse(raw) as SavedLook[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progressMap));
    } catch {
      // Ignore storage quota issues
    }
  }, [progressMap]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LOOKS_KEY, JSON.stringify(savedLooks));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedLooks]);

  const activeEventIndex = CONTEST_EVENTS.findIndex((e) => e.id === selectedEventId);
  const activeEvent =
    activeEventIndex >= 0 ? CONTEST_EVENTS[activeEventIndex] : CONTEST_EVENTS[0];

  const handleToggleMute = () => {
    const next = !muted;
    soundFX.muted = next;
    setMuted(next);
  };

  const handleStartContest = () => {
    soundFX.playSelect();
    setSavedCurrentLook(false);
    setScreen('DRESSUP');
  };

  const handleSubmitLook = () => {
    const results = evaluateContestStandings(outfit, activeEvent);
    setStandings(results);
    setSavedCurrentLook(false);
    setScreen('RESULTS');

    const playerRes = results.find((r) => r.isPlayer);
    if (playerRes) {
      if (playerRes.rank === 1) {
        soundFX.playWinFanfare();
      } else {
        soundFX.playSubmit();
      }

      setProgressMap((prev) => {
        const existing = prev[activeEvent.id] ?? {
          bestScore: 0,
          bestStars: 0,
          wins: 0,
        };
        return {
          ...prev,
          [activeEvent.id]: {
            bestScore: Math.max(existing.bestScore, playerRes.breakdown.total),
            bestStars: Math.max(existing.bestStars, playerRes.breakdown.stars),
            wins: existing.wins + (playerRes.rank === 1 ? 1 : 0),
          },
        };
      });
    }
  };

  const handleSaveCurrentLook = () => {
    if (savedCurrentLook) return;
    const playerRes = standings.find((r) => r.isPlayer);
    if (!playerRes) return;
    soundFX.playFinish();
    const newLook: SavedLook = {
      id: `${Date.now()}`,
      eventId: activeEvent.id,
      eventTitleTh: activeEvent.titleTh,
      outfit: { ...outfit },
      totalScore: playerRes.breakdown.total,
      rank: playerRes.rank,
      savedAt: new Date().toISOString(),
    };
    setSavedLooks((prev) => [newLook, ...prev].slice(0, 24));
    setSavedCurrentLook(true);
  };

  const handleDeleteLook = (id: string) => {
    setSavedLooks((prev) => prev.filter((l) => l.id !== id));
  };

  const handleNextStage = () => {
    const nextIdx = (activeEventIndex + 1) % CONTEST_EVENTS.length;
    setSelectedEventId(CONTEST_EVENTS[nextIdx].id);
    setSavedCurrentLook(false);
    soundFX.playSelect();
    setScreen('DRESSUP');
  };

  return (
    <main className="min-h-[100dvh] w-full bg-[#100B18] flex items-center justify-center sm:p-4 overflow-hidden">
      {/* Ambient studio glow behind 9:16 stage on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,168,67,0.14),transparent_60%)]"
      />

      {/* Dedicated 9:16 Portrait Game Frame */}
      <div className="relative w-full h-[100dvh] sm:h-[min(94dvh,860px)] sm:w-auto sm:aspect-[9/16] max-w-[490px] sm:rounded-[28px] overflow-hidden sm:border sm:border-amber-300/25 shadow-[0_24px_70px_rgba(0,0,0,0.75)] bg-[#191224]">
        {screen === 'TITLE' && (
          <TitleScreen
            selectedEventId={selectedEventId}
            onSelectEvent={(id) => {
              soundFX.playSelect();
              setSelectedEventId(id);
            }}
            gameMode={gameMode}
            onChangeMode={(m) => {
              soundFX.playSelect();
              setGameMode(m);
            }}
            onStartGame={handleStartContest}
            onOpenGallery={() => {
              soundFX.playSelect();
              setScreen('GALLERY');
            }}
            progressMap={progressMap}
            savedLooksCount={savedLooks.length}
            muted={muted}
            onToggleMute={handleToggleMute}
          />
        )}

        {screen === 'DRESSUP' && (
          <DressUpStage
            event={activeEvent}
            gameMode={gameMode}
            outfit={outfit}
            onChangeOutfit={setOutfit}
            onSubmit={handleSubmitLook}
            onBack={() => setScreen('TITLE')}
            onReset={() => {
              soundFX.playSelect();
              setOutfit(getDefaultOutfit(outfit.characterId));
            }}
            muted={muted}
            onToggleMute={handleToggleMute}
            onPlaySound={(kind) =>
              kind === 'color' ? soundFX.playColor() : soundFX.playSelect()
            }
          />
        )}

        {screen === 'RESULTS' && (
          <RunwayResults
            event={activeEvent}
            standings={standings}
            hasNextStage={CONTEST_EVENTS.length > 1}
            isSaved={savedCurrentLook}
            onSaveLook={handleSaveCurrentLook}
            onRetry={() => {
              soundFX.playSelect();
              setScreen('DRESSUP');
            }}
            onNextStage={handleNextStage}
            onBackHome={() => setScreen('TITLE')}
          />
        )}

        {screen === 'GALLERY' && (
          <LookbookModal
            looks={savedLooks}
            onDeleteLook={handleDeleteLook}
            onClose={() => setScreen('TITLE')}
          />
        )}
      </div>
    </main>
  );
}
