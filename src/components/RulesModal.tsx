import React from 'react';
import { soundEngine } from '../audio/chiptuneSound';
import { Translations } from '../i18n/translations';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
}

export const RulesModal: React.FC<RulesModalProps> = ({ isOpen, onClose, t }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-stone-900 border-4 border-amber-800 rounded-2xl shadow-2xl p-5 sm:p-7 space-y-5 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🇨🇴</span>
            <div>
              <div className="text-[10px] font-retro text-amber-400 uppercase tracking-widest">
                {t.rulesModalSubtitle}
              </div>
              <h2 className="text-lg font-pixel text-amber-100">{t.rulesModalTitle}</h2>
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

        {/* Origin story */}
        <div className="bg-stone-950/80 p-3.5 rounded-xl border border-stone-800 text-xs text-stone-300 leading-relaxed font-sans">
          <p className="font-semibold text-amber-300 mb-1 flex items-center gap-1.5 font-pixel text-[11px]">
            <span>{t.rulesHistoryTitle}</span>
          </p>
          {t.rulesHistoryText}
        </div>

        {/* Scoring Grid */}
        <div className="space-y-2">
          <div className="text-xs font-retro text-stone-400 uppercase tracking-wider">
            {t.rulesPointsTitle}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-sans">
            {/* Mano */}
            <div className="bg-stone-950 p-3 rounded-lg border border-emerald-900/50 flex gap-3 items-start">
              <span className="font-pixel text-base text-emerald-400 shrink-0">1p</span>
              <div>
                <div className="font-pixel text-[11px] text-emerald-300">MANO (1P)</div>
                <div className="text-stone-400 text-[11px] mt-0.5">
                  {t.rulesManoDesc}
                </div>
              </div>
            </div>

            {/* Mecha */}
            <div className="bg-stone-950 p-3 rounded-lg border border-red-900/50 flex gap-3 items-start">
              <span className="font-pixel text-base text-red-400 shrink-0">3p</span>
              <div>
                <div className="font-pixel text-[11px] text-red-300">MECHA (3P)</div>
                <div className="text-stone-400 text-[11px] mt-0.5">
                  {t.rulesMechaDesc}
                </div>
              </div>
            </div>

            {/* Embocinada */}
            <div className="bg-stone-950 p-3 rounded-lg border border-blue-900/50 flex gap-3 items-start">
              <span className="font-pixel text-base text-blue-400 shrink-0">6p</span>
              <div>
                <div className="font-pixel text-[11px] text-blue-300">EMBOCINADA (6P)</div>
                <div className="text-stone-400 text-[11px] mt-0.5">
                  {t.rulesBocinDesc}
                </div>
              </div>
            </div>

            {/* Moñona */}
            <div className="bg-stone-950 p-3 rounded-lg border border-amber-900/50 flex gap-3 items-start">
              <span className="font-pixel text-base text-amber-300 shrink-0">9p</span>
              <div>
                <div className="font-pixel text-[11px] text-amber-300">MOÑONA (9P)</div>
                <div className="text-stone-400 text-[11px] mt-0.5">
                  {t.rulesMononaDesc}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MATERIAL RULES: GREDA VS. MODELING CLAY */}
        <div className="space-y-2 bg-gradient-to-r from-stone-950 via-stone-900 to-stone-950 p-3.5 rounded-xl border border-amber-600/40 shadow-inner">
          <div className="flex items-center gap-2">
            <span className="text-lg">🧱</span>
            <div className="font-retro text-amber-300 text-xs uppercase tracking-wider font-bold">
              {t.rulesMaterialsTitle}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-sans">
            {/* Greda */}
            <div className="bg-stone-950/80 p-3 rounded-lg border border-amber-800/40 space-y-1">
              <div className="flex items-center gap-2 font-pixel text-[11px] text-amber-400">
                <span>🟤</span>
                <span>{t.materialGreda}</span>
              </div>
              <p className="text-stone-300 text-[11px] leading-relaxed">
                {t.rulesGredaDetails}
              </p>
              <div className="text-[10px] font-retro text-amber-200/80 pt-1 flex items-center gap-1">
                <span>🍺 Premio:</span>
                <span className="font-pixel text-[9px] text-yellow-300">Cerveza Águila & Petaco de Oro</span>
              </div>
            </div>

            {/* Modeling Clay (Plastilina) */}
            <div className="bg-stone-950/80 p-3 rounded-lg border border-orange-700/50 space-y-1">
              <div className="flex items-center gap-2 font-pixel text-[11px] text-orange-400">
                <span>🟠</span>
                <span>{t.materialPlastilina}</span>
              </div>
              <p className="text-stone-300 text-[11px] leading-relaxed">
                {t.rulesPlastilinaDetails}
              </p>
              <div className="text-[10px] font-retro text-amber-200/80 pt-1 flex items-center gap-1">
                <span>🍺 Premio:</span>
                <span className="font-pixel text-[9px] text-amber-300">Club Colombia Bien Fría & Petaco de Oro</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tips for physics throwing */}
        <div className="bg-stone-950/60 p-3 rounded-lg border border-stone-800 text-[11px] text-stone-300 font-sans space-y-1">
          <div className="font-retro text-amber-400 uppercase text-xs">{t.rulesTipsTitle}</div>
          <ul className="list-disc list-inside space-y-0.5 text-stone-400">
            <li>{t.rulesTip1}</li>
            <li>{t.rulesTip2}</li>
            <li>{t.rulesTip3}</li>
          </ul>
        </div>

        <button
          onClick={() => {
            soundEngine.playMenuBeep();
            onClose();
          }}
          className="w-full py-2.5 bg-amber-700 hover:bg-amber-600 text-stone-100 font-pixel text-xs rounded-xl transition-all cursor-pointer"
        >
          {t.understoodBtn}
        </button>
      </div>
    </div>
  );
};
