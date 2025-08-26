import type { Level } from './types';

export const levels: Level[] = [
  {
    id: 1,
    name: 'Langkah Pertama',
    description: 'Pandu bot ke kotak hijau. Gunakan blok "Maju" untuk mencapai tujuan.',
    gridSize: { width: 5, height: 1 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 4, y: 0 },
    availableBlocks: ['MOVE_FORWARD'],
    library: [
      {
        title: 'Maju',
        code: 'Bot bergerak satu langkah ke arah yang dihadapinya.'
      }
    ],
    optimalSteps: 4,
  },
  {
    id: 2,
    name: 'Berbelok',
    description: 'Terkadang Anda perlu mengubah arah. Gunakan "Belok Kiri" dan "Maju" untuk menavigasi tikungan.',
    gridSize: { width: 3, height: 3 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 2, y: 2 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT'],
    library: [
       {
        title: 'Belok Kiri / Kanan',
        code: 'Bot berputar 90 derajat di tempat tanpa bergerak.'
      }
    ],
    optimalSteps: 6,
  },
  {
    id: 3,
    name: 'Mengulang-ulang',
    description: 'Tugas yang berulang dapat disederhanakan dengan loop. Gunakan blok "Loop" untuk mengulangi tindakan.',
    gridSize: { width: 6, height: 1 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 5, y: 0 },
    availableBlocks: ['MOVE_FORWARD', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Loop',
        code: 'Tempatkan blok di antara "Mulai Loop" dan "Akhiri Loop" untuk mengulanginya. Atur jumlah pengulangan pada blok "Mulai Loop".'
      }
    ],
    optimalSteps: 3, // LOOP_START, MOVE_FORWARD, LOOP_END
  },
  {
    id: 4,
    name: 'Zigzag dengan Rintangan',
    description: 'Navigasi pola zigzag sederhana. Gabungkan belokan dan gerakan untuk mencapai tujuan, tapi hindari rintangan!',
    gridSize: { width: 4, height: 3 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 0, y: 2 },
    obstacles: [{ x: 1, y: 1 }],
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT'],
    library: [
      {
        title: 'Maju',
        code: 'Bot bergerak satu langkah ke arah yang dihadapinya.'
      },
      {
        title: 'Belok Kiri / Kanan',
        code: 'Bot berputar 90 derajat di tempat tanpa bergerak.'
      }
    ],
    optimalSteps: 8,
  },
  {
    id: 5,
    name: 'Tarian Kotak',
    description: 'Gunakan loop untuk bergerak dalam bentuk kotak dan kembali ke awal.',
    gridSize: { width: 4, height: 4 },
    start: { pos: { x: 1, y: 1 }, dir: 'RIGHT' },
    goal: { x: 1, y: 1 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_RIGHT', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Loop',
        code: 'Gabungkan loop dengan belokan untuk membuat pola geometris.'
      }
    ],
    optimalSteps: 4, // LOOP_START, MOVE_FORWARD, TURN_RIGHT, LOOP_END (iterasi 4x)
  },
  {
    id: 6,
    name: 'Lintasan Rintangan',
    description: 'Navigasi di sekitar rintangan untuk mencapai tujuan.',
    gridSize: { width: 5, height: 5 },
    start: { pos: { x: 0, y: 2 }, dir: 'RIGHT' },
    goal: { x: 4, y: 2 },
    obstacles: [{ x: 2, y: 1 }, { x: 2, y: 2 }, { x: 2, y: 3 }],
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT'],
    library: [
      {
        title: 'Perencanaan yang cermat',
        code: 'Rencanakan gerakan Anda untuk menghindari rintangan dan keluar batas.'
      }
    ],
    optimalSteps: 8,
  },
  {
    id: 7,
    name: 'Tangga Berulang',
    description: 'Gunakan loop untuk membuat pola tangga. Kunci untuk level ini adalah menemukan urutan blok yang benar untuk membuat satu "anak tangga", lalu ulangi menggunakan loop.',
    gridSize: { width: 6, height: 6 },
    start: { pos: { x: 0, y: 5 }, dir: 'UP' },
    goal: { x: 5, y: 0 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Loop Kompleks',
        code: 'Urutan gerakan dan belokan di dalam loop dapat membuat jalur yang kompleks. Pola untuk satu anak tangga adalah: Maju, Belok Kanan, Maju, Belok Kiri.'
      }
    ],
    optimalSteps: 6, // LOOP_START, FWD, RIGHT, FWD, LEFT, LOOP_END (iterasi 5x)
  },
  {
    id: 8,
    name: 'Labirin',
    description: 'Labirin sederhana untuk menguji keterampilan mencari jalan Anda. Hindari jalan buntu!',
    gridSize: { width: 7, height: 7 },
    start: { pos: { x: 1, y: 1 }, dir: 'RIGHT' },
    goal: { x: 5, y: 5 },
    obstacles: [
        {x: 0, y: 3}, {x: 1, y: 3}, {x: 2, y: 3}, {x: 3, y: 3},
        {x: 3, y: 1}, {x: 3, y: 2},
        {x: 5, y: 0}, {x: 5, y: 1}, {x: 5, y: 2}, {x: 5, y: 3}, {x: 5, y: 4},
    ],
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT'],
    library: [
       {
        title: 'Memecahkan Labirin',
        code: 'Ikuti jalan dengan hati-hati. Tidak semua rute menuju tujuan.'
      }
    ],
    optimalSteps: 12,
  },
  {
    id: 9,
    name: 'Labirin Berulang',
    description: 'Labirin ini memiliki pola berulang. Bisakah Anda menyelesaikannya dengan loop?',
    gridSize: { width: 8, height: 5 },
    start: { pos: { x: 0, y: 2 }, dir: 'RIGHT' },
    goal: { x: 7, y: 2 },
    obstacles: [
      { x: 1, y: 1 }, { x: 1, y: 3 },
      { x: 3, y: 1 }, { x: 3, y: 3 },
      { x: 5, y: 1 }, { x: 5, y: 3 },
    ],
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Pengenalan Pola',
        code: 'Identifikasi bagian labirin yang berulang dan ulangi bagian tersebut.'
      }
    ],
    optimalSteps: 7,
  },
  {
    id: 10,
    name: 'Tantangan Terakhir',
    description: 'Gabungkan semua yang telah Anda pelajari untuk menyelesaikan teka-teki terakhir yang rumit ini.',
    gridSize: { width: 8, height: 8 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 7, y: 7 },
    obstacles: [
      // Jalur yang benar: (0,0)->(0,2)->(2,2)->(2,5)->(4,5)->(4,7)->(7,7)
      // Dinding Horizontal
      {x: 0, y: 1}, {x: 1, y: 1}, {x: 2, y: 1}, {x: 3, y: 1}, {x: 4, y: 1}, {x: 5, y: 1}, {x: 6, y: 1}, {x: 7, y: 1},
      {x: 0, y: 4}, {x: 1, y: 4}, {x: 2, y: 4}, {x: 3, y: 4}, {x: 4, y: 4}, {x: 5, y: 4}, {x: 6, y: 4},
      {x: 0, y: 6}, {x: 1, y: 6}, {x: 2, y: 6}, {x: 3, y: 6},
      
      // Dinding Vertikal
      {x: 1, y: 2}, {x: 1, y: 3},
      {x: 3, y: 2}, {x: 3, y: 3},
      {x: 5, y: 0}, {x: 5, y: 2}, {x: 5, y: 3}, {x: 5, y: 5}, {x: 5, y: 6},
      {x: 7, y: 0}, {x: 7, y: 2}, {x: 7, y: 3}, {x: 7, y: 4}, {x: 7, y: 5}, {x: 7, y: 6}
    ],
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Programmer Ahli',
        code: 'Gunakan loop dan perencanaan yang cermat untuk membuat solusi yang paling efisien.'
      }
    ],
    optimalSteps: 22
  }
];
