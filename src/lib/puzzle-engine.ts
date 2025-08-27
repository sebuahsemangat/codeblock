import type { CodeBlock, Level, CharacterState, ExecutionResult } from './types';

export function executeCode(
  blocks: CodeBlock[],
  level: Level
): ExecutionResult {
  let state: CharacterState = { ...level.start };
  const path: CharacterState[] = [{ ...state }];
  let error: string | null = null;
  let steps = 0;

  const moveForward = () => {
    let newPos = { ...state.pos };
    if (state.dir === 'UP') newPos.y -= 1;
    if (state.dir === 'DOWN') newPos.y += 1;
    if (state.dir === 'LEFT') newPos.x -= 1;
    if (state.dir === 'RIGHT') newPos.x += 1;
    
    if (
      newPos.x < 0 ||
      newPos.x >= level.gridSize.width ||
      newPos.y < 0 ||
      newPos.y >= level.gridSize.height
    ) {
      throw new Error("Bot keluar dari batas!");
    }

    if (level.obstacles?.some(o => o.x === newPos.x && o.y === newPos.y)) {
      state.pos = newPos; // Update position to show collision
      path.push({ ...state });
      throw new Error("Bot menabrak rintangan!");
    }
    
    state.pos = newPos;
    path.push({ ...state });
  };

  const turnLeft = () => {
    const dirMap = { UP: 'LEFT', LEFT: 'DOWN', DOWN: 'RIGHT', RIGHT: 'UP' };
    state.dir = dirMap[state.dir] as CharacterState['dir'];
    path.push({ ...state });
  };

  const turnRight = () => {
    const dirMap = { UP: 'RIGHT', RIGHT: 'DOWN', DOWN: 'LEFT', LEFT: 'UP' };
    state.dir = dirMap[state.dir] as CharacterState['dir'];
    path.push({ ...state });
  };

  const processBlock = (block: CodeBlock) => {
    steps++;
    switch (block.type) {
      case 'MOVE_FORWARD':
        moveForward();
        break;
      case 'TURN_LEFT':
        turnLeft();
        break;
      case 'TURN_RIGHT':
        turnRight();
        break;
    }
  };

  try {
    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      if (block.type === 'LOOP_START') {
        const loopStartIndex = i;
        let loopEndIndex = -1;
        let nestedLevel = 0;
        for (let j = i + 1; j < blocks.length; j++) {
            if (blocks[j].type === 'LOOP_START') nestedLevel++;
            if (blocks[j].type === 'LOOP_END') {
                if (nestedLevel === 0) {
                    loopEndIndex = j;
                    break;
                }
                nestedLevel--;
            }
        }

        if (loopEndIndex === -1) {
          throw new Error('Blok loop tidak cocok. Setiap "Mulai Ulang" membutuhkan "Selesai Ulang".');
        }

        const loopBody = blocks.slice(loopStartIndex + 1, loopEndIndex);
        const iterations = block.iterations || 1;
        for (let k = 0; k < iterations; k++) {
          loopBody.forEach(processBlock);
        }
        i = loopEndIndex;
      } else {
        processBlock(block);
      }
    }
  } catch (e: any) {
    error = e.message;
  }

  const success = !error && state.pos.x === level.goal.x && state.pos.y === level.goal.y;
  
  if (!error && !success) {
      error = "Bot tidak mencapai tujuan. Periksa logika Anda dan coba lagi.";
  }

  return { path, finalState: state, success, error, steps };
}
