import React from 'react';
import { Player, RestTejo } from '../types';
import { Translations } from '../i18n/translations';

interface ScoreBoardProps {
  players: Player[];
  activePlayerIndex: number;
  currentRound: number;
  targetScore: number;
  roundRestTejos: RestTejo[];
  lastRoundWinnerSummary?: string | null;
  t: Translations;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  players,
  activePlayerIndex,
  currentRound,
  targetScore,
  roundRestTejos,
  lastRoundWinnerSummary,
  t,
}) => {
  return (
    <div className="bg-stone-900 border-2 border-stone-800 rounded-xl p-4 shadow-xl">
      {/* Header with Round and Target Goal */}
      <div className="flex flex-wrap items-center justify-between pb-3 mb-3 border-b border-stone-800 gap-2">
        <div className="flex items-center gap-2">
          <span className="text-amber-400 font-pixel text-xs">
            {t.round} {currentRound}
          </span>
          <span className="text-stone-600">·</span>
          <span className="text-stone-400 font-retro text-xs">
            {t.targetGoal}: {targetScore} {t.totalPoints}
          </span>
        </div>

        {/* Legend of Official Points */}
        <div className="hidden sm:flex items-center gap-3 text-[11px] font-retro text-stone-300">
          <span className="text-emerald-400">{t.mano}</span>
          <span className="text-red-400">{t.mecha}</span>
          <span className="text-blue-400">{t.bocin}</span>
          <span className="text-amber-300 font-bold">{t.monona}</span>
        </div>
      </div>

      {/* Players Cards Grid */}
      <div
        className={`grid gap-3 ${
          players.length === 1
            ? 'grid-cols-1'
            : players.length === 2
            ? 'grid-cols-2'
            : players.length === 3
            ? 'grid-cols-3'
            : 'grid-cols-2 sm:grid-cols-4'
        }`}
      >
        {players.map((player, idx) => {
          const isActive = idx === activePlayerIndex;
          const playerTejo = roundRestTejos.find((t) => t.playerId === player.id);
          const progressPercent = Math.min(100, (player.score / targetScore) * 100);

          return (
            <div
              key={player.id}
              className={`rounded-lg p-3 transition-all relative overflow-hidden ${
                isActive
                  ? 'bg-stone-800/90 border-2 border-amber-500 ring-2 ring-amber-500/30'
                  : 'bg-stone-950/60 border border-stone-800'
              }`}
            >
              {/* Active Glow Bar */}
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-amber-400"></div>
              )}

              {/* Player Top row */}
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: player.color }}
                  />
                  <span className="font-pixel text-[11px] text-stone-200 truncate">
                    {player.name}
                  </span>
                </div>
                {player.isCpu && (
                  <span className="text-[10px] font-retro text-stone-400 bg-stone-900 px-1 rounded">
                    CPU
                  </span>
                )}
              </div>

              {/* Score Display */}
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-2xl font-pixel text-emerald-400 tabular-nums">
                  {player.score}
                </span>
                <span className="text-[10px] font-retro text-stone-400">
                  / {targetScore} pts
                </span>
              </div>

              {/* Score Progress Bar */}
              <div className="w-full bg-stone-800 rounded-full h-1.5 mb-2.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Stats Counters */}
              <div className="grid grid-cols-3 text-center text-[10px] font-retro bg-stone-900/80 rounded py-1 border border-stone-800/80">
                <div>
                  <div className="text-red-400 font-bold">{player.mechasHit}</div>
                  <div className="text-stone-500">{t.mechas}</div>
                </div>
                <div>
                  <div className="text-blue-400 font-bold">{player.bocinesHit}</div>
                  <div className="text-stone-500">{t.bocines}</div>
                </div>
                <div>
                  <div className="text-amber-300 font-bold">{player.mononasHit}</div>
                  <div className="text-stone-500">{t.mononas}</div>
                </div>
              </div>

              {/* Current Round Rest Status */}
              <div className="mt-2 text-[10px] font-retro flex justify-between items-center text-stone-400">
                <span>{t.roundThrow}</span>
                {playerTejo ? (
                  <span className="text-amber-300 font-mono">
                    {playerTejo.scoreType !== 'NADA'
                      ? `${playerTejo.scoreType} (+${playerTejo.pointsEarned}p)`
                      : `${playerTejo.distanceToBocin}mm ${t.toBocin}`}
                  </span>
                ) : (
                  <span className="text-stone-500">{t.pending}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Round Resolution Announcement */}
      {lastRoundWinnerSummary && (
        <div className="mt-3 pt-2.5 border-t border-stone-800/80 flex items-center justify-between text-xs text-amber-200 font-pixel">
          <div className="flex items-center gap-2">
            <span>📢</span>
            <span className="tracking-wide text-[11px]">{lastRoundWinnerSummary}</span>
          </div>
        </div>
      )}
    </div>
  );
};
