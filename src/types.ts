/**
 * Super Tejo SNES - Type Definitions
 */

export type GameMode = 'SOLO_PRACTICE' | 'VS_CPU' | 'PASS_AND_PLAY' | 'TOURNAMENT';

export type TargetMaterial = 'GREDA_TRADICIONAL' | 'MODELING_CLAY';

export type CpuDifficulty = 'NOVICE' | 'AMATEUR' | 'MASTER';

export type GamePhase = 
  | 'TITLE_MENU'
  | 'MODE_SELECT'
  | 'MATCH_SETUP'
  | 'AIMING'
  | 'POWERING'
  | 'IN_FLIGHT'
  | 'ROUND_RESOLVE'
  | 'ROUND_SUMMARY'
  | 'MATCH_OVER'
  | 'LEATHER_BOARD'
  | 'RULES_MODAL';

export type ScoreType = 'MANO' | 'MECHA' | 'EMBOCINADA' | 'MONONA' | 'NADA';

export interface Player {
  id: string;
  name: string;
  avatar: string;
  color: string;
  isCpu: boolean;
  cpuDifficulty?: CpuDifficulty;
  score: number;
  mechasHit: number;
  bocinesHit: number;
  mononasHit: number;
  manosWon: number;
  totalThrows: number;
}

export interface ThrowParams {
  stanceX?: number; // -1 (far left of foul line) to 1 (far right), 0 is center
  aimX: number; // -1 (far left angle) to 1 (far right angle), 0 is straight
  elevation: number; // 25 to 65 degrees
  power: number; // 0 to 100%
  spin: number; // -1 (left curve) to 1 (right curve)
}

export interface RestTejo {
  playerId: string;
  playerColor: string;
  playerName: string;
  x: number; // relative to clay box (-100 to 100)
  y: number; // relative to clay box (-100 to 100)
  distanceToBocin: number; // distance in millimeters/pixels to bocín rim
  isInsideBocin: boolean;
  hitMechaIndex: number | null; // which mecha was exploded, if any
  scoreType: ScoreType;
  pointsEarned: number;
  throwOrder: number;
}

export interface MechaState {
  id: number;
  angleDeg: number; // 0, 90, 180, 270
  isExploded: boolean;
  x: number;
  y: number;
}

export const createFreshMechas = (): MechaState[] => [
  { id: 0, angleDeg: 90, isExploded: false, x: 0, y: 0 }, // Top
  { id: 1, angleDeg: 270, isExploded: false, x: 0, y: 0 }, // Bottom
  { id: 2, angleDeg: 180, isExploded: false, x: 0, y: 0 }, // Left
  { id: 3, angleDeg: 0, isExploded: false, x: 0, y: 0 }, // Right
];

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  department: string;
  title: string;
  score: number;
  mechas: number;
  mononas: number;
  bocines: number;
  accuracy: number;
  date: string;
  gameMode: string;
}

export interface RoundScoreDetail {
  roundNumber: number;
  throws: {
    playerId: string;
    scoreType: ScoreType;
    points: number;
    distanceMm: number;
  }[];
  winnerId: string | null;
  winnerScore: number;
  description: string;
}
