import React, { useState, useEffect } from 'react';
import { LeaderboardEntry } from '../types';
import { soundEngine } from '../audio/chiptuneSound';

interface LeatherBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegisterScore?: (name: string, department: string) => void;
  pendingScore?: {
    score: number;
    mechas: number;
    mononas: number;
    bocines: number;
    accuracy: number;
    playerName: string;
  } | null;
}

const DEFAULT_CHAMPIONS: LeaderboardEntry[] = [
  {
    id: '1',
    playerName: 'Don Efraín "El Muisca"',
    department: 'Boyacá (Turmequé)',
    title: 'Gran Maestro del Bocín',
    score: 184,
    mechas: 38,
    mononas: 12,
    bocines: 19,
    accuracy: 94,
    date: '2026-10-12',
    gameMode: 'CAMPEONATO',
  },
  {
    id: '2',
    playerName: 'Rosita "La Moñonera"',
    department: 'Cundinamarca (Ubaté)',
    title: 'Reina de la Pólvora',
    score: 162,
    mechas: 31,
    mononas: 10,
    bocines: 16,
    accuracy: 89,
    date: '2026-10-18',
    gameMode: 'CAMPEONATO',
  },
  {
    id: '3',
    playerName: 'Pacho "Chispas" Gómez',
    department: 'Tolima (Espinal)',
    title: 'El Terror de la Greda',
    score: 147,
    mechas: 29,
    mononas: 7,
    bocines: 15,
    accuracy: 86,
    date: '2026-10-25',
    gameMode: 'VS CPU',
  },
  {
    id: '4',
    playerName: 'Jairo "Cafetero" Vélez',
    department: 'Quindío (Salento)',
    title: 'Tiro de Juan Valdez',
    score: 135,
    mechas: 26,
    mononas: 6,
    bocines: 12,
    accuracy: 82,
    date: '2026-11-01',
    gameMode: 'PRÁCTICA',
  },
  {
    id: '5',
    playerName: 'Doña Amparo Santander',
    department: 'Santander (San Gil)',
    title: 'Mano Certera',
    score: 118,
    mechas: 22,
    mononas: 4,
    bocines: 11,
    accuracy: 78,
    date: '2026-11-03',
    gameMode: 'VS CPU',
  },
];

export const LeatherBoardModal: React.FC<LeatherBoardModalProps> = ({
  isOpen,
  onClose,
  pendingScore,
}) => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>(() => {
    try {
      const saved = localStorage.getItem('tejo_snes_leather_board');
      if (saved) return JSON.parse(saved);
    } catch {}
    return DEFAULT_CHAMPIONS;
  });

  const [activeTab, setActiveTab] = useState<'ALL' | 'CHAMPIONSHIP' | 'PRACTICE'>('ALL');
  const [newName, setNewName] = useState(pendingScore?.playerName || '');
  const [newDept, setNewDept] = useState('Boyacá (Tunja)');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (pendingScore?.playerName) {
      setNewName(pendingScore.playerName);
    }
  }, [pendingScore]);

  const handleSaveScore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !pendingScore) return;

    soundEngine.playMononaFanfare();

    const newEntry: LeaderboardEntry = {
      id: String(Date.now()),
      playerName: newName.trim(),
      department: newDept,
      title:
        pendingScore.mononas > 1
          ? 'Moñonero Legendario'
          : pendingScore.mechas >= 4
          ? 'Maestro Polvorero'
          : 'Gran Tejo Colombiano',
      score: pendingScore.score,
      mechas: pendingScore.mechas,
      mononas: pendingScore.mononas,
      bocines: pendingScore.bocines,
      accuracy: pendingScore.accuracy,
      date: new Date().toISOString().split('T')[0],
      gameMode: 'TORNEO',
    };

    const updated = [newEntry, ...entries].sort((a, b) => b.score - a.score);
    setEntries(updated);
    try {
      localStorage.setItem('tejo_snes_leather_board', JSON.stringify(updated));
    } catch {}
    setIsSaved(true);
  };

  const handleResetToDefaults = () => {
    soundEngine.playMenuBeep();
    setEntries(DEFAULT_CHAMPIONS);
    try {
      localStorage.setItem('tejo_snes_leather_board', JSON.stringify(DEFAULT_CHAMPIONS));
    } catch {}
  };

  if (!isOpen) return null;

  const filteredEntries = entries.filter((e) => {
    if (activeTab === 'CHAMPIONSHIP') return e.gameMode === 'CAMPEONATO' || e.gameMode === 'TORNEO';
    if (activeTab === 'PRACTICE') return e.gameMode === 'PRÁCTICA' || e.gameMode === 'VS CPU';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      {/* Leather Board Frame Container */}
      <div className="relative w-full max-w-4xl bg-stone-900 border-4 border-amber-900/80 rounded-2xl shadow-2xl overflow-hidden my-auto">
        {/* Real Handcrafted Colombian Leather Header Graphic */}
        <div className="relative h-44 sm:h-52 w-full overflow-hidden border-b-4 border-amber-800">
          <img
            src="/src/assets/images/colombian_leather_board_1793809887816.jpg"
            alt="Colombian Tooled Leather Board with Cafe and Sombrero Vueltiao"
            className="w-full h-full object-cover object-center filter brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent flex flex-col justify-end p-6">
            <div className="flex items-center gap-3">
              <span className="text-2xl sm:text-3xl">☕</span>
              <div>
                <div className="text-xs sm:text-sm font-retro text-amber-300 tracking-widest uppercase">
                  TABLA DE CUERO REPUJADO · REINO DE TURMEQUÉ
                </div>
                <h2 className="text-xl sm:text-2xl font-pixel text-amber-100 drop-shadow-md">
                  LEATHER BOARD DE CAMPEONES
                </h2>
              </div>
            </div>
            <p className="text-xs text-stone-300 font-sans mt-1">
              Registro histórico tradicional en cuero de los mejores tiradores de Tejo de Colombia.
            </p>
          </div>

          {/* Close button */}
          <button
            onClick={() => {
              soundEngine.playMenuBeep();
              onClose();
            }}
            className="absolute top-4 right-4 bg-stone-950/80 hover:bg-stone-800 text-stone-200 border border-stone-600 rounded-lg px-3 py-1.5 text-xs font-pixel transition-colors cursor-pointer"
          >
            ✕ CERRAR
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Pending Score Form (If game just ended) */}
          {pendingScore && !isSaved && (
            <form
              onSubmit={handleSaveScore}
              className="bg-amber-950/40 border-2 border-amber-600/50 rounded-xl p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="font-pixel text-xs text-amber-300 flex items-center gap-2">
                  <span>🏆 ¡NUEVO PUNTAJE REGISTRABLE EN EL LEATHER BOARD!</span>
                </div>
                <span className="font-pixel text-sm text-emerald-400">{pendingScore.score} PUNTOS</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-retro text-stone-300 mb-1">
                    APODO / NOMBRE DEL CAMPEÓN:
                  </label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ej: Camilo 'El Volcán'"
                    className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-xs text-stone-100 font-pixel focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-retro text-stone-300 mb-1">
                    DEPARTAMENTO / VEREDA:
                  </label>
                  <select
                    value={newDept}
                    onChange={(e) => setNewDept(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-xs text-stone-100 font-sans focus:border-amber-500 focus:outline-none"
                  >
                    <option value="Boyacá (Turmequé)">Boyacá (Turmequé - Cuna del Tejo)</option>
                    <option value="Boyacá (Tunja)">Boyacá (Tunja)</option>
                    <option value="Cundinamarca (Bogotá)">Cundinamarca (Bogotá)</option>
                    <option value="Antioquia (Medellín)">Antioquia (Medellín)</option>
                    <option value="Quindío (Eje Cafetero)">Quindío (Eje Cafetero)</option>
                    <option value="Tolima (Ibagué)">Tolima (Ibagué)</option>
                    <option value="Santander (Bucaramanga)">Santander (Bucaramanga)</option>
                    <option value="Valle del Cauca (Cali)">Valle del Cauca (Cali)</option>
                    <option value="Huila (Neiva)">Huila (Neiva)</option>
                    <option value="Nariño (Pasto)">Nariño (Pasto)</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 bg-amber-600 hover:bg-amber-500 text-stone-950 font-pixel text-xs rounded-lg transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>📜 GRABAR EN CUERO</span>
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-3">
            <div className="flex items-center gap-1 p-1 bg-stone-950 rounded-lg border border-stone-800">
              <button
                onClick={() => {
                  soundEngine.playMenuBeep();
                  setActiveTab('ALL');
                }}
                className={`px-3 py-1.5 text-xs font-pixel rounded-md transition-colors cursor-pointer ${
                  activeTab === 'ALL' ? 'bg-amber-700 text-amber-100 shadow-sm' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                TODOS LOS TIEMPOS
              </button>
              <button
                onClick={() => {
                  soundEngine.playMenuBeep();
                  setActiveTab('CHAMPIONSHIP');
                }}
                className={`px-3 py-1.5 text-xs font-pixel rounded-md transition-colors cursor-pointer ${
                  activeTab === 'CHAMPIONSHIP' ? 'bg-amber-700 text-amber-100 shadow-sm' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                TORNEOS OFICIALES
              </button>
              <button
                onClick={() => {
                  soundEngine.playMenuBeep();
                  setActiveTab('PRACTICE');
                }}
                className={`px-3 py-1.5 text-xs font-pixel rounded-md transition-colors cursor-pointer ${
                  activeTab === 'PRACTICE' ? 'bg-amber-700 text-amber-100 shadow-sm' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                PRÁCTICA & VS CPU
              </button>
            </div>

            <button
              onClick={handleResetToDefaults}
              className="text-[11px] font-retro text-stone-500 hover:text-stone-400 underline cursor-pointer"
            >
              Restablecer Leyendas Iniciales
            </button>
          </div>

          {/* Leather Board Table */}
          <div className="overflow-x-auto rounded-xl border border-stone-800 bg-stone-950/70">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-900/90 text-stone-400 font-retro uppercase border-b border-stone-800">
                <tr>
                  <th className="py-2.5 px-3">POS</th>
                  <th className="py-2.5 px-3">CAMPEÓN & TÍTULO</th>
                  <th className="py-2.5 px-3">DEPARTAMENTO</th>
                  <th className="py-2.5 px-3 text-right">MECHAS (3p)</th>
                  <th className="py-2.5 px-3 text-right">MOÑONAS (9p)</th>
                  <th className="py-2.5 px-3 text-right">PRECISIÓN</th>
                  <th className="py-2.5 px-3 text-right font-pixel text-amber-400">PUNTOS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/60 font-sans">
                {filteredEntries.map((item, idx) => (
                  <tr
                    key={item.id}
                    className={`hover:bg-stone-800/40 transition-colors ${
                      idx === 0
                        ? 'bg-amber-950/20'
                        : idx === 1
                        ? 'bg-stone-800/20'
                        : idx === 2
                        ? 'bg-amber-900/10'
                        : ''
                    }`}
                  >
                    <td className="py-3 px-3 font-pixel text-xs">
                      {idx === 0 ? '🥇 1°' : idx === 1 ? '🥈 2°' : idx === 2 ? '🥉 3°' : `${idx + 1}°`}
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-stone-100 flex items-center gap-1.5">
                        <span>{item.playerName}</span>
                      </div>
                      <div className="text-[10px] text-amber-300 font-retro">
                        ★ {item.title}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-stone-400 text-xs">
                      {item.department}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-red-400 tabular-nums">
                      {item.mechas}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-amber-300 font-bold tabular-nums">
                      {item.mononas}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-stone-300 tabular-nums">
                      {item.accuracy}%
                    </td>
                    <td className="py-3 px-3 text-right font-pixel text-emerald-400 text-xs tabular-nums">
                      {item.score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Colombian Folklore Footer Note */}
          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 border-t border-stone-800 pt-3 gap-2">
            <div className="flex items-center gap-2">
              <span className="text-amber-500">🇨🇴</span>
              <span>El Tejo fue declarado Deporte Nacional de Colombia mediante Ley 613 de 2000.</span>
            </div>
            <div className="font-retro text-amber-400">
              TRADICIÓN PRECOLOMBINA MUISCA DE TURMEQUÉ
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
