import React from 'react';
import { soundEngine } from '../audio/chiptuneSound';
import { Language, Translations } from '../i18n/translations';

interface SnesHeaderProps {
  onOpenLeatherBoard: () => void;
  onOpenRules: () => void;
  onNewMatch: () => void;
  onReturnTitle: () => void;
  isCrtOn: boolean;
  onToggleCrt: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
}

const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'es', label: 'ES', flag: '🇨🇴' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
  { code: 'de', label: 'DE', flag: '🇩🇪' },
  { code: 'fr', label: 'FR', flag: '🇫🇷' },
];

export const SnesHeader: React.FC<SnesHeaderProps> = ({
  onOpenLeatherBoard,
  onOpenRules,
  onNewMatch,
  onReturnTitle,
  isCrtOn,
  onToggleCrt,
  isMusicPlaying,
  onToggleMusic,
  isMuted,
  onToggleMute,
  language,
  onLanguageChange,
  t,
}) => {
  return (
    <header className="flex items-center justify-between gap-3 md:gap-6 px-3 sm:px-6 py-2.5 sm:py-3 border-b border-stone-800 bg-stone-950/95 backdrop-blur-md sticky top-0 z-40">
      {/* Zone 1: Single text element wordmark with Colombian flag icon */}
      <button
        onClick={() => {
          soundEngine.playMenuBeep();
          onReturnTitle();
        }}
        className="flex items-center gap-2 text-left group cursor-pointer whitespace-nowrap shrink-0"
      >
        {/* Animated Colombian Flag */}
        <div className="w-5 sm:w-6 h-4 sm:h-4.5 rounded-sm overflow-hidden flex flex-col shadow-sm border border-stone-700/60 shrink-0">
          <div className="bg-[#FCD116] h-1/2 w-full"></div>
          <div className="bg-[#003893] h-1/4 w-full"></div>
          <div className="bg-[#CE1126] h-1/4 w-full"></div>
        </div>

        <div>
          <span className="text-xs sm:text-base font-pixel text-amber-300 tracking-tight group-hover:text-amber-200 transition-colors">
            {t.appTitle}
          </span>
          <span className="text-[9px] sm:text-[10px] font-retro text-stone-400 block tracking-widest">
            {t.appSubtitle}
          </span>
        </div>
      </button>

      {/* Zone 2: Concise single-line navigation links */}
      <nav className="hidden lg:flex items-center gap-5 text-xs font-pixel text-stone-300">
        <button
          onClick={() => {
            soundEngine.playMenuBeep();
            onNewMatch();
          }}
          className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.newMatch}
        </button>
        <button
          onClick={() => {
            soundEngine.playMenuBeep();
            onOpenLeatherBoard();
          }}
          className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 text-amber-400 cursor-pointer flex items-center gap-1.5"
        >
          <span>📜</span> {t.leatherBoard}
        </button>
        <button
          onClick={() => {
            soundEngine.playMenuBeep();
            onOpenRules();
          }}
          className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.rules}
        </button>
      </nav>

      {/* Zone 3: Language Selector & Audio/CRT toggles */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Multilingual Selector: ES, EN, DE, FR */}
        <div className="flex items-center p-0.5 bg-stone-900 rounded-lg border border-stone-800">
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => {
                soundEngine.playMenuBeep();
                onLanguageChange(item.code);
              }}
              title={item.code.toUpperCase()}
              className={`px-1.5 sm:px-2 py-1 rounded text-[10px] font-pixel transition-colors cursor-pointer flex items-center gap-1 ${
                language === item.code
                  ? 'bg-amber-600 text-stone-950 font-bold shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <span>{item.flag}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Chiptune Cumbia Music Toggle */}
        <button
          onClick={() => {
            soundEngine.playMenuBeep();
            onToggleMusic();
          }}
          title={isMusicPlaying ? 'Mute Cumbia' : 'Play Cumbia 16-bit'}
          className={`px-2 py-1.5 rounded-lg border text-xs font-retro transition-colors cursor-pointer flex items-center gap-1 ${
            isMusicPlaying
              ? 'bg-amber-600/20 border-amber-500/50 text-amber-300'
              : 'bg-stone-900 border-stone-800 text-stone-500 hover:text-stone-300'
          }`}
        >
          <span>🎵</span>
          <span className="hidden md:inline font-pixel text-[9px]">{t.musicCumbia}</span>
        </button>

        {/* SFX Mute */}
        <button
          onClick={() => {
            onToggleMute();
            soundEngine.playMenuBeep();
          }}
          title={isMuted ? 'Unmute SFX' : 'Mute SFX'}
          className="px-2 py-1.5 rounded-lg border border-stone-800 bg-stone-900 hover:bg-stone-800 text-stone-300 text-xs cursor-pointer transition-colors"
        >
          {isMuted ? '🔇' : '🔊'}
        </button>

        {/* CRT Scanlines Toggle */}
        <button
          onClick={() => {
            soundEngine.playMenuBeep();
            onToggleCrt();
          }}
          title="Toggle CRT Filter"
          className={`px-2 py-1.5 rounded-lg border text-[9px] font-pixel transition-colors cursor-pointer hidden sm:flex items-center gap-1 ${
            isCrtOn
              ? 'bg-emerald-950/60 border-emerald-600 text-emerald-300'
              : 'bg-stone-900 border-stone-800 text-stone-500'
          }`}
        >
          <span>CRT</span>
          <span>{isCrtOn ? 'ON' : 'OFF'}</span>
        </button>
      </div>
    </header>
  );
};
