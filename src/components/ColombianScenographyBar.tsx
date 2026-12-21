import React from 'react';
import { Translations } from '../i18n/translations';
import { TargetMaterial } from '../types';

interface ColombianScenographyBarProps {
  t: Translations;
  material?: TargetMaterial;
}

export const ColombianScenographyBar: React.FC<ColombianScenographyBarProps> = ({
  t,
  material = 'GREDA_TRADICIONAL',
}) => {
  return (
    <div className="bg-stone-900/90 border-2 border-stone-800 rounded-xl p-3 sm:p-4 shadow-lg">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        {/* Item 1: Colombian Flag & Vereda Location */}
        <div className="flex items-center gap-3">
          {/* Colombian Flag Waving */}
          <div className="w-10 h-7 rounded shadow-md overflow-hidden flex flex-col border border-stone-600 animate-flag shrink-0">
            <div className="bg-[#FCD116] h-1/2 w-full"></div>
            <div className="bg-[#003893] h-1/4 w-full"></div>
            <div className="bg-[#CE1126] h-1/4 w-full"></div>
          </div>
          <div>
            <div className="font-pixel text-[11px] text-amber-300">{t.countryName}</div>
            <div className="font-retro text-xs text-stone-400">
              {t.locationInfo}
            </div>
          </div>
        </div>

        {/* Item 2: Steaming Café Tinto & Coffee Harvest */}
        <div className="flex items-center gap-3 bg-stone-950/60 p-2 rounded-lg border border-stone-800">
          {/* Steaming Mug */}
          <div className="relative text-2xl shrink-0">
            <span className="block animate-steam absolute -top-2 left-1 text-stone-400 text-xs">
              ~
            </span>
            <span>☕</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-pixel text-[10px] text-amber-200">{t.cafeTinto}</span>
              <span className="text-[10px] text-red-500">🍒</span>
            </div>
            <div className="text-[11px] font-sans text-stone-400 truncate">
              {t.coffeeDesc}
            </div>
          </div>
        </div>

        {/* Item 3: Colombian Cultural Items & Court Surface */}
        <div className="flex items-center justify-between sm:justify-end gap-3 text-xs font-retro text-stone-300">
          <div className="text-right">
            <div className="text-amber-400 font-pixel text-[10px]">
              {material === 'MODELING_CLAY' ? 'CANCHA SINTÉTICA' : 'CANCHA DE GREDA'}
            </div>
            <div className="text-stone-300 text-[11px] font-sans flex items-center justify-end gap-1">
              <span>{material === 'MODELING_CLAY' ? 'Plastilina de Modelar' : 'Greda Boyacense'}</span>
              <span>·</span>
              <span className={material === 'MODELING_CLAY' ? 'text-amber-300 font-semibold' : 'text-yellow-300 font-semibold'}>
                {material === 'MODELING_CLAY' ? 'Club Colombia 🍺' : 'Águila Fría 🍺'}
              </span>
            </div>
          </div>
          <span className="text-2xl" title="Sombrero Vueltiao Tradicional">
            👒
          </span>
        </div>
      </div>
    </div>
  );
};
