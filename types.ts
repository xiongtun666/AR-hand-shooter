export interface Point {
  x: number;
  y: number;
}

export interface Enemy {
  id: string;
  x: number; // Screen normalized x (-1 to 1 for Three.js)
  y: number; // Screen normalized y
  z: number; // Depth
  speed: number;
  active: boolean;
}

export interface FloatingText {
  id: string;
  x: number; // Screen percentage (0-100)
  y: number; // Screen percentage
  text: string;
  color: string;
  life: number;
}

export enum GameState {
  MENU,
  PLAYING,
  GAME_OVER
}