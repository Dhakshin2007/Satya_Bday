export interface Roast {
  id: number;
  text: string;
}

export interface Stat {
  label: string;
  value: string;
  color: string;
}

export interface GameConfig {
  gravity: number;
  jumpStrength: number;
  speed: number;
  pipeGap: number;
  pipeInterval: number;
}

export enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER'
}