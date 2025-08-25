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
  {
    id: 4,
    name: 'Level 4: Zigzag',
    description: 'Navigate a simple zigzag pattern. Combine turns and moves to reach the goal.',
    gridSize: { width: 4, height: 3 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 0, y: 2 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT'],
    library: [
      {
        title: 'Move Forward',
        code: 'The bot moves one step in the direction it is facing.'
      },
      {
        title: 'Turn Left / Right',
        code: 'The bot rotates 90 degrees on the spot without moving.'
      }
    ]
  },
  {
    id: 5,
    name: 'Level 5: The Square Dance',
    description: 'Use a loop to move in a square and return to the start.',
    gridSize: { width: 4, height: 4 },
    start: { pos: { x: 1, y: 1 }, dir: 'RIGHT' },
    goal: { x: 1, y: 1 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_RIGHT', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Loops',
        code: 'Combine loops with turns to create geometric patterns.'
      }
    ]
  },
  {
    id: 6,
    name: 'Level 6: Obstacle Course',
    description: 'Navigate around the empty spaces to reach the goal.',
    gridSize: { width: 5, height: 5 },
    start: { pos: { x: 0, y: 2 }, dir: 'RIGHT' },
    goal: { x: 4, y: 2 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT'],
    library: [
      {
        title: 'Careful planning',
        code: 'Plan your moves to avoid going out of bounds. There is no path in the center.'
      }
    ]
  },
  {
    id: 7,
    name: 'Level 7: Looping Stairs',
    description: 'Use loops to create a staircase pattern.',
    gridSize: { width: 6, height: 6 },
    start: { pos: { x: 0, y: 5 }, dir: 'UP' },
    goal: { x: 5, y: 0 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Complex Loops',
        code: 'A sequence of moves and turns inside a loop can create complex paths.'
      }
    ]
  },
  {
    id: 8,
    name: 'Level 8: The Maze',
    description: 'A simple maze to test your pathfinding skills.',
    gridSize: { width: 7, height: 7 },
    start: { pos: { x: 1, y: 1 }, dir: 'RIGHT' },
    goal: { x: 5, y: 5 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT'],
    library: [
       {
        title: 'Maze Solving',
        code: 'Follow the path carefully. Not all routes lead to the goal.'
      }
    ]
  },
  {
    id: 9,
    name: 'Level 9: Looping Maze',
    description: 'This maze has a repeating pattern. Can you solve it with a loop?',
    gridSize: { width: 8, height: 5 },
    start: { pos: { x: 0, y: 2 }, dir: 'RIGHT' },
    goal: { x: 7, y: 2 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Pattern Recognition',
        code: 'Identify the repeating section of the maze and loop through it.'
      }
    ]
  },
  {
    id: 10,
    name: 'Level 10: The Final Challenge',
    description: 'Combine everything you have learned to solve this final puzzle.',
    gridSize: { width: 8, height: 8 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 7, y: 7 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Master Programmer',
        code: 'Use loops and conditional logic to create the most efficient solution.'
      }
    ]
  }
];
