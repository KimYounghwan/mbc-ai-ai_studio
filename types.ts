
export enum VideoLength {
  SHORT = 'SHORT', // 15-60s
  LONG = 'LONG',   // 3-10m
}

export enum TargetGender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  ALL = 'ALL',
}

export enum TargetAge {
  TEENS = '10s',
  TWENTIES = '20s',
  THIRTIES = '30s',
  FORTIES = '40s',
  FIFTIES_PLUS = '50s+',
}

export interface PlanningState {
  length: VideoLength;
  gender: TargetGender;
  age: TargetAge;
  topic: string;
}

export interface Scene {
  id: string;
  text: string;
  duration: number; // in seconds
  imagePrompt?: string;
  imageUrl?: string;
  audioUrl?: string;
}

export interface ScriptState {
  style: string;
  sceneCount: number;
  scenes: Scene[];
}

export interface ImageryState {
  aspectRatio: string;
}

export interface AudioState {
  voicePreset: string;
  speed: number;
  bgmVolume: number;
  bgmSelected?: string;
}

export interface FinalState {
  subtitlesEnabled: boolean;
  maxCharsPerLine: number;
  position: 'top' | 'middle' | 'bottom';
  style: string;
}

export interface GlobalAppState {
  currentStep: number;
  planning: PlanningState;
  script: ScriptState;
  imagery: ImageryState;
  audio: AudioState;
  finalize: FinalState;
}
