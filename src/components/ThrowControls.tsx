import React, { useState, useEffect, useRef } from 'react';
import { Player, ThrowParams } from '../types';
import { soundEngine } from '../audio/chiptuneSound';
import { Translations } from '../i18n/translations';

interface ThrowControlsProps {
  activePlayer: Player;
  isThrowing: boolean;
  onLaunch: (params: ThrowParams) => void;
  disabled: boolean;
  onAimParamsChange?: (params: ThrowParams) => void;
  showAimGuide: boolean;
  onToggleAimGuide: () => void;
  stanceX?: number;
  onStanceChange?: (newStanceX: number) => void;
  t: Translations;
}

export const ThrowControls: React.FC<ThrowControlsProps> = ({
  activePlayer,
  isThrowing,
  onLaunch,
  disabled,
  onAimParamsChange,
  showAimGuide,
  onToggleAimGuide,
  stanceX: externalStanceX = 0,
  onStanceChange,
  t,
}) => {
  const [stanceX, setStanceX] = useState<number>(externalStanceX); // -1 (left) to 1 (right)
  const [aimX, setAimX] = useState<number>(0); // -1 to 1 (throw angle)
  const [elevation, setElevation] = useState<number>(45); // 25 to 65
  const [power, setPower] = useState<number>(82); // default 82% sweet spot
  const [spin, setSpin] = useState<number>(0); // -1 to 1

  // Sync external stance if clicked on canvas
  useEffect(() => {
    setStanceX(externalStanceX);
  }, [externalStanceX]);

  // Power bar oscillation state
  const [isChargingPower, setIsChargingPower] = useState(false);
  const powerDirRef = useRef<number>(1);
  const powerValRef = useRef<number>(82);

  // Notify parent of live aim parameters for the on-screen trajectory arrow, reticle, and manual aiming triangle
  useEffect(() => {
    onAimParamsChange?.({
      stanceX,
      aimX,
      elevation,
      power,
      spin,
    });
  }, [stanceX, aimX, elevation, power, spin, onAimParamsChange]);

  // Oscillating power loop - significantly slowed down with sweet-spot easing
  useEffect(() => {
    let animId: number;
    const updatePower = () => {
      if (isChargingPower && !disabled && !activePlayer.isCpu) {
        const inSweetSpot = powerValRef.current >= 76 && powerValRef.current <= 86;
        const currentSpeed = inSweetSpot ? 0.32 : 0.52;

        powerValRef.current += powerDirRef.current * currentSpeed;

        if (powerValRef.current >= 98) {
          powerValRef.current = 98;
          powerDirRef.current = -1;
        } else if (powerValRef.current <= 20) {
          powerValRef.current = 20;
          powerDirRef.current = 1;
        }

        const rounded = Math.round(powerValRef.current);
        setPower(rounded);
      }
      animId = requestAnimationFrame(updatePower);
    };

    animId = requestAnimationFrame(updatePower);
    return () => cancelAnimationFrame(animId);
  }, [isChargingPower, disabled, activePlayer.isCpu]);

  // Handle CPU automatic turn
  useEffect(() => {
    if (activePlayer.isCpu && !disabled && !isThrowing) {
      const difficulty = activePlayer.cpuDifficulty || 'AMATEUR';

      let variancePower = 12;
      let varianceAim = 0.22;

      if (difficulty === 'NOVICE') {
        variancePower = 18;
        varianceAim = 0.32;
      } else if (difficulty === 'MASTER') {
        variancePower = 3;
        varianceAim = 0.04;
      }

      const timer = setTimeout(() => {
        const cpuStance = (Math.random() * 2 - 1) * 0.3;
        const cpuAim = (Math.random() * 2 - 1) * varianceAim;
        const cpuElevation = 45 + (Math.random() * 2 - 1) * 4;
        const cpuPower = Math.min(100, Math.max(30, 82 + (Math.random() * 2 - 1) * variancePower));
        const cpuSpin = (Math.random() * 2 - 1) * 0.15;

        setStanceX(cpuStance);
        setAimX(cpuAim);
        setElevation(Math.round(cpuElevation));
        setPower(Math.round(cpuPower));
        setSpin(cpuSpin);

        soundEngine.playMenuBeep();
        onLaunch({
          stanceX: cpuStance,
          aimX: cpuAim,
          elevation: Math.round(cpuElevation),
          power: Math.round(cpuPower),
          spin: cpuSpin,
        });
      }, 1100);

      return () => clearTimeout(timer);
    }
  }, [activePlayer, disabled, isThrowing, onLaunch]);

  // Handle Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (disabled || isThrowing || activePlayer.isCpu) return;

      if (e.key === 'ArrowLeft') {
        setAimX((prev) => Math.max(-1, Number((prev - 0.05).toFixed(2))));
      } else if (e.key === 'ArrowRight') {
        setAimX((prev) => Math.min(1, Number((prev + 0.05).toFixed(2))));
      } else if (e.key === 'ArrowUp') {
        setElevation((prev) => Math.min(65, prev + 1));
      } else if (e.key === 'ArrowDown') {
        setElevation((prev) => Math.max(25, prev - 1));
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!isChargingPower) {
          setIsChargingPower(true);
        } else {
          setIsChargingPower(false);
          soundEngine.playMenuBeep();
          onLaunch({
            stanceX,
            aimX,
            elevation,
            power,
            spin,
          });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stanceX, aimX, elevation, power, spin, isChargingPower, disabled, isThrowing, activePlayer.isCpu, onLaunch]);

  const handleOscillateOrLock = () => {
    if (disabled || isThrowing) return;

    if (!isChargingPower) {
      powerValRef.current = power;
      setIsChargingPower(true);
    } else {
      setIsChargingPower(false);
      soundEngine.playMenuBeep();
      onLaunch({
        stanceX,
        aimX,
        elevation,
        power,
        spin,
      });
    }
  };

  const handleDirectLaunch = () => {
    if (disabled || isThrowing) return;
    setIsChargingPower(false);
    soundEngine.playMenuBeep();
    onLaunch({
      stanceX,
      aimX,
      elevation,
      power,
      spin,
    });
  };

  const handleStanceUpdate = (newStance: number) => {
    const clamped = Math.max(-1, Math.min(1, Number(newStance.toFixed(2))));
    setStanceX(clamped);
    onStanceChange?.(clamped);
  };

  const adjustPower = (delta: number) => {
    if (isChargingPower) setIsChargingPower(false);
    setPower((prev) => {
      const next = Math.max(10, Math.min(100, prev + delta));
      powerValRef.current = next;
      return next;
    });
  };

  const setPresetPower = (val: number) => {
    if (isChargingPower) setIsChargingPower(false);
    setPower(val);
    powerValRef.current = val;
    soundEngine.playMenuBeep();
  };

  return (
    <div className="bg-stone-900 border-2 border-stone-800 rounded-xl p-4 shadow-xl space-y-4">
      {/* Top Status & Turn Info */}
      <div className="flex flex-wrap items-center justify-between pb-3 border-b border-stone-800 gap-2">
        <div className="flex items-center gap-3">
          <div
            className="w-4 h-4 rounded-full border border-stone-300 shadow-sm"
            style={{ backgroundColor: activePlayer.color }}
          />
          <div>
            <div className="text-[10px] text-stone-400 font-retro uppercase">{t.currentThrower}</div>
            <div className="text-sm font-pixel text-amber-300">
              {activePlayer.name} {activePlayer.isCpu && `(CPU ${activePlayer.cpuDifficulty})`}
            </div>
          </div>
        </div>

        {/* Trajectory Guide Toggle & Score Info */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleAimGuide}
            className={`px-3 py-1.5 rounded-lg border text-xs font-pixel transition-colors cursor-pointer flex items-center gap-1.5 ${
              showAimGuide
                ? 'bg-emerald-950/70 border-emerald-500 text-emerald-300'
                : 'bg-stone-950 border-stone-800 text-stone-500 hover:text-stone-300'
            }`}
          >
            <span>🎯</span>
            <span className="hidden sm:inline">{t.fullGuide}</span>
            <span>{showAimGuide ? t.guideActive : t.guideOff}</span>
          </button>

          <div className="text-right pl-2 border-l border-stone-800">
            <div className="text-[10px] text-stone-400 font-retro uppercase">{t.totalPoints}</div>
            <div className="text-base font-pixel text-emerald-400">{activePlayer.score} PTS</div>
          </div>
        </div>
      </div>

      {activePlayer.isCpu ? (
        <div className="py-6 text-center text-stone-300 font-pixel text-xs animate-pulse">
          🤖 {activePlayer.name}...
        </div>
      ) : (
        <div className="space-y-4">
          {/* Row 1: Stance Position along the Foul Line */}
          <div className="bg-stone-950/70 p-3 rounded-xl border border-stone-800">
            <div className="flex flex-wrap justify-between items-center text-xs font-retro text-stone-300 mb-1.5 gap-2">
              <span className="font-semibold text-amber-300 flex items-center gap-1.5">
                <span>📍</span>
                <span>{t.foulLineStance}</span>
              </span>
              <span className="font-mono text-emerald-400 text-xs">
                {stanceX < -0.1
                  ? `${t.foulLineLeft} ${(stanceX * -100).toFixed(0)}%`
                  : stanceX > 0.1
                  ? `${(stanceX * 100).toFixed(0)}% ${t.foulLineRight}`
                  : `${t.foulLineCenter}`}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleStanceUpdate(-0.7)}
                className={`px-2.5 py-1 text-xs rounded border transition-colors cursor-pointer ${
                  stanceX <= -0.4
                    ? 'bg-amber-700 border-amber-400 text-white font-bold'
                    : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
                }`}
              >
                {t.foulLineLeft}
              </button>

              <input
                type="range"
                min="-1"
                max="1"
                step="0.05"
                value={stanceX}
                onChange={(e) => handleStanceUpdate(parseFloat(e.target.value))}
                disabled={disabled || isThrowing}
                className="flex-1 accent-amber-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
              />

              <button
                type="button"
                onClick={() => handleStanceUpdate(0)}
                className={`px-2.5 py-1 text-xs rounded border transition-colors cursor-pointer ${
                  Math.abs(stanceX) < 0.2
                    ? 'bg-emerald-700 border-emerald-400 text-white font-bold'
                    : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
                }`}
              >
                {t.foulLineCenter}
              </button>

              <button
                type="button"
                onClick={() => handleStanceUpdate(0.7)}
                className={`px-2.5 py-1 text-xs rounded border transition-colors cursor-pointer ${
                  stanceX >= 0.4
                    ? 'bg-amber-700 border-amber-400 text-white font-bold'
                    : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
                }`}
              >
                {t.foulLineRight}
              </button>
            </div>
          </div>

          {/* Row 2: Aim, Elevation, and Calibrated Power */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
            {/* Aim Direction (4 cols) */}
            <div className="lg:col-span-4 space-y-2 bg-stone-950/70 p-3 rounded-xl border border-stone-800">
              <div className="flex justify-between text-xs font-retro text-stone-300">
                <span className="font-semibold text-amber-300">{t.punteria}</span>
                <span className="font-mono text-emerald-400">
                  {aimX < -0.05
                    ? `IZQ ${(aimX * -100).toFixed(0)}%`
                    : aimX > 0.05
                    ? `DER ${(aimX * 100).toFixed(0)}%`
                    : '0°'}
                </span>
              </div>

              <input
                type="range"
                min="-1"
                max="1"
                step="0.02"
                value={aimX}
                onChange={(e) => setAimX(parseFloat(e.target.value))}
                disabled={disabled || isThrowing}
                className="w-full accent-amber-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
              />

              <div className="flex justify-between items-center text-[10px] text-stone-400 font-retro">
                <button
                  type="button"
                  onClick={() => setAimX((p) => Math.max(-1, Number((p - 0.1).toFixed(2))))}
                  className="hover:text-amber-300 cursor-pointer"
                >
                  ◄ {t.foulLineLeft}
                </button>
                <button
                  type="button"
                  onClick={() => setAimX(0)}
                  className="px-2 py-0.5 rounded bg-stone-900 border border-stone-800 text-amber-400 font-pixel text-[9px] hover:border-amber-500 cursor-pointer"
                >
                  0°
                </button>
                <button
                  type="button"
                  onClick={() => setAimX((p) => Math.min(1, Number((p + 0.1).toFixed(2))))}
                  className="hover:text-amber-300 cursor-pointer"
                >
                  {t.foulLineRight} ►
                </button>
              </div>
            </div>

            {/* Elevation Angle (3 cols) */}
            <div className="lg:col-span-3 space-y-2 bg-stone-950/70 p-3 rounded-xl border border-stone-800">
              <div className="flex justify-between text-xs font-retro text-stone-300">
                <span className="font-semibold text-amber-300">{t.elevation}</span>
                <span className="font-mono text-amber-400">{elevation}°</span>
              </div>

              <input
                type="range"
                min="25"
                max="65"
                step="1"
                value={elevation}
                onChange={(e) => setElevation(parseInt(e.target.value))}
                disabled={disabled || isThrowing}
                className="w-full accent-amber-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
              />

              <div className="flex justify-between text-[10px] text-stone-400 font-retro">
                <span>25°</span>
                <button
                  type="button"
                  onClick={() => setElevation(45)}
                  className="text-emerald-400 hover:underline cursor-pointer"
                >
                  45°
                </button>
                <span>65°</span>
              </div>
            </div>

            {/* Calibrated Power (5 cols) */}
            <div className="lg:col-span-5 space-y-2 bg-stone-950/70 p-3 rounded-xl border border-stone-800">
              <div className="flex justify-between items-center text-xs font-retro text-stone-300">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-amber-300">{t.power}</span>
                  {power >= 78 && power <= 86 && (
                    <span className="text-[10px] font-pixel text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-600 animate-pulse">
                      {t.sweetSpotNotice}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 font-mono text-sm">
                  <button
                    type="button"
                    onClick={() => adjustPower(-1)}
                    className="px-1.5 py-0.5 rounded bg-stone-800 text-stone-200 hover:bg-stone-700 cursor-pointer text-xs"
                    title="Reducir 1%"
                  >
                    -
                  </button>
                  <span
                    className={`font-bold tabular-nums min-w-[40px] text-center ${
                      power >= 78 && power <= 86 ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    {power}%
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustPower(1)}
                    className="px-1.5 py-0.5 rounded bg-stone-800 text-stone-200 hover:bg-stone-700 cursor-pointer text-xs"
                    title="Aumentar 1%"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Visual Power Bar */}
              <div className="relative w-full h-5 bg-stone-900 rounded-md overflow-hidden border border-stone-700 shadow-inner">
                <div
                  className="absolute top-0 bottom-0 bg-emerald-500/35 border-x-2 border-emerald-400 z-10 flex items-center justify-center pointer-events-none"
                  style={{ left: '78%', width: '8%' }}
                >
                  <span className="text-[8px] font-pixel text-emerald-200 opacity-90 hidden sm:inline">
                    82%
                  </span>
                </div>

                <div
                  className={`h-full transition-all ${
                    isChargingPower ? 'duration-75' : 'duration-150'
                  } ${
                    power >= 78 && power <= 86
                      ? 'bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-500'
                      : power > 86
                      ? 'bg-gradient-to-r from-amber-500 to-red-600'
                      : 'bg-gradient-to-r from-yellow-500 to-amber-500'
                  }`}
                  style={{ width: `${power}%` }}
                />
              </div>

              {/* Quick Presets */}
              <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5 text-[10px] font-retro">
                <div className="flex items-center gap-1 w-full justify-between">
                  <button
                    type="button"
                    onClick={() => setPresetPower(75)}
                    className="px-2 py-0.5 bg-stone-900 hover:bg-stone-800 text-stone-300 rounded border border-stone-800 cursor-pointer"
                  >
                    75%
                  </button>
                  <button
                    type="button"
                    onClick={() => setPresetPower(82)}
                    className="px-2.5 py-0.5 bg-emerald-950 hover:bg-emerald-900 text-emerald-300 rounded border border-emerald-600 font-bold cursor-pointer"
                  >
                    🎯 82%
                  </button>
                  <button
                    type="button"
                    onClick={() => setPresetPower(88)}
                    className="px-2 py-0.5 bg-stone-900 hover:bg-stone-800 text-stone-300 rounded border border-stone-800 cursor-pointer"
                  >
                    88%
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Throw Action Buttons */}
      {!activePlayer.isCpu && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {/* Button 1: Oscillate & Time (Arcade Timing) */}
          <button
            onClick={handleOscillateOrLock}
            disabled={disabled || isThrowing}
            className={`w-full py-3 px-4 rounded-xl font-pixel text-xs transition-all uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer ${
              isChargingPower
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl animate-pulse ring-4 ring-emerald-400/50'
                : 'snes-lilac-btn text-white hover:brightness-110'
            } ${disabled || isThrowing ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isChargingPower ? (
              <>
                <span>{t.lockAndThrow}</span>
                <span className="text-[10px] bg-stone-950/60 px-2 py-0.5 rounded font-retro">CLICK / ESPACIO</span>
              </>
            ) : (
              <>
                <span>{t.oscillatePower}</span>
              </>
            )}
          </button>

          {/* Button 2: Direct Precision Throw */}
          <button
            onClick={handleDirectLaunch}
            disabled={disabled || isThrowing}
            className={`w-full py-3 px-4 rounded-xl font-pixel text-xs transition-all uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer snes-purple-btn text-white hover:brightness-110 active:scale-95 ${
              disabled || isThrowing ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <span>{t.directLaunch} ({power}%)</span>
            <span className="text-[10px] bg-stone-950/60 px-2 py-0.5 rounded font-retro">ESPACIO</span>
          </button>
        </div>
      )}

      {/* Manual Aiming Triangle & Controls Banner */}
      <div className="border-t border-stone-800/80 pt-2 flex flex-wrap items-center justify-between text-[11px] text-stone-400 font-retro gap-2">
        <div className="flex items-center gap-2 text-amber-300">
          <span>{t.manualAimHint}</span>
        </div>
        <div className="text-stone-400">
          {t.keyboardHint}
        </div>
      </div>
    </div>
  );
};
