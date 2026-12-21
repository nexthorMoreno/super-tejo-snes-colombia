import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Player, RestTejo, ScoreType, MechaState, ThrowParams, TargetMaterial } from '../types';
import { soundEngine } from '../audio/chiptuneSound';

interface TejoCanvasProps {
  activePlayer: Player;
  players: Player[];
  allRestTejos: RestTejo[];
  mechas: MechaState[];
  isThrowing: boolean;
  material?: TargetMaterial;
  onToggleMaterial?: () => void;
  onThrowComplete: (result: {
    scoreType: ScoreType;
    points: number;
    distanceMm: number;
    hitMecha: boolean;
    hitMechaId: number | null;
    isEmbocinada: boolean;
    restX: number;
    restY: number;
  }) => void;
  throwTriggerParams: ThrowParams | null;
  roundScoreEvent: { text: string; scoreType: ScoreType; points: number } | null;
  currentAimParams?: ThrowParams | null;
  showAimGuide?: boolean;
  onStanceChange?: (newStanceX: number) => void;
  onResetMechas?: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  type: 'spark' | 'smoke' | 'clay' | 'shockwave';
}

export const TejoCanvas: React.FC<TejoCanvasProps> = ({
  activePlayer,
  players,
  allRestTejos,
  mechas,
  isThrowing,
  material = 'GREDA_TRADICIONAL',
  onToggleMaterial,
  onThrowComplete,
  throwTriggerParams,
  roundScoreEvent,
  currentAimParams,
  showAimGuide = true,
  onStanceChange,
  onResetMechas,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bgImageRef = useRef<HTMLImageElement | null>(null);
  const [bgLoaded, setBgLoaded] = useState(false);
  const [isScreenShaking, setIsScreenShaking] = useState(false);
  const [isScreenFlashing, setIsScreenFlashing] = useState(false);

  // Flight simulation state
  const flightRef = useRef<{
    active: boolean;
    x: number;
    y: number;
    z: number;
    vx: number;
    vy: number;
    vz: number;
    spin: number;
    rotAngle: number;
    targetX: number;
    targetY: number;
    progress: number;
  } | null>(null);

  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number | null>(null);

  // Load the 16-bit SNES scenery image
  useEffect(() => {
    const img = new Image();
    img.src = '/src/assets/images/snes_tejo_scenery_alley_1793809886216.jpg';
    img.onload = () => {
      bgImageRef.current = img;
      setBgLoaded(true);
    };
    img.onerror = () => {
      setBgLoaded(false);
    };
  }, []);

  // Center & geometry of the Caja de Greda on a 800x500 canvas
  const BOX_CX = 400;
  const BOX_CY = 390;
  const BOCIN_RADIUS_X = 42; // elliptical 2.5D perspective
  const BOCIN_RADIUS_Y = 24;
  const BOCIN_INNER_X = 30;
  const BOCIN_INNER_Y = 17;

  // Trigger flight when throwTriggerParams arrives
  useEffect(() => {
    if (throwTriggerParams && isThrowing && !flightRef.current?.active) {
      soundEngine.playTejoFly();

      const stanceX = throwTriggerParams.stanceX ?? 0;
      const originX = BOX_CX + stanceX * 110;
      const originY = 485;

      const powerFactor = throwTriggerParams.power / 100;
      const elevationNorm = (throwTriggerParams.elevation - 45) / 20;
      const spinOffset = throwTriggerParams.spin * 15;

      // Landing point on clay
      const targetOffsetY = (0.82 - powerFactor) * 220 + elevationNorm * 60;
      const targetOffsetX = stanceX * 50 + throwTriggerParams.aimX * 160 + spinOffset;

      const destX = BOX_CX + targetOffsetX;
      const destY = BOX_CY + targetOffsetY;

      flightRef.current = {
        active: true,
        x: originX,
        y: originY,
        z: 180,
        vx: (destX - originX) / 48,
        vy: (destY - originY) / 48,
        vz: 12 + (throwTriggerParams.elevation / 45) * 6,
        spin: throwTriggerParams.spin * 0.2,
        rotAngle: 0,
        targetX: destX,
        targetY: destY,
        progress: 0,
      };
    }
  }, [throwTriggerParams, isThrowing]);

  // Massive Gunpowder Explosion Particles & Expanding Shockwave
  const spawnExplosionParticles = useCallback((x: number, y: number) => {
    const colors = ['#facc15', '#ea580c', '#dc2626', '#ffffff', '#fbbf24', '#f97316'];
    // Sparks & fiery shrapnel
    for (let i = 0; i < 65; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8.5;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 2.5 + Math.random() * 4.5,
        alpha: 1,
        life: 0,
        maxLife: 35 + Math.floor(Math.random() * 25),
        type: 'spark',
      });
    }
    // Expanding Shockwave Ring
    particlesRef.current.push({
      x,
      y,
      vx: 0,
      vy: 0,
      color: '#fef08a',
      size: 4,
      alpha: 1,
      life: 0,
      maxLife: 22,
      type: 'shockwave',
    });
    // Gunpowder Smoke Plumes
    for (let i = 0; i < 28; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 3.5;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed * 0.6,
        vy: Math.sin(angle) * speed * 0.6 - 2.2,
        color: '#4b5563',
        size: 7 + Math.random() * 12,
        alpha: 0.85,
        life: 0,
        maxLife: 50 + Math.floor(Math.random() * 30),
        type: 'smoke',
      });
    }
  }, []);

  const spawnClayParticles = useCallback(
    (x: number, y: number) => {
      const isModeling = material === 'MODELING_CLAY';
      const clayColors = isModeling
        ? ['#ea580c', '#c2410c', '#fdba74', '#9a3412', '#fed7aa']
        : ['#78350f', '#92400e', '#592e10', '#b45309'];
      for (let i = 0; i < 20; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = isModeling ? 1.2 + Math.random() * 3.2 : 1.5 + Math.random() * 4.5;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (isModeling ? 1.2 : 1.8),
          color: clayColors[Math.floor(Math.random() * clayColors.length)],
          size: isModeling ? 1.8 + Math.random() * 2.5 : 2 + Math.random() * 3.5,
          alpha: 1,
          life: 0,
          maxLife: isModeling ? 20 + Math.floor(Math.random() * 12) : 25 + Math.floor(Math.random() * 15),
          type: 'clay',
        });
      }
    },
    [material]
  );

  // Handle click/drag on foul line to position thrower
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isThrowing || !onStanceChange) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const clickX = (e.clientX - rect.left) * scaleX;
    const clickY = (e.clientY - rect.top) * (canvas.height / rect.height);

    // If clicked in the bottom third of the court (foul line area)
    if (clickY >= 430) {
      const newStance = Math.max(-1, Math.min(1, (clickX - BOX_CX) / 110));
      onStanceChange(Number(newStance.toFixed(2)));
      soundEngine.playMenuBeep();
    }
  };

  // Main Canvas Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isRunning = true;

    const render = () => {
      if (!isRunning) return;

      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw Background: Scenery Alley or Fallback
      if (bgLoaded && bgImageRef.current) {
        ctx.drawImage(bgImageRef.current, 0, 0, width, height);
      } else {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Draw Caja de Greda (Clay Box)
      ctx.save();
      const boxLeft = BOX_CX - 120;
      const boxRight = BOX_CX + 120;
      const boxTop = BOX_CY - 70;
      const boxBottom = BOX_CY + 80;

      // Drop shadow for the box
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.beginPath();
      ctx.ellipse(BOX_CX, BOX_CY + 85, 130, 25, 0, 0, Math.PI * 2);
      ctx.fill();

      // Slanted clay fill
      const isModeling = material === 'MODELING_CLAY';
      const clayGrad = ctx.createRadialGradient(BOX_CX, BOX_CY, 10, BOX_CX, BOX_CY, 110);
      if (isModeling) {
        clayGrad.addColorStop(0, '#f97316');
        clayGrad.addColorStop(0.5, '#ea580c');
        clayGrad.addColorStop(0.85, '#c2410c');
        clayGrad.addColorStop(1, '#7c2d12');
      } else {
        clayGrad.addColorStop(0, '#854d0e');
        clayGrad.addColorStop(0.7, '#713f12');
        clayGrad.addColorStop(1, '#451a03');
      }

      ctx.fillStyle = clayGrad;
      ctx.beginPath();
      ctx.moveTo(boxLeft + 15, boxTop);
      ctx.lineTo(boxRight - 15, boxTop);
      ctx.lineTo(boxRight, boxBottom);
      ctx.lineTo(boxLeft, boxBottom);
      ctx.closePath();
      ctx.fill();

      // Border frame planks
      ctx.strokeStyle = isModeling ? '#1e293b' : '#3e2723';
      ctx.lineWidth = 8;
      ctx.stroke();

      if (isModeling) {
        // Modern synthetic modeling clay: subtle spatula leveling scrapes
        ctx.strokeStyle = 'rgba(255, 237, 213, 0.16)';
        ctx.lineWidth = 1.5;
        for (let row = -50; row <= 60; row += 16) {
          ctx.beginPath();
          ctx.moveTo(BOX_CX - 90, BOX_CY + row);
          ctx.lineTo(BOX_CX + 90, BOX_CY + row);
          ctx.stroke();
        }

        // Clean uniform leveling imprint ring around bocín
        ctx.strokeStyle = 'rgba(124, 45, 18, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(BOX_CX, BOX_CY, 80, 42, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Label on top border
        ctx.fillStyle = '#f97316';
        ctx.font = '8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('• PLASTILINA DE MODELAR (FEDETEJO) •', BOX_CX, boxTop - 8);
      } else {
        // Traditional texture mud bumps
        ctx.fillStyle = 'rgba(40, 20, 10, 0.35)';
        ctx.beginPath();
        ctx.ellipse(BOX_CX - 40, BOX_CY - 20, 25, 12, 0.2, 0, Math.PI * 2);
        ctx.ellipse(BOX_CX + 50, BOX_CY + 30, 30, 15, -0.1, 0, Math.PI * 2);
        ctx.ellipse(BOX_CX - 30, BOX_CY + 40, 20, 10, 0.3, 0, Math.PI * 2);
        ctx.fill();

        // Label on top border
        ctx.fillStyle = '#ca8a04';
        ctx.font = '8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('• GREDA NATURAL BOYACENSE •', BOX_CX, boxTop - 8);
      }

      // 3. Central Steel Bocín Ring
      ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
      ctx.beginPath();
      ctx.ellipse(BOX_CX, BOX_CY + 4, BOCIN_RADIUS_X + 2, BOCIN_RADIUS_Y + 2, 0, 0, Math.PI * 2);
      ctx.fill();

      const steelGrad = ctx.createLinearGradient(
        BOX_CX - BOCIN_RADIUS_X,
        BOX_CY - BOCIN_RADIUS_Y,
        BOX_CX + BOCIN_RADIUS_X,
        BOX_CY + BOCIN_RADIUS_Y
      );
      steelGrad.addColorStop(0, '#94a3b8');
      steelGrad.addColorStop(0.3, '#f1f5f9');
      steelGrad.addColorStop(0.6, '#475569');
      steelGrad.addColorStop(1, '#1e293b');

      ctx.fillStyle = steelGrad;
      ctx.beginPath();
      ctx.ellipse(BOX_CX, BOX_CY, BOCIN_RADIUS_X, BOCIN_RADIUS_Y, 0, 0, Math.PI * 2);
      ctx.fill();

      const holeGrad = ctx.createRadialGradient(BOX_CX, BOX_CY, 2, BOX_CX, BOX_CY, BOCIN_INNER_X);
      holeGrad.addColorStop(0, '#1c1917');
      holeGrad.addColorStop(1, '#292524');
      ctx.fillStyle = holeGrad;
      ctx.beginPath();
      ctx.ellipse(BOX_CX, BOX_CY, BOCIN_INNER_X, BOCIN_INNER_Y, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(BOX_CX, BOX_CY - 1, BOCIN_RADIUS_X - 2, BOCIN_RADIUS_Y - 1, 0, Math.PI * 0.9, Math.PI * 2.1);
      ctx.stroke();

      // 4. Draw Mechas (Gunpowder Paper Triangles)
      mechas.forEach((mecha, idx) => {
        const rad = (mecha.angleDeg * Math.PI) / 180;
        const mx = BOX_CX + Math.cos(rad) * (BOCIN_RADIUS_X - 2);
        const my = BOX_CY + Math.sin(rad) * (BOCIN_RADIUS_Y - 2);

        if (mecha.isExploded) {
          ctx.fillStyle = '#171717';
          ctx.beginPath();
          ctx.ellipse(mx, my, 10, 6, rad, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ea580c';
          ctx.fillRect(mx - 1, my - 1, 3, 3);
        } else {
          ctx.save();
          ctx.translate(mx, my);
          ctx.rotate(rad + Math.PI / 2);

          // Paper triangle
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.moveTo(0, -10);
          ctx.lineTo(8, 6);
          ctx.lineTo(-8, 6);
          ctx.closePath();
          ctx.fill();

          // Gunpowder core / colored rim
          ctx.fillStyle = idx % 2 === 0 ? '#dc2626' : '#eab308';
          ctx.beginPath();
          ctx.moveTo(0, -5);
          ctx.lineTo(5, 5);
          ctx.lineTo(-5, 5);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.restore();
        }
      });

      // 5. Draw Resting Tejos from previous throws this round
      allRestTejos.forEach((tejo, idx) => {
        const tx = tejo.x;
        const ty = tejo.y;

        ctx.fillStyle = 'rgba(20, 10, 5, 0.5)';
        ctx.beginPath();
        ctx.ellipse(tx, ty + 3, 14, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        const puckGrad = ctx.createLinearGradient(tx - 12, ty - 12, tx + 12, ty + 12);
        puckGrad.addColorStop(0, '#94a3b8');
        puckGrad.addColorStop(0.5, '#475569');
        puckGrad.addColorStop(1, '#0f172a');
        ctx.fillStyle = puckGrad;

        ctx.beginPath();
        ctx.ellipse(tx, ty, 12, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = tejo.playerColor;
        ctx.beginPath();
        ctx.arc(tx, ty - 1, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = '7px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(idx + 1), tx, ty - 1);
      });

      // 6. Draw Foul Line (Línea de Falta / Tabla de Salida) at Bottom
      const foulLineY = 485;
      ctx.fillStyle = '#29180e';
      ctx.fillRect(BOX_CX - 150, foulLineY - 4, 300, 12);
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 2;
      ctx.strokeRect(BOX_CX - 150, foulLineY - 4, 300, 12);

      // Marks on foul line (Left, Center, Right)
      [-1, -0.5, 0, 0.5, 1].forEach((pos) => {
        const mx = BOX_CX + pos * 110;
        ctx.fillStyle = '#a16207';
        ctx.fillRect(mx - 1, foulLineY - 3, 2, 10);
      });

      // Active thrower standing position on the foul line
      const stanceX = currentAimParams?.stanceX ?? 0;
      const originX = BOX_CX + stanceX * 110;
      const originY = foulLineY;

      // Draw Player Footsteps / Stance Marker on foul line
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.beginPath();
      ctx.ellipse(originX - 7, originY + 2, 5, 8, 0, 0, Math.PI * 2);
      ctx.ellipse(originX + 7, originY + 2, 5, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Player Stance Marker Icon / Tejo in hand
      const isCurrentlyFlying = flightRef.current && flightRef.current.active;
      if (!isCurrentlyFlying) {
        // Heavy iron tejo ready in hand
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.ellipse(originX, originY - 6, 9, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = activePlayer.color;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = activePlayer.color;
        ctx.beginPath();
        ctx.arc(originX, originY - 6, 3, 0, Math.PI * 2);
        ctx.fill();

        // Stance Position Tag
        ctx.font = '8px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fef08a';
        ctx.fillText(
          stanceX < -0.15 ? '◄ POS IZQ' : stanceX > 0.15 ? 'POS DER ►' : 'POS CENTRO',
          originX,
          originY + 18
        );
      }

      // 7. MANUAL THROW AIMING TRIANGLE (Always shown when not in flight, even if Guía de Tiro is OFF!)
      if (!isCurrentlyFlying && currentAimParams) {
        const aimX = currentAimParams.aimX; // -1 to 1
        const elevation = currentAimParams.elevation; // 25 to 65

        // Calculate aim angle: -30 deg to +30 deg from vertical
        const aimAngle = aimX * 0.45; // in radians
        // Length of aiming triangle scales with elevation (from 32px to 54px)
        const triLength = 32 + ((elevation - 25) / 40) * 22;
        const triWidth = 14;

        ctx.save();
        ctx.translate(originX, originY - 12);
        ctx.rotate(aimAngle);

        // Pulsing glow for the manual triangle
        const pulse = 1 + Math.sin(Date.now() / 180) * 0.1;

        // Draw Directional Aiming Triangle / Wedge
        ctx.beginPath();
        ctx.moveTo(0, -triLength * pulse); // tip pointing toward court
        ctx.lineTo(triWidth, 0); // right wing
        ctx.lineTo(0, -triLength * 0.35); // inner notch
        ctx.lineTo(-triWidth, 0); // left wing
        ctx.closePath();

        // Shimmer gradient for triangle
        const triGrad = ctx.createLinearGradient(0, 0, 0, -triLength);
        triGrad.addColorStop(0, activePlayer.color);
        triGrad.addColorStop(0.7, '#f59e0b');
        triGrad.addColorStop(1, '#fef08a');
        ctx.fillStyle = triGrad;
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Central sightline notch
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -triLength * 0.35);
        ctx.lineTo(0, -triLength * pulse);
        ctx.stroke();

        // Elevation angle arc gauge
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.arc(0, 0, triLength * 0.7, -Math.PI * 0.65, -Math.PI * 0.35);
        ctx.stroke();
        ctx.setLineDash([]);

        // Elevation label floating near triangle
        ctx.font = '9px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
        ctx.shadowBlur = 4;
        ctx.fillText(`▲ ${elevation}°`, 0, -triLength * pulse - 6);

        ctx.restore();
      }

      // 8. FULL TRAJECTORY PREDICTION ARROW & IMPACT RETICLE (WHEN Guía de Tiro IS ON)
      if (!isCurrentlyFlying && currentAimParams && showAimGuide) {
        const powerFactor = currentAimParams.power / 100;
        const elevationNorm = (currentAimParams.elevation - 45) / 20;
        const spinOffset = currentAimParams.spin * 15;

        // Destination point on court
        const targetOffsetY = (0.82 - powerFactor) * 220 + elevationNorm * 60;
        const targetOffsetX = stanceX * 50 + currentAimParams.aimX * 160 + spinOffset;
        const destX = BOX_CX + targetOffsetX;
        const destY = BOX_CY + targetOffsetY;

        // Check distance to Bocín
        const dxCenter = destX - BOX_CX;
        const dyCenter = (destY - BOX_CY) * (BOCIN_RADIUS_X / BOCIN_RADIUS_Y);
        const distToBocinCenter = Math.sqrt(dxCenter * dxCenter + dyCenter * dyCenter);
        const distFromRimPx = Math.max(0, distToBocinCenter - BOCIN_RADIUS_X);
        const estDistanceMm = Math.round(distFromRimPx * 2.5);

        // Check if aiming at any unexploded mecha
        let aimingAtMecha = false;
        mechas.forEach((m) => {
          if (!m.isExploded) {
            const rad = (m.angleDeg * Math.PI) / 180;
            const mx = BOX_CX + Math.cos(rad) * (BOCIN_RADIUS_X - 2);
            const my = BOX_CY + Math.sin(rad) * (BOCIN_RADIUS_Y - 2);
            const dmx = destX - mx;
            const dmy = (destY - my) * (BOCIN_RADIUS_X / BOCIN_RADIUS_Y);
            if (Math.hypot(dmx, dmy) < 24) {
              aimingAtMecha = true;
            }
          }
        });

        const isBullseye = distToBocinCenter < BOCIN_INNER_X - 2;
        const isInsideClay = destX >= boxLeft && destX <= boxRight && destY >= boxTop && destY <= boxBottom;

        let guideColor = '#f59e0b';
        let statusText = `📍 GREDA (~${estDistanceMm}mm)`;

        if (aimingAtMecha && isBullseye) {
          guideColor = '#fbbf24';
          statusText = '🔥 ¡MOÑONA! (BOCÍN + MECHA)';
        } else if (aimingAtMecha) {
          guideColor = '#ef4444';
          statusText = '💥 ¡DETONACIÓN DE MECHA!';
        } else if (isBullseye) {
          guideColor = '#10b981';
          statusText = '🎯 ¡EMBOCINADA LIMPIA!';
        } else if (!isInsideClay) {
          if (destY > boxBottom) {
            guideColor = '#ea580c';
            statusText = '⚠️ TIRO CORTO';
          } else {
            guideColor = '#ef4444';
            statusText = '⚠️ TIRO PASADO';
          }
        }

        // Draw Parabolic Dotted Arc
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = guideColor;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);

        const arcSteps = 24;
        for (let i = 0; i <= arcSteps; i++) {
          const stepT = i / arcSteps;
          const px = originX + (destX - originX) * stepT;
          const pyBase = originY + (destY - originY) * stepT;
          const pArcH = 140 * Math.sin(stepT * Math.PI);
          const py = pyBase - pArcH;

          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();

        // Draw Ground Direction Arrow Line
        ctx.save();
        ctx.strokeStyle = guideColor;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(destX, destY);
        ctx.stroke();

        // Chevrons along line
        const arrowAngle = Math.atan2(destY - originY, destX - originX);
        const timeOffset = (Date.now() / 250) % 1;
        ctx.fillStyle = guideColor;
        for (let k = 1; k <= 3; k++) {
          const chevronT = (k / 4 + timeOffset) % 1;
          const cx = originX + (destX - originX) * chevronT;
          const cy = originY + (destY - originY) * chevronT;

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(arrowAngle);
          ctx.beginPath();
          ctx.moveTo(-6, -4);
          ctx.lineTo(2, 0);
          ctx.lineTo(-6, 4);
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.restore();
        }

        // Arrow Head at destination
        ctx.save();
        ctx.translate(destX, destY);
        ctx.rotate(arrowAngle);
        ctx.fillStyle = guideColor;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-12, -7);
        ctx.lineTo(-8, 0);
        ctx.lineTo(-12, 7);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Draw Landing Target Reticle
        const reticlePulse = 1 + Math.sin(Date.now() / 150) * 0.15;
        ctx.save();
        ctx.translate(destX, destY);

        ctx.strokeStyle = guideColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 13 * reticlePulse, 7.5 * reticlePulse, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-16 * reticlePulse, 0);
        ctx.lineTo(-7 * reticlePulse, 0);
        ctx.moveTo(7 * reticlePulse, 0);
        ctx.lineTo(16 * reticlePulse, 0);
        ctx.moveTo(0, -9 * reticlePulse);
        ctx.lineTo(0, -4 * reticlePulse);
        ctx.moveTo(0, 4 * reticlePulse);
        ctx.lineTo(0, 9 * reticlePulse);
        ctx.stroke();

        // Target Status Pill
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        const textMetrics = ctx.measureText(statusText);
        const padX = 6;
        ctx.fillRect(-textMetrics.width / 2 - padX, -16 - 13, textMetrics.width + padX * 2, 15);
        ctx.strokeStyle = guideColor;
        ctx.lineWidth = 1;
        ctx.strokeRect(-textMetrics.width / 2 - padX, -16 - 13, textMetrics.width + padX * 2, 15);

        ctx.fillStyle = guideColor;
        ctx.fillText(statusText, 0, -17);

        ctx.restore();
        ctx.restore();
      }

      // 9. Flight Simulation Update & Draw
      if (flightRef.current && flightRef.current.active) {
        const flight = flightRef.current;

        flight.progress += 0.022;
        flight.rotAngle += 0.3 + flight.spin;

        const t = flight.progress;
        if (t <= 1) {
          const curX = flight.x + (flight.targetX - flight.x) * t;
          const baseY = flight.y + (flight.targetY - flight.y) * t;
          const arcH = 140 * Math.sin(t * Math.PI);
          const curY = baseY - arcH;

          const shadowAlpha = 0.2 + t * 0.45;
          const shadowSize = 8 + (1 - arcH / 140) * 8;
          ctx.fillStyle = `rgba(0, 0, 0, ${shadowAlpha})`;
          ctx.beginPath();
          ctx.ellipse(curX, baseY, shadowSize, shadowSize * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.save();
          ctx.translate(curX, curY);
          ctx.rotate(flight.rotAngle);

          const scale = 1.4 - t * 0.4;
          ctx.scale(scale, scale);

          const puckGrad = ctx.createLinearGradient(-14, -14, 14, 14);
          puckGrad.addColorStop(0, '#e2e8f0');
          puckGrad.addColorStop(0.4, '#64748b');
          puckGrad.addColorStop(0.8, '#1e293b');
          puckGrad.addColorStop(1, '#090d16');

          ctx.fillStyle = puckGrad;
          ctx.beginPath();
          ctx.ellipse(0, 0, 14, 10, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#f8fafc';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = activePlayer.color;
          ctx.beginPath();
          ctx.arc(0, 0, 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        } else {
          flight.active = false;
          const finalX = flight.targetX;
          const finalY = flight.targetY;

          const dxCenter = finalX - BOX_CX;
          const dyCenter = (finalY - BOX_CY) * (BOCIN_RADIUS_X / BOCIN_RADIUS_Y);
          const distToBocinCenter = Math.sqrt(dxCenter * dxCenter + dyCenter * dyCenter);

          const isEmbocinada = distToBocinCenter < BOCIN_INNER_X - 4;

          // GUARANTEED & SATISFYING MECHA DETONATION
          let hitMecha = false;
          let hitMechaId: number | null = null;
          mechas.forEach((mecha) => {
            if (!mecha.isExploded) {
              const rad = (mecha.angleDeg * Math.PI) / 180;
              const mx = BOX_CX + Math.cos(rad) * (BOCIN_RADIUS_X - 2);
              const my = BOX_CY + Math.sin(rad) * (BOCIN_RADIUS_Y - 2);

              // Elliptical distance taking 2.5D perspective into account
              const dmx = finalX - mx;
              const dmy = (finalY - my) * (BOCIN_RADIUS_X / BOCIN_RADIUS_Y);
              const distToMecha = Math.hypot(dmx, dmy);

              // Generous collision detection so direct or glancing hits reliably detonate!
              if (distToMecha < 24 && !hitMecha) {
                hitMecha = true;
                hitMechaId = mecha.id;
                spawnExplosionParticles(mx, my);
              }
            }
          });

          const isBocinHit = Math.abs(distToBocinCenter - BOCIN_RADIUS_X) < 14;

          let scoreType: ScoreType = 'NADA';
          let points = 0;

          if (isEmbocinada && hitMecha) {
            scoreType = 'MONONA';
            points = 9;
            soundEngine.playMechaExplosion();
            soundEngine.playMononaFanfare();
            setIsScreenShaking(true);
            setIsScreenFlashing(true);
            setTimeout(() => setIsScreenFlashing(false), 200);
            setTimeout(() => setIsScreenShaking(false), 550);
          } else if (isEmbocinada) {
            scoreType = 'EMBOCINADA';
            points = 6;
            soundEngine.playBocinClink();
          } else if (hitMecha) {
            scoreType = 'MECHA';
            points = 3;
            soundEngine.playMechaExplosion();
            setIsScreenShaking(true);
            setIsScreenFlashing(true);
            setTimeout(() => setIsScreenFlashing(false), 150);
            setTimeout(() => setIsScreenShaking(false), 450);
          } else if (isBocinHit) {
            soundEngine.playBocinClink();
          } else {
            soundEngine.playClayThud();
            spawnClayParticles(finalX, finalY);
          }

          const distFromRimPx = Math.max(0, distToBocinCenter - BOCIN_RADIUS_X);
          const distanceMm = Math.round(distFromRimPx * 2.5);

          onThrowComplete({
            scoreType,
            points,
            distanceMm,
            hitMecha,
            hitMechaId,
            isEmbocinada,
            restX: finalX,
            restY: finalY,
          });
        }
      }

      // 10. Update & Render Explosion & Splatter Particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        if (p.type === 'spark') {
          p.vy += 0.25;
          p.alpha = 1 - p.life / p.maxLife;
        } else if (p.type === 'smoke') {
          p.size += 0.22;
          p.alpha = 0.85 * (1 - p.life / p.maxLife);
        } else if (p.type === 'clay') {
          p.vy += 0.3;
          p.alpha = 1 - p.life / p.maxLife;
        } else if (p.type === 'shockwave') {
          p.size += 4.5;
          p.alpha = 1 - p.life / p.maxLife;
        }

        if (p.life >= p.maxLife || p.alpha <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);

        if (p.type === 'shockwave') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      ctx.restore();

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      isRunning = false;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [
    bgLoaded,
    allRestTejos,
    mechas,
    onThrowComplete,
    activePlayer,
    currentAimParams,
    showAimGuide,
    spawnExplosionParticles,
    spawnClayParticles,
  ]);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl bg-stone-900 border-2 border-stone-700 shadow-2xl ${
        isScreenShaking ? 'animate-shake' : ''
      }`}
    >
      {/* 16-Bit CRT Scanlines Overlay */}
      <div className="absolute inset-0 crt-overlay z-10 pointer-events-none opacity-40"></div>
      <div className="absolute inset-0 crt-bloom z-10 pointer-events-none"></div>

      {/* Screen Gunpowder Flash */}
      {isScreenFlashing && (
        <div className="absolute inset-0 bg-amber-100/40 z-30 pointer-events-none transition-opacity duration-150"></div>
      )}

      {/* Main Game Canvas with click-to-position on foul line */}
      <canvas
        ref={canvasRef}
        width={800}
        height={500}
        onClick={handleCanvasClick}
        className="w-full h-auto block select-none cursor-crosshair aspect-16/10"
        title="Haz clic en la línea inferior para posicionar tu lanzador"
      />

      {/* Retro Score Event Pop-up Banner */}
      {roundScoreEvent && (
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div
            className={`px-6 py-3 rounded-lg border-2 text-center shadow-2xl backdrop-blur-sm animate-bounce ${
              roundScoreEvent.scoreType === 'MONONA'
                ? 'bg-amber-500/95 border-amber-200 text-stone-950 font-pixel ring-4 ring-amber-300/50'
                : roundScoreEvent.scoreType === 'EMBOCINADA'
                ? 'bg-blue-600/90 border-blue-200 text-white font-pixel'
                : roundScoreEvent.scoreType === 'MECHA'
                ? 'bg-red-600/95 border-red-200 text-white font-pixel ring-4 ring-red-400/50'
                : 'bg-emerald-700/90 border-emerald-200 text-white font-pixel'
            }`}
          >
            <div className="text-xl md:text-2xl font-bold tracking-wider drop-shadow-md">
              {roundScoreEvent.text}
            </div>
            {roundScoreEvent.points > 0 && (
              <div className="text-sm md:text-base font-retro tracking-widest mt-1 text-amber-200">
                +{roundScoreEvent.points} PUNTOS
              </div>
            )}
          </div>
        </div>
      )}

      {/* Top-Left Material Badge & Fast Toggle */}
      <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            soundEngine.playMenuBeep();
            onToggleMaterial?.();
          }}
          className={`px-2.5 py-1 rounded-md text-[10px] font-pixel border shadow flex items-center gap-1.5 transition cursor-pointer active:scale-95 ${
            material === 'MODELING_CLAY'
              ? 'bg-orange-950/90 border-orange-500 text-orange-200 hover:bg-orange-900/90'
              : 'bg-amber-950/90 border-amber-500 text-amber-200 hover:bg-amber-900/90'
          }`}
          title="Alternar superficie: Greda Tradicional (Águila) ↔ Plastilina de Modelar (Club Colombia)"
        >
          <span>{material === 'MODELING_CLAY' ? '🟠' : '🟤'}</span>
          <span>{material === 'MODELING_CLAY' ? 'PLASTILINA' : 'GREDA'}</span>
          <span className="text-[8px] bg-stone-900/90 px-1 py-0.5 rounded text-stone-300 font-retro">
            {material === 'MODELING_CLAY' ? '🍺 CLUB COLOMBIA' : '🍺 ÁGUILA'}
          </span>
        </button>
      </div>

      {/* Top-Right Mecha Status & Manual Fresh Mechas Button */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
        <div className="flex items-center gap-1.5 bg-stone-950/85 backdrop-blur-xs border border-stone-700 px-2.5 py-1 rounded text-[11px] font-pixel text-stone-300 shadow">
          <span className="text-amber-400">MECHAS:</span>
          {mechas.map((m) => (
            <span
              key={m.id}
              title={m.isExploded ? 'Mecha explotada' : 'Mecha armada en bocín'}
              className={`inline-block w-2.5 h-2.5 rounded-xs transition-colors duration-200 ${
                m.isExploded
                  ? 'bg-stone-800 border border-stone-600'
                  : 'bg-red-500 border border-amber-300 animate-pulse'
              }`}
            />
          ))}
        </div>
        {onResetMechas && (
          <button
            type="button"
            onClick={onResetMechas}
            className="px-2.5 py-1 bg-amber-600/90 hover:bg-amber-500 text-stone-950 font-pixel text-[10px] rounded border border-amber-300 shadow cursor-pointer transition active:scale-95 flex items-center gap-1 font-bold"
            title="Armar 4 mechas frescas nuevas en el bocín"
          >
            <span>🧨</span>
            <span>NUEVAS MECHAS</span>
          </button>
        )}
      </div>

      {/* On-canvas Status HUD */}
      <div className="absolute bottom-3 left-4 z-20 pointer-events-none flex items-center gap-3 bg-stone-950/85 px-3 py-1.5 rounded-lg border border-stone-700 text-xs text-stone-200 font-pixel">
        <span
          className="w-2.5 h-2.5 rounded-full inline-block"
          style={{ backgroundColor: activePlayer.color }}
        ></span>
        <span>TURNO: {activePlayer.name.toUpperCase()}</span>
      </div>

      <div className="absolute bottom-3 right-4 z-20 pointer-events-none hidden sm:flex items-center gap-2 bg-stone-950/85 px-3 py-1.5 rounded-lg border border-stone-700 text-xs text-amber-300 font-retro">
        <span>▲ MIRA MANUAL ACTIVA · HAZ CLIC EN LA LÍNEA PARA CAMBIAR POSICIÓN</span>
      </div>
    </div>
  );
};
