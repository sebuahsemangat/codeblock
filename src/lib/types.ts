export type BlockType =
  | 'MOVE_FORWARD'
  | 'TURN_LEFT'
  | 'TURN_RIGHT'
  | 'LOOP_START'
  | 'LOOP_END';

export interface CodeBlock {
  id: string;
  type: BlockType;
  iterations?: number;
}

export interface Position {
  x: number;
  y: number;
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface CharacterState {
  pos: Position;
  dir: Direction;
}

export interface Level {
  id: number;
  name: string;
  description: string;
  gridSize: { width: number; height: number };
  start: CharacterState;
  goal: Position;
  obstacles?: Position[];
  availableBlocks: BlockType[];
  library: {
    title: string;
    code: string;
  }[];
  optimalSteps: number;
}

export interface ExecutionResult {
  path: CharacterState[];
  finalState: CharacterState;
  success: boolean;
  error: string | null;
  steps: number;
}
