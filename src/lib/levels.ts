import type { Level } from './types';

export const levels: Level[] = [
  {
    id: 1,
    name: 'Level 1: The First Step',
    description: 'Guide the bot to the green square. Use the "Move Forward" block to reach the goal.',
    gridSize: { width: 5, height: 1 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 2, y: 0 },
    availableBlocks: ['MOVE_FORWARD'],
    library: [
      {
        title: 'Move Forward',
        code: 'The bot moves one step in the direction it is facing.'
      }
    ]
  },
  {
    id: 2,
    name: 'Level 2: Making a Turn',
    description: 'Sometimes you need to change direction. Use "Turn Left" and "Move Forward" to navigate the corner.',
    gridSize: { width: 3, height: 3 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 2, y: 2 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT'],
    library: [
       {
        title: 'Turn Left / Right',
        code: 'The bot rotates 90 degrees on the spot without moving.'
      }
    ]
  },
  {
    id: 3,
    name: 'Level 3: Loop the Loop',
    description: 'Repetitive tasks can be simplified with loops. Use the "Loop" blocks to repeat actions.',
    gridSize: { width: 6, height: 1 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 5, y: 0 },
    availableBlocks: ['MOVE_FORWARD', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Loops',
        code: 'Place blocks between "Loop Start" and "Loop End" to repeat them. Set the number of repetitions on the "Loop Start" block.'
      }
    ]
  },
];
