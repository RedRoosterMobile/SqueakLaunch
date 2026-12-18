// Built-in levels, in order of difficulty.
import level1 from './level1.json';
import level2 from './level2.json';
import level3 from './level3.json';
import level4 from './level4.json';
import level5 from './level5.json';
import level6 from './level6.json';
import level7 from './level7.json';
import level8 from './level8.json';
import level9 from './level9.json';

export const BUILTIN_LEVELS = [level1, level2, level3, level4, level5, level6, level7, level8, level9];

/** Optional coaching text shown under the board (UI only, not part of the level format). */
export const BUILTIN_HINTS = [
  'Tutorial: select ▲ (key 1) and click a tile in the rocket\'s column on the mouse\'s path, then press Start (Space).',
  'Both mice end up on the same outer loop — a single set of arrows can guide them both through the maze.',
  'The cat patrols the right side. The obvious shortcut runs straight into it — find a safer route.',
  'Arrows steer cats too. That side pocket looks like a lovely spot for a cat nap.',
  'A familiar maze — but something is prowling inside. Pin it down before it follows your arrows home.',
  'Three mice, two cats, two rockets. Keep the hunters busy and the lanes clear.',
  'Two mice can share a turn even when they approach it from opposite directions.',
  'Watch the cats on both loops. A blocked arrow makes a creature turn clockwise.',
  'Six mice need a way in. Can you turn both cats back before they reach the crossings?',
];
