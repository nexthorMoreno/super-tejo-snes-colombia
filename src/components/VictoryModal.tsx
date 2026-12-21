import React, { useMemo, useState, useEffect } from 'react';
import { Player, TargetMaterial } from '../types';
import { soundEngine } from '../audio/chiptuneSound';
import { Translations } from '../i18n/translations';

interface VictoryModalProps {
  isOpen: boolean;
  winner: Player;
  players: Player[];
  targetScore: number;
  material?: TargetMaterial;
  onPlayAgain: () => void;
  onOpenLeatherBoard: () => void;
  t: Translations;
}

const CONFETTI_COLORS = ['#FCD116', '#003893', '#CE1126', '#f59e0b', '#10b981', '#ffffff'];

export const VictoryModal: React.FC<VictoryModalProps> = ({
  isOpen,
  winner,
  players,
  targetScore,
  material = 'GREDA_TRADICIONAL',
  onPlayAgain,
  onOpenLeatherBoard,
  t,
}) => {
  // Persistent win counter for player
  const [winsCount, setWinsCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('tejo_snes_user_wins');
      return saved ? parseInt(saved, 10) : 1;
    } catch {
      return 1;
    }
  });

  // Automatically increment wins count on opening if player is not CPU
  useEffect(() => {
    if (isOpen && !winner.isCpu) {
      try {
        const saved = localStorage.getItem('tejo_snes_user_wins');
        const next = saved ? parseInt(saved, 10) + 1 : 1;
        setWinsCount(next);
        localStorage.setItem('tejo_snes_user_wins', String(next));
      } catch {}
    }
  }, [isOpen, winner.isCpu]);

  // Generate 45 randomized confetti ribbons
  const confettiPieces = useMemo(() => {
    return Array.from({ length: 45 }).map((_, i) => {
      const left = (i * 2.2 + Math.random() * 2) % 100;
      const delay = (Math.random() * 2.5).toFixed(2);
      const duration = (2.2 + Math.random() * 2.5).toFixed(2);
      const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      const width = 8 + (i % 3) * 4;
      const height = 12 + (i % 4) * 4;
      return { id: i, left, delay, duration, color, width, height };
    });
  }, []);

  // Quick testing helper to preview Petaco de Oro (10 wins)
  const handleSetWins = (targetWins: number) => {
    soundEngine.playMononaFanfare();
    setWinsCount(targetWins);
    try {
      localStorage.setItem('tejo_snes_user_wins', String(targetWins));
    } catch {}
  };

  if (!isOpen) return null;

  const hasPetacoDeOro = winsCount >= 10;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto">
      {/* CSS-Based Falling Confetti Celebration Overlay */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
        {confettiPieces.map((piece) => (
          <div
            key={piece.id}
            className="absolute -top-10 animate-confetti"
            style={{
              left: `${piece.left}%`,
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`,
              backgroundColor: piece.color,
              width: `${piece.width}px`,
              height: `${piece.height}px`,
              borderRadius: piece.id % 2 === 0 ? '2px' : '50%',
              boxShadow: `0 0 6px ${piece.color}88`,
            }}
          />
        ))}
      </div>

      {/* Main Victory Dialog */}
      <div className="relative w-full max-w-xl bg-stone-900 border-4 border-amber-500 rounded-3xl shadow-2xl p-5 sm:p-7 space-y-4 text-center my-auto z-20 overflow-hidden">
        {/* Glow ambient background behind banner */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"></div>

        {/* 'CAMPEÓN' Animated Banner Header */}
        <div className="animate-campeon space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/40 text-amber-300 text-xs font-retro tracking-widest uppercase">
            <span>🇨🇴</span>
            <span>★ GRAN TORNEO DE TURMEQUÉ ★</span>
            <span>🇨🇴</span>
          </div>

          <div className="relative py-1">
            <h1 className="text-3xl sm:text-5xl font-pixel gold-shimmer font-black tracking-tight drop-shadow-[0_4px_12px_rgba(245,158,11,0.5)]">
              {t.victoryTitle}
            </h1>
            <div className="text-xs sm:text-sm font-retro text-amber-200 uppercase tracking-widest mt-0.5">
              {t.victorySubtitle}
            </div>
          </div>
        </div>

        {/* WINNER REWARDS SECTION: CERVEZA ÁGUILA O CLUB COLOMBIA & PETACO DE ORO (10 WINS) */}
        {(() => {
          const isModelingClay = material === 'MODELING_CLAY';
          const rewardTitleText = isModelingClay
            ? (hasPetacoDeOro ? t.petacoClubColombiaUnlockedTitle : t.clubColombiaBeerReward)
            : (hasPetacoDeOro ? t.petacoUnlockedTitle : t.aguilaBeerReward);

          const rewardDescText = isModelingClay
            ? (hasPetacoDeOro ? t.petacoClubColombiaUnlockedDesc : t.clubColombiaBeerDesc)
            : (hasPetacoDeOro ? t.petacoUnlockedDesc : t.aguilaBeerDesc);

          const rewardImageSrc = isModelingClay
            ? '/src/assets/images/club_colombia_petaco_1793815153666.jpg'
            : '/src/assets/images/aguila_petaco_oro_1793812229030.jpg';

          const imageBadgeText = isModelingClay
            ? (hasPetacoDeOro ? '🏆 PETACO CLUB COLOMBIA' : '🍺 CLUB COLOMBIA FRÍA')
            : (hasPetacoDeOro ? '🏆 PETACO DE ORO' : '🍺 POLA ÁGUILA');

          return (
            <div className={`p-4 rounded-2xl border-2 text-left space-y-3 relative overflow-hidden shadow-xl ${
              isModelingClay
                ? 'bg-gradient-to-b from-orange-950/70 to-stone-950 border-orange-500/70'
                : 'bg-gradient-to-b from-amber-950/60 to-stone-950 border-amber-500/60'
            }`}>
              <div className="flex items-center justify-between border-b border-amber-600/40 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{hasPetacoDeOro ? '🏆' : '🍺'}</span>
                  <div>
                    <span className="text-[10px] font-retro text-amber-400 uppercase tracking-wider block">
                      {t.rewardTitle} · {isModelingClay ? 'CANCHA DE PLASTILINA' : 'CANCHA DE GREDA'}
                    </span>
                    <span className="font-pixel text-xs sm:text-sm text-amber-200 font-bold">
                      {rewardTitleText}
                    </span>
                  </div>
                </div>

                {/* Wins count badge */}
                <div className="text-right">
                  <span className="text-[9px] font-retro text-stone-400 block uppercase">
                    {t.totalWinsBadge}
                  </span>
                  <span className="font-pixel text-xs text-amber-400">
                    {winsCount} {winsCount === 1 ? 'Victoria' : 'Victorias'}
                  </span>
                </div>
              </div>

              {/* Reward Graphic Showcase */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-stone-900/90 p-3 rounded-xl border border-stone-800">
                {/* Visual item image/art */}
                <div className="sm:col-span-5 flex justify-center">
                  <div className={`relative w-36 h-36 rounded-xl overflow-hidden border-2 shadow-lg group ${
                    isModelingClay ? 'border-orange-500/90' : 'border-amber-500/80'
                  }`}>
                    <img
                      src={rewardImageSrc}
                      alt={imageBadgeText}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end justify-center p-1.5">
                      <span className="font-pixel text-[9px] text-amber-300 text-center tracking-wider drop-shadow-md">
                        {imageBadgeText}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Reward description & Petaco progress */}
                <div className="sm:col-span-7 space-y-2">
                  <p className="text-xs text-stone-300 font-sans leading-relaxed">
                    {rewardDescText}
                  </p>

              {/* Petaco de Oro (10 wins) Progress Bar */}
              <div className="space-y-1 bg-stone-950 p-2 rounded-lg border border-stone-800">
                <div className="flex justify-between text-[10px] font-retro text-amber-300">
                  <span>{t.petacoProgress}</span>
                  <span className="font-mono font-bold text-amber-400">
                    {Math.min(10, winsCount)} / 10
                  </span>
                </div>

                <div className="w-full h-2.5 bg-stone-800 rounded-full overflow-hidden border border-stone-700">
                  <div
                    className={`h-full transition-all duration-500 ${
                      hasPetacoDeOro
                        ? 'bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 animate-pulse'
                        : 'bg-gradient-to-r from-amber-600 to-yellow-400'
                    }`}
                    style={{ width: `${Math.min(100, (winsCount / 10) * 100)}%` }}
                  />
                </div>

                {hasPetacoDeOro ? (
                  <div className="text-[10px] text-amber-300 font-pixel text-center pt-0.5 animate-bounce">
                    ✨ ¡TROFEO SUPREMO DESBLOQUEADO! ✨
                  </div>
                ) : (
                  <div className="text-[10px] text-stone-400 font-retro flex justify-between">
                    <span>Faltan {Math.max(0, 10 - winsCount)} victorias</span>
                    <button
                      type="button"
                      onClick={() => handleSetWins(10)}
                      className="text-amber-400 hover:text-amber-300 underline cursor-pointer"
                      title="Probar animación del Petaco de Oro"
                    >
                      (Simular 10 Wins 🏆)
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    })()}

        {/* Winner Highlight Card */}
        <div className="bg-stone-950/90 p-4 rounded-2xl border-2 border-stone-800 text-left space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-800 pb-2">
            <div className="flex items-center gap-3">
              <div
                className="w-4 h-4 rounded-full border border-white/60 shadow-md"
                style={{ backgroundColor: winner.color }}
              />
              <span className="font-pixel text-sm sm:text-base text-amber-100 font-bold">
                {winner.name.toUpperCase()}
              </span>
            </div>
            <span className="font-pixel text-emerald-400 text-base sm:text-lg">
              {winner.score} {t.totalPoints}
            </span>
          </div>

          <p className="text-xs text-stone-300 font-sans">
            {t.reachedPoints} <strong className="text-emerald-400">{targetScore} puntos</strong>.
          </p>

          {/* Stats Breakdown Grid */}
          <div className="grid grid-cols-3 gap-2.5 text-center text-xs font-pixel pt-1">
            <div className="bg-stone-900 p-2 rounded-xl border border-stone-800">
              <div className="text-base text-red-400 font-bold">{winner.mechasHit}</div>
              <div className="text-[9px] text-stone-400 mt-0.5">{t.mechas} (3p)</div>
            </div>
            <div className="bg-stone-900 p-2 rounded-xl border border-stone-800">
              <div className="text-base text-blue-400 font-bold">{winner.bocinesHit}</div>
              <div className="text-[9px] text-stone-400 mt-0.5">{t.bocines} (6p)</div>
            </div>
            <div className="bg-stone-900 p-2 rounded-xl border border-stone-800">
              <div className="text-base text-amber-300 font-bold">{winner.mononasHit}</div>
              <div className="text-[9px] text-stone-400 mt-0.5">{t.mononas} (9p)</div>
            </div>
          </div>

          {/* All Players Standing */}
          <div className="space-y-1.5 pt-2 border-t border-stone-800/80">
            <div className="text-[10px] font-retro text-stone-400 uppercase tracking-wider">
              {t.matchSummary}:
            </div>
            {players.map((p, idx) => (
              <div
                key={p.id}
                className="flex items-center justify-between text-xs py-1.5 px-3 rounded-lg bg-stone-900/60"
              >
                <div className="flex items-center gap-2">
                  <span className="font-pixel text-[10px] text-amber-400">
                    {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'} #{idx + 1}
                  </span>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: p.color }}
                  />
                  <span className="font-medium text-stone-200">{p.name}</span>
                </div>
                <span className="font-pixel text-emerald-400 text-xs">{p.score} PTS</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-1">
          <button
            onClick={() => {
              soundEngine.playMononaFanfare();
              onOpenLeatherBoard();
            }}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-stone-950 font-pixel text-xs sm:text-sm transition-all shadow-xl cursor-pointer flex items-center justify-center gap-2 font-bold tracking-wider ring-2 ring-amber-400/40"
          >
            <span>📜</span>
            <span>{t.saveToLeather}</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playMenuBeep();
              onPlayAgain();
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 font-pixel text-xs transition-colors cursor-pointer"
          >
            {t.playAgain}
          </button>
        </div>
      </div>
    </div>
  );
};
