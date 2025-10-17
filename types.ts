
export enum GameState {
  SETUP = 'setup',
  LOADING = 'loading',
  PLAYING = 'playing',
  RESULTS = 'results',
}

export enum Difficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
}

export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface GameSettings {
  subjects: string[];
  difficulty: Difficulty;
  numQuestions: number;
}
