import React, { useState } from 'react';
import { GameMode, CpuDifficulty, Player, TargetMaterial } from '../types';
import { soundEngine } from '../audio/chiptuneSound';

interface MatchSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentMaterial?: TargetMaterial;
  onStartMatch: (config: {
    mode: GameMode;
    material: TargetMaterial;
    targetScore: number;
    players: Player[];
  }) => void;
}

const PLAYER_COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b'];

export const MatchSetupModal: React.FC<MatchSetupModalProps> = ({
  isOpen,
  onClose,
  currentMaterial = 'GREDA_TRADICIONAL',
  onStartMatch,
}) => {
  const [mode, setMode] = useState<GameMode>('VS_CPU');
  const [material, setMaterial] = useState<TargetMaterial>(currentMaterial);
  const [cpuDifficulty, setCpuDifficulty] = useState<CpuDifficulty>('AMATEUR');
  const [targetScore, setTargetScore] = useState<number>(21);
  const [playerCount, setPlayerCount] = useState<number>(2);

  const [p1Name, setP1Name] = useState('Jugador 1');
  const [p2Name, setP2Name] = useState('Pacho el Boyaco');
  const [p3Name, setP3Name] = useState('Don Pedro');
  const [p4Name, setP4Name] = useState('Doña Rosita');

  if (!isOpen) return null;

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playMenuBeep();

    const players: Player[] = [];

    if (mode === 'SOLO_PRACTICE') {
      players.push({
        id: 'p1',
        name: p1Name || 'Tirador Solitario',
        avatar: '🤠',
        color: PLAYER_COLORS[0],
        isCpu: false,
        score: 0,
        mechasHit: 0,
        bocinesHit: 0,
        mononasHit: 0,
        manosWon: 0,
        totalThrows: 0,
      });
    } else if (mode === 'VS_CPU') {
      players.push({
        id: 'p1',
        name: p1Name || 'Jugador 1',
        avatar: '🤠',
        color: PLAYER_COLORS[0],
        isCpu: false,
        score: 0,
        mechasHit: 0,
        bocinesHit: 0,
        mononasHit: 0,
        manosWon: 0,
        totalThrows: 0,
      });
      players.push({
        id: 'cpu',
        name:
          cpuDifficulty === 'NOVICE'
            ? 'Don Chucho (Novato)'
            : cpuDifficulty === 'AMATEUR'
            ? 'Pacho el Boyaco (Aficionado)'
            : 'El Moñonero Legendario (Maestro)',
        avatar: '🤖',
        color: PLAYER_COLORS[1],
        isCpu: true,
        cpuDifficulty,
        score: 0,
        mechasHit: 0,
        bocinesHit: 0,
        mononasHit: 0,
        manosWon: 0,
        totalThrows: 0,
      });
    } else {
      // PASS_AND_PLAY or TOURNAMENT
      const names = [p1Name, p2Name, p3Name, p4Name];
      for (let i = 0; i < playerCount; i++) {
        players.push({
          id: `p${i + 1}`,
          name: names[i] || `Jugador ${i + 1}`,
          avatar: ['🤠', '🧑‍🌾', '👩‍🌾', '🧔'][i],
          color: PLAYER_COLORS[i % PLAYER_COLORS.length],
          isCpu: false,
          score: 0,
          mechasHit: 0,
          bocinesHit: 0,
          mononasHit: 0,
          manosWon: 0,
          totalThrows: 0,
        });
      }
    }

    onStartMatch({
      mode,
      material,
      targetScore,
      players,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-stone-900 border-4 border-amber-800 rounded-2xl shadow-2xl p-5 sm:p-7 space-y-6 my-auto">
        {/* Title */}
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎯</span>
            <div>
              <div className="text-[10px] font-retro text-amber-400 uppercase tracking-widest">
                CONFIGURACIÓN DE PARTIDA
              </div>
              <h2 className="text-lg font-pixel text-amber-100">NUEVA PARTIDA DE TEJO</h2>
            </div>
          </div>

          <button
            onClick={() => {
              soundEngine.playMenuBeep();
              onClose();
            }}
            className="bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 rounded-lg px-2.5 py-1 text-xs font-pixel cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleStart} className="space-y-5">
          {/* Game Mode Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-retro text-stone-300 uppercase">
              MODALIDAD DE JUEGO:
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs font-pixel">
              <button
                type="button"
                onClick={() => setMode('VS_CPU')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  mode === 'VS_CPU'
                    ? 'bg-amber-700/80 border-amber-400 text-white shadow-md'
                    : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                }`}
              >
                <div className="text-xs">🤖 1P VS CPU</div>
                <div className="font-sans text-[11px] text-stone-300 mt-1">
                  Enfréntate a la inteligencia artificial boyacense.
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMode('PASS_AND_PLAY')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  mode === 'PASS_AND_PLAY'
                    ? 'bg-amber-700/80 border-amber-400 text-white shadow-md'
                    : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                }`}
              >
                <div className="text-xs">👥 MULTIJUGADOR</div>
                <div className="font-sans text-[11px] text-stone-300 mt-1">
                  De 2 a 4 jugadores en el mismo dispositivo.
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMode('SOLO_PRACTICE')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  mode === 'SOLO_PRACTICE'
                    ? 'bg-amber-700/80 border-amber-400 text-white shadow-md'
                    : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                }`}
              >
                <div className="text-xs">🎯 PRÁCTICA LIBRE</div>
                <div className="font-sans text-[11px] text-stone-300 mt-1">
                  Tiro al blanco solitario para pulir mechas.
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMode('TOURNAMENT')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  mode === 'TOURNAMENT'
                    ? 'bg-amber-700/80 border-amber-400 text-white shadow-md'
                    : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                }`}
              >
                <div className="text-xs">🏆 GRAN TORNEO</div>
                <div className="font-sans text-[11px] text-stone-300 mt-1">
                  Torneo veredal a 4 rondas con récord en cuero.
                </div>
              </button>
            </div>
          </div>

          {/* Material Selection: Greda Tradicional vs. Plastilina de Modelar */}
          <div className="space-y-2 bg-stone-950 p-3.5 rounded-xl border border-stone-800">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-retro text-stone-300 uppercase">
                MATERIAL DE LA PISTA (CANCHA):
              </label>
              <span className="text-[10px] font-pixel text-amber-400">
                {material === 'MODELING_CLAY' ? 'MODERNA · CLUB COLOMBIA' : 'CAMPESINA · ÁGUILA'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-pixel">
              {/* Greda Tradicional */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClayThud();
                  setMaterial('GREDA_TRADICIONAL');
                }}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  material === 'GREDA_TRADICIONAL'
                    ? 'bg-amber-950/70 border-amber-500 text-white shadow-md ring-2 ring-amber-500/40'
                    : 'bg-stone-900 border-stone-800 text-stone-400 hover:border-stone-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="text-xs text-amber-200">🟤 GREDA TRADICIONAL</div>
                  <span className="text-xs">🍺</span>
                </div>
                <div className="font-sans text-[11px] text-stone-300 mt-1 leading-tight">
                  Barro natural húmedo de Boyacá. Blando, resbalón y salpicaduras.
                </div>
                <div className="mt-2 text-[10px] font-retro text-yellow-300 flex items-center gap-1">
                  <span>Recompensa:</span>
                  <span className="font-pixel text-[9px]">Cerveza Águila & Petaco</span>
                </div>
              </button>

              {/* Plastilina de Modelar */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playMenuBeep();
                  setMaterial('MODELING_CLAY');
                }}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  material === 'MODELING_CLAY'
                    ? 'bg-orange-950/70 border-orange-500 text-white shadow-md ring-2 ring-orange-500/40'
                    : 'bg-stone-900 border-stone-800 text-stone-400 hover:border-stone-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="text-xs text-orange-200">🟠 PLASTILINA DE MODELAR</div>
                  <span className="text-xs">🍺✨</span>
                </div>
                <div className="font-sans text-[11px] text-stone-300 mt-1 leading-tight">
                  Arcilla sintética de modelado. Agarre firme, huella limpia y cero desliz.
                </div>
                <div className="mt-2 text-[10px] font-retro text-amber-300 flex items-center gap-1">
                  <span>Recompensa:</span>
                  <span className="font-pixel text-[9px]">Club Colombia & Petaco</span>
                </div>
              </button>
            </div>
          </div>

          {/* CPU Difficulty if VS_CPU */}
          {mode === 'VS_CPU' && (
            <div className="space-y-2 bg-stone-950 p-3.5 rounded-xl border border-stone-800">
              <label className="block text-xs font-retro text-stone-300 uppercase">
                DIFICULTAD DEL RIVAL CPU:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setCpuDifficulty('NOVICE')}
                  className={`py-2 px-3 rounded-lg border text-xs font-pixel transition-colors cursor-pointer ${
                    cpuDifficulty === 'NOVICE'
                      ? 'bg-emerald-700 border-emerald-400 text-white'
                      : 'bg-stone-900 border-stone-800 text-stone-400'
                  }`}
                >
                  Novato
                </button>
                <button
                  type="button"
                  onClick={() => setCpuDifficulty('AMATEUR')}
                  className={`py-2 px-3 rounded-lg border text-xs font-pixel transition-colors cursor-pointer ${
                    cpuDifficulty === 'AMATEUR'
                      ? 'bg-amber-700 border-amber-400 text-white'
                      : 'bg-stone-900 border-stone-800 text-stone-400'
                  }`}
                >
                  Aficionado
                </button>
                <button
                  type="button"
                  onClick={() => setCpuDifficulty('MASTER')}
                  className={`py-2 px-3 rounded-lg border text-xs font-pixel transition-colors cursor-pointer ${
                    cpuDifficulty === 'MASTER'
                      ? 'bg-red-700 border-red-400 text-white'
                      : 'bg-stone-900 border-stone-800 text-stone-400'
                  }`}
                >
                  Maestro
                </button>
              </div>
            </div>
          )}

          {/* Number of players if Multiplayer */}
          {(mode === 'PASS_AND_PLAY' || mode === 'TOURNAMENT') && (
            <div className="space-y-2 bg-stone-950 p-3.5 rounded-xl border border-stone-800">
              <label className="block text-xs font-retro text-stone-300 uppercase">
                CANTIDAD DE JUGADORES:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPlayerCount(num)}
                    className={`py-2 px-3 rounded-lg border text-xs font-pixel transition-colors cursor-pointer ${
                      playerCount === num
                        ? 'bg-amber-700 border-amber-400 text-white'
                        : 'bg-stone-900 border-stone-800 text-stone-400'
                    }`}
                  >
                    {num} Jugadores
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Target Score */}
          <div className="space-y-2 bg-stone-950 p-3.5 rounded-xl border border-stone-800">
            <label className="block text-xs font-retro text-stone-300 uppercase">
              META DE PUNTOS PARA GANAR:
            </label>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[15, 21, 27].map((pts) => (
                <button
                  key={pts}
                  type="button"
                  onClick={() => setTargetScore(pts)}
                  className={`py-2.5 px-3 rounded-lg border text-xs font-pixel transition-colors cursor-pointer ${
                    targetScore === pts
                      ? 'bg-emerald-700 border-emerald-400 text-white'
                      : 'bg-stone-900 border-stone-800 text-stone-400'
                  }`}
                >
                  <div>{pts} PUNTOS</div>
                  <div className="text-[10px] font-retro mt-0.5 text-stone-300">
                    {pts === 15 ? 'Rápida' : pts === 21 ? 'Clásica' : 'Federación'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Player Names Input */}
          <div className="space-y-2">
            <label className="block text-xs font-retro text-stone-300 uppercase">
              NOMBRE DEL JUGADOR 1:
            </label>
            <input
              type="text"
              value={p1Name}
              onChange={(e) => setP1Name(e.target.value)}
              placeholder="Tu apodo o nombre"
              className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-xs text-stone-100 font-pixel focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-pixel text-xs rounded-xl shadow-lg transition-all cursor-pointer font-bold tracking-wider"
          >
            🔥 ¡INICIAR PARTIDA EN LA CANCHA!
          </button>
        </form>
      </div>
    </div>
  );
};
