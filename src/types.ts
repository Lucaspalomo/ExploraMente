
export enum ModuleType {
  MATH = 'MATH',
  PHYSICS = 'PHYSICS',
  ASTRONOMY = 'ASTRONOMY',
  CODING = 'CODING'
}

export interface SimulationParams {
  id: string;
  name: string;
  category: ModuleType;
  description: string;
}

export interface UserProgress {
  userId: string;
  completedModules: string[];
  currentModule: string;
  score: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
