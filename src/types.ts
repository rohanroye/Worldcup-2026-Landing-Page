/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Stadium {
  id: string;
  name: string;
  city: string;
  country: 'USA' | 'Canada' | 'Mexico';
  capacity: string;
  matchesCount: number;
  description: string;
  imageUrl: string;
  yearBuilt: string;
  landmark: string;
}

export interface HostNation {
  id: string;
  name: string;
  code: string;
  slogan: string;
  matchesAllocated: string;
  stadiumsCount: number;
  highlightStadium: string;
  historyText: string;
  cultureDescription: string;
  colors: {
    primary: string;
    accent: string;
    glow: string;
    gradient: string;
  };
  flagEmoji: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  daysRemaining: number;
  phase: string;
  title: string;
  description: string;
  highlight: string;
  type: 'milestone' | 'matchday' | 'ceremony';
}

export interface PlayerSpotlight {
  id: string;
  name: string;
  age: number;
  position: string;
  club: string;
  team: string; // Country name
  stats: { label: string; value: string }[];
  bio: string;
  imageUrl: string;
  status: 'Captain' | 'Rising Star' | 'Golden Boot Hunt';
}

export interface NationalTeam {
  id: string;
  name: string;
  code: string;
  confederation: 'UEFA' | 'CONMEBOL' | 'CONCACAF' | 'CAF' | 'AFC' | 'OFC';
  group: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L';
  seed: number;
  spotlightPlayer: string;
  rank: number;
  badgeColor: string;
  flagEmoji: string;
}

export interface BracketNode {
  id: string; // e.g., 'R32-M1', 'R16-M1', 'QF-M1', 'SF-M1', 'F-M1'
  round: 'Round of 32' | 'Round of 16' | 'Quarterfinal' | 'Semifinal' | 'Final';
  teamA?: NationalTeam;
  teamB?: NationalTeam;
  scoreA?: number;
  scoreB?: number;
  projectedWinner?: string;
  date: string;
  venue: string;
  isCompleted?: boolean;
}

export interface ChampionLegacy {
  year: number;
  host: string;
  winner: string;
  runnerUp: string;
  score: string;
  legendaryMoment: string;
  historicStar: string;
  legacyClipTitle: string;
}

export interface InteractiveFanPoll {
  question: string;
  options: {
    id: string;
    text: string;
    votes: number;
    color: string;
  }[];
}
