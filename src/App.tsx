/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  Player,
  RestTejo,
  MechaState,
  ScoreType,
  ThrowParams,
  GameMode,
  TargetMaterial,
  createFreshMechas,
} from './types';
import { soundEngine } from './audio/chiptuneSound';
import { Language, translations } from './i18n/translations';
import { SnesHeader } from './components/SnesHeader';
import { TejoCanvas } from './components/TejoCanvas';
import { ThrowControls } from './components/ThrowControls';
import { ScoreBoard } from './components/ScoreBoard';
import { LeatherBoardModal } from './components/LeatherBoardModal';
import { RulesModal } from './components/RulesModal';
import { MatchSetupModal } from './components/MatchSetupModal';
import { VictoryModal } from './components/VictoryModal';
import { TitleScreen } from './components/TitleScreen';
import { ColombianScenographyBar } from './components/ColombianScenographyBar';

const INITIAL_PLAYERS: Player[] = [
  {
    id: 'p1',
    name: 'El Tirador',
    avatar: '🤠',
    color: '#3b82f6',
    isCpu: false,
    score: 0,
    mechasHit: 0,
    bocinesHit: 0,
    mononasHit: 0,
    manosWon: 0,
    totalThrows: 0,
  },
  {
    id: 'cpu',
    name: 'Pacho el Boyaco',
    avatar: '🤖',
    color: '#ef4444',
    isCpu: true,
    cpuDifficulty: 'AMATEUR',
    score: 0,
    mechasHit: 0,
    bocinesHit: 0,
    mononasHit: 0,
    manosWon: 0,
    totalThrows: 0,
  },
];

export default function App() {
  // Multilingual Language Selection (Spanish, English, German, French)
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('tejo_snes_language') as Language;
      if (saved && ['en', 'es', 'de', 'fr'].includes(saved)) return saved;
    } catch {}
    return 'es';
  });

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    try {
      localStorage.setItem('tejo_snes_language', newLang);
    } catch {}
  };

  const t = translations[language];

  // Navigation & Screens
  const [showTitleScreen, setShowTitleScreen] = useState<boolean>(true);
  const [isLeatherBoardOpen, setIsLeatherBoardOpen] = useState<boolean>(false);
  const [isRulesOpen, setIsRulesOpen] = useState<boolean>(false);
  const [isSetupOpen, setIsSetupOpen] = useState<boolean>(false);
  const [isVictoryOpen, setIsVictoryOpen] = useState<boolean>(false);

  // Audio & Retro Effects
  const [isCrtOn, setIsCrtOn] = useState<boolean>(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Match State
  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);
  const [activePlayerIndex, setActivePlayerIndex] = useState<number>(0);
  const [currentRound, setCurrentRound] = useState<number>(1);
  const [targetScore, setTargetScore] = useState<number>(21);
  const [gameMode, setGameMode] = useState<GameMode>('VS_CPU');
  const [material, setMaterial] = useState<TargetMaterial>('GREDA_TRADICIONAL');

  // Round rest items
  const [roundRestTejos, setRoundRestTejos] = useState<RestTejo[]>([]);
  const [mechas, setMechas] = useState<MechaState[]>(createFreshMechas);

  // Throw animation triggers
  const [isThrowing, setIsThrowing] = useState<boolean>(false);
  const [throwTriggerParams, setThrowTriggerParams] = useState<ThrowParams | null>(null);
  const [scoreBanner, setScoreBanner] = useState<{
    text: string;
    scoreType: ScoreType;
    points: number;
  } | null>(null);
  const [roundWinnerSummary, setRoundWinnerSummary] = useState<string | null>(null);

  // Live aim parameters for trajectory arrow, reticle, and manual triangle
  const [currentAimParams, setCurrentAimParams] = useState<ThrowParams>({
    stanceX: 0,
    aimX: 0,
    elevation: 45,
    power: 82,
    spin: 0,
  });
  const [showAimGuide, setShowAimGuide] = useState<boolean>(true);

  // Pending score for leather board
  const [pendingScore, setPendingScore] = useState<{
    score: number;
    mechas: number;
    mononas: number;
    bocines: number;
    accuracy: number;
    playerName: string;
  } | null>(null);

  const activePlayer = players[activePlayerIndex] || players[0];

  // Sound toggles
  const handleToggleMusic = () => {
    const next = soundEngine.toggleMusic();
    setIsMusicPlaying(next);
  };

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundEngine.setMute(next);
  };

  // Launch throw
  const handleLaunch = useCallback(
    (params: ThrowParams) => {
      if (isThrowing) return;
      setIsThrowing(true);
      setThrowTriggerParams(params);
      setScoreBanner(null);
    },
    [isThrowing]
  );

  // Resolve single throw completion
  const handleThrowComplete = useCallback(
    (result: {
      scoreType: ScoreType;
      points: number;
      distanceMm: number;
      hitMecha: boolean;
      hitMechaId: number | null;
      isEmbocinada: boolean;
      restX: number;
      restY: number;
    }) => {
      const curPlayer = players[activePlayerIndex];
      let bannerText = '';

      if (result.scoreType === 'MONONA') {
        bannerText = t.bannerMonona;
      } else if (result.scoreType === 'EMBOCINADA') {
        bannerText = t.bannerBocin;
      } else if (result.scoreType === 'MECHA') {
        bannerText = t.bannerMecha;
      } else {
        bannerText = `${t.bannerClay} (${result.distanceMm}mm ${t.toBocin})`;
      }

      // Explode the specific mecha immutably if hit
      if (result.hitMechaId !== null && result.hitMechaId !== undefined) {
        setMechas((prev) =>
          prev.map((m) => (m.id === result.hitMechaId ? { ...m, isExploded: true } : m))
        );
      }

      setScoreBanner({
        text: bannerText,
        scoreType: result.scoreType,
        points: result.points,
      });

      // Update current player stats
      setPlayers((prev) =>
        prev.map((p, idx) => {
          if (idx !== activePlayerIndex) return p;
          return {
            ...p,
            score: p.score + result.points,
            mechasHit: p.mechasHit + (result.hitMecha ? 1 : 0),
            bocinesHit: p.bocinesHit + (result.isEmbocinada ? 1 : 0),
            mononasHit: p.mononasHit + (result.scoreType === 'MONONA' ? 1 : 0),
            totalThrows: p.totalThrows + 1,
          };
        })
      );

      // Record resting tejo on clay
      const newRest: RestTejo = {
        playerId: curPlayer.id,
        playerColor: curPlayer.color,
        playerName: curPlayer.name,
        x: result.restX,
        y: result.restY,
        distanceToBocin: result.distanceMm,
        isInsideBocin: result.isEmbocinada,
        hitMechaIndex: result.hitMechaId,
        scoreType: result.scoreType,
        pointsEarned: result.points,
        throwOrder: roundRestTejos.length + 1,
      };

      const updatedRests = [...roundRestTejos, newRest];
      setRoundRestTejos(updatedRests);

      setIsThrowing(false);
      setThrowTriggerParams(null);

      // Check if match won immediately by points
      if (curPlayer.score + result.points >= targetScore) {
        setTimeout(() => {
          soundEngine.playMononaFanfare();
          soundEngine.playCheer();
          setPendingScore({
            score: curPlayer.score + result.points,
            mechas: curPlayer.mechasHit + (result.hitMecha ? 1 : 0),
            mononas: curPlayer.mononasHit + (result.scoreType === 'MONONA' ? 1 : 0),
            bocines: curPlayer.bocinesHit + (result.isEmbocinada ? 1 : 0),
            accuracy: Math.round(
              ((curPlayer.mechasHit + (result.hitMecha ? 1 : 0) + 1) / (curPlayer.totalThrows + 1)) * 100
            ),
            playerName: curPlayer.name,
          });
          setIsVictoryOpen(true);
        }, 800);
        return;
      }

      // Check if round is complete (all players threw once)
      const nextPlayerIdx = (activePlayerIndex + 1) % players.length;

      if (updatedRests.length >= players.length) {
        setTimeout(() => {
          evaluateRoundEnd(updatedRests);
        }, 1200);
      } else {
        setTimeout(() => {
          setActivePlayerIndex(nextPlayerIdx);
          setScoreBanner(null);
        }, 900);
      }
    },
    [players, activePlayerIndex, roundRestTejos, targetScore, t]
  );

  // Evaluate Round End & Mano calculation
  const evaluateRoundEnd = (rests: RestTejo[]) => {
    const anyExplosions = rests.some((t) => t.scoreType !== 'NADA');

    if (!anyExplosions && rests.length > 0) {
      let closestTejo = rests[0];
      for (const tejo of rests) {
        if (tejo.distanceToBocin < closestTejo.distanceToBocin) {
          closestTejo = tejo;
        }
      }

      setPlayers((prev) =>
        prev.map((p) => {
          if (p.id === closestTejo.playerId) {
            return {
              ...p,
              score: p.score + 1,
              manosWon: p.manosWon + 1,
            };
          }
          return p;
        })
      );

      soundEngine.playClayThud();
      setRoundWinnerSummary(
        `¡MANO GANADA POR ${closestTejo.playerName.toUpperCase()}! (${closestTejo.distanceToBocin}mm ${t.toBocin} · +1 ${t.pointsAdded})`
      );

      const winnerCandidate = players.find((p) => p.id === closestTejo.playerId);
      if (winnerCandidate && winnerCandidate.score + 1 >= targetScore) {
        setTimeout(() => {
          soundEngine.playMononaFanfare();
          soundEngine.playCheer();
          setPendingScore({
            score: winnerCandidate.score + 1,
            mechas: winnerCandidate.mechasHit,
            mononas: winnerCandidate.mononasHit,
            bocines: winnerCandidate.bocinesHit,
            accuracy: 85,
            playerName: winnerCandidate.name,
          });
          setIsVictoryOpen(true);
        }, 1000);
        return;
      }
    } else {
      setRoundWinnerSummary('¡Ronda finalizada con jugadas mayores de pólvora y bocín!');
    }

    setTimeout(() => {
      setRoundRestTejos([]);
      setMechas(createFreshMechas());
      setCurrentRound((prev) => prev + 1);
      setActivePlayerIndex(0);
      setScoreBanner(null);
    }, 2200);
  };

  // Start new match from setup modal
  const handleStartMatch = (config: {
    mode: GameMode;
    material: TargetMaterial;
    targetScore: number;
    players: Player[];
  }) => {
    setGameMode(config.mode);
    setMaterial(config.material);
    setTargetScore(config.targetScore);
    setPlayers(config.players);
    setActivePlayerIndex(0);
    setCurrentRound(1);
    setRoundRestTejos([]);
    setMechas(createFreshMechas());
    setScoreBanner(null);
    setRoundWinnerSummary(null);
    setIsSetupOpen(false);
    setShowTitleScreen(false);
    setIsVictoryOpen(false);
  };

  const handleToggleMaterial = () => {
    soundEngine.playMenuBeep();
    setMaterial((prev) => (prev === 'GREDA_TRADICIONAL' ? 'MODELING_CLAY' : 'GREDA_TRADICIONAL'));
  };

  // Play again (same players)
  const handlePlayAgain = () => {
    setPlayers((prev) =>
      prev.map((p) => ({
        ...p,
        score: 0,
        mechasHit: 0,
        bocinesHit: 0,
        mononasHit: 0,
        manosWon: 0,
        totalThrows: 0,
      }))
    );
    setActivePlayerIndex(0);
    setCurrentRound(1);
    setRoundRestTejos([]);
    setMechas(createFreshMechas());
    setScoreBanner(null);
    setRoundWinnerSummary(null);
    setIsVictoryOpen(false);
  };

  const winningPlayer = players.reduce((prev, cur) => (cur.score > prev.score ? cur : prev), players[0]);

  return (
    <div className="min-h-screen flex flex-col bg-stone-950 text-stone-100 font-sans selection:bg-amber-600 selection:text-white">
      {/* SNES Top Bar Navigation with Language Selector */}
      <SnesHeader
        onOpenLeatherBoard={() => setIsLeatherBoardOpen(true)}
        onOpenRules={() => setIsRulesOpen(true)}
        onNewMatch={() => setIsSetupOpen(true)}
        onReturnTitle={() => setShowTitleScreen(true)}
        isCrtOn={isCrtOn}
        onToggleCrt={() => setIsCrtOn((prev) => !prev)}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        language={language}
        onLanguageChange={handleLanguageChange}
        t={t}
      />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 py-3 sm:py-6 space-y-4 sm:space-y-6">
        {showTitleScreen ? (
          <TitleScreen
            onStartGame={() => setIsSetupOpen(true)}
            onOpenLeatherBoard={() => setIsLeatherBoardOpen(true)}
            onOpenRules={() => setIsRulesOpen(true)}
            t={t}
          />
        ) : (
          <>
            {/* Colombian Scenography Atmosphere Bar */}
            <ColombianScenographyBar t={t} material={material} />

            {/* ScoreBoard (Planilla de Tejo) */}
            <ScoreBoard
              players={players}
              activePlayerIndex={activePlayerIndex}
              currentRound={currentRound}
              targetScore={targetScore}
              roundRestTejos={roundRestTejos}
              lastRoundWinnerSummary={roundWinnerSummary}
              t={t}
            />

            {/* 2.5D Mode-7 Tejo Canvas */}
            <div className={isCrtOn ? 'relative' : ''}>
              <TejoCanvas
                activePlayer={activePlayer}
                players={players}
                allRestTejos={roundRestTejos}
                mechas={mechas}
                isThrowing={isThrowing}
                material={material}
                onToggleMaterial={handleToggleMaterial}
                onThrowComplete={handleThrowComplete}
                throwTriggerParams={throwTriggerParams}
                roundScoreEvent={scoreBanner}
                currentAimParams={currentAimParams}
                showAimGuide={showAimGuide}
                onStanceChange={(newStance) =>
                  setCurrentAimParams((prev) => ({ ...prev, stanceX: newStance }))
                }
                onResetMechas={() => {
                  soundEngine.playClayThud();
                  setMechas(createFreshMechas());
                }}
              />
            </div>

            {/* Arcade Throw Controls */}
            <ThrowControls
              activePlayer={activePlayer}
              isThrowing={isThrowing}
              onLaunch={handleLaunch}
              disabled={isVictoryOpen}
              onAimParamsChange={setCurrentAimParams}
              showAimGuide={showAimGuide}
              onToggleAimGuide={() => setShowAimGuide((prev) => !prev)}
              stanceX={currentAimParams.stanceX}
              onStanceChange={(newStance) =>
                setCurrentAimParams((prev) => ({ ...prev, stanceX: newStance }))
              }
              t={t}
            />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-800/80 bg-stone-950 py-4 px-6 text-center text-xs text-stone-400">
        <div className="flex flex-col sm:flex-row items-center justify-between max-w-6xl mx-auto gap-2">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-pixel text-[10px]">SUPER TEJO 1993</span>
            <span>·</span>
            <span>Homenaje a la tradición deportiva y cafetera de Boyacá, Colombia</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-retro text-stone-400">
            <button
              onClick={() => setIsLeatherBoardOpen(true)}
              className="hover:text-amber-300 underline cursor-pointer"
            >
              {t.leatherBoard}
            </button>
            <button
              onClick={() => setIsRulesOpen(true)}
              className="hover:text-amber-300 underline cursor-pointer"
            >
              {t.rules}
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <LeatherBoardModal
        isOpen={isLeatherBoardOpen}
        onClose={() => setIsLeatherBoardOpen(false)}
        pendingScore={pendingScore}
      />

      <RulesModal
        isOpen={isRulesOpen}
        onClose={() => setIsRulesOpen(false)}
        t={t}
      />

      <MatchSetupModal
        isOpen={isSetupOpen}
        onClose={() => setIsSetupOpen(false)}
        currentMaterial={material}
        onStartMatch={handleStartMatch}
      />

      <VictoryModal
        isOpen={isVictoryOpen}
        winner={winningPlayer}
        players={players}
        targetScore={targetScore}
        material={material}
        onPlayAgain={handlePlayAgain}
        onOpenLeatherBoard={() => {
          setIsVictoryOpen(false);
          setIsLeatherBoardOpen(true);
        }}
        t={t}
      />
    </div>
  );
}
