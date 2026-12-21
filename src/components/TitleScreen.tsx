import React from 'react';
import { soundEngine } from '../audio/chiptuneSound';
import { Translations } from '../i18n/translations';

interface TitleScreenProps {
  onStartGame: () => void;
  onOpenLeatherBoard: () => void;
  onOpenRules: () => void;
  t: Translations;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onStartGame,
  onOpenLeatherBoard,
  onOpenRules,
  t,
}) => {
  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border-4 border-amber-900/80 shadow-2xl bg-stone-950">
      {/* 16-Bit Hero Banner Graphic */}
      <div className="relative aspect-16/9 w-full overflow-hidden">
        <img
          src="/src/assets/images/snes_tejo_title_hero_1793809887534.jpg"
          alt="Super Tejo Colombia SNES Title Screen"
          className="w-full h-full object-cover"
        />

        {/* Scanlines overlay on title */}
        <div className="absolute inset-0 crt-overlay opacity-30 pointer-events-none"></div>

        {/* Bottom Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent"></div>

        {/* Floating Colombian Coffee & Vereda Badge */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-stone-950/80 px-3 py-1.5 rounded-lg border border-stone-800 text-xs font-retro text-amber-200">
          <span className="text-base">☕</span>
          <span>{t.cafeBanner}</span>
        </div>

        {/* Action Controls Cluster in Center Bottom */}
        <div className="absolute bottom-6 left-0 right-0 z-20 flex flex-col items-center px-4 space-y-4">
          {/* Flashing "PRESS START" button */}
          <button
            onClick={() => {
              soundEngine.playMenuBeep();
              onStartGame();
            }}
            className="w-full max-w-md py-3.5 px-6 rounded-xl font-pixel text-xs sm:text-sm bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-stone-950 shadow-2xl ring-4 ring-amber-400/40 transform hover:scale-102 active:scale-98 transition-all cursor-pointer font-bold tracking-wider animate-pulse flex items-center justify-center gap-3"
          >
            <span>🎮</span>
            <span>{t.startMatch}</span>
          </button>

          {/* Secondary Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-md">
            <button
              onClick={() => {
                soundEngine.playMenuBeep();
                onOpenLeatherBoard();
              }}
              className="flex-1 py-2.5 px-4 rounded-lg bg-stone-900/90 hover:bg-stone-800 text-amber-300 border border-amber-700/60 font-pixel text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span>📜</span>
              <span>{t.leatherBoard}</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playMenuBeep();
                onOpenRules();
              }}
              className="flex-1 py-2.5 px-4 rounded-lg bg-stone-900/90 hover:bg-stone-800 text-stone-200 border border-stone-700 font-pixel text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span>📖</span>
              <span>{t.howToPlay}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cultural Info Footer Strip */}
      <div className="bg-stone-950 p-4 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-3">
        <div className="flex items-center gap-3">
          <div className="w-5 h-3.5 rounded-xs overflow-hidden flex flex-col border border-stone-700">
            <div className="bg-[#FCD116] h-1/2"></div>
            <div className="bg-[#003893] h-1/4"></div>
            <div className="bg-[#CE1126] h-1/4"></div>
          </div>
          <span className="font-retro text-stone-300">
            {t.nationalSportBadge}
          </span>
        </div>

        <div className="font-pixel text-[10px] text-amber-500">
          © 1993 SNES CHIBCHA STUDIOS
        </div>
      </div>
    </div>
  );
};
