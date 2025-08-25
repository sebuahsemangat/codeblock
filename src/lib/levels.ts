import type { Level } from './types';

export const levels: Level[] = [
  {
    id: 1,
    name: 'Langkah Pertama',
    description: 'Pandu bot ke kotak hijau. Gunakan blok "Maju" untuk mencapai tujuan.',
    gridSize: { width: 5, height: 1 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 2, y: 0 },
    availableBlocks: ['MOVE_FORWARD'],
    library: [
      {
        title: 'Maju',
        code: 'Bot bergerak satu langkah ke arah yang dihadapinya.'
      }
    ]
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
    ]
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
    ]
  },
  {
    id: 4,
    name: 'Zigzag',
    description: 'Navigasi pola zigzag sederhana. Gabungkan belokan dan gerakan untuk mencapai tujuan.',
    gridSize: { width: 4, height: 3 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 0, y: 2 },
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
    ]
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
    ]
  },
  {
    id: 6,
    name: 'Lintasan Rintangan',
    description: 'Navigasi di sekitar ruang kosong untuk mencapai tujuan.',
    gridSize: { width: 5, height: 5 },
    start: { pos: { x: 0, y: 2 }, dir: 'RIGHT' },
    goal: { x: 4, y: 2 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT'],
    library: [
      {
        title: 'Perencanaan yang cermat',
        code: 'Rencanakan gerakan Anda untuk menghindari keluar batas. Tidak ada jalan di tengah.'
      }
    ]
  },
  {
    id: 7,
    name: 'Tangga Berulang',
    description: 'Gunakan loop untuk membuat pola tangga.',
    gridSize: { width: 6, height: 6 },
    start: { pos: { x: 0, y: 5 }, dir: 'UP' },
    goal: { x: 5, y: 0 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Loop Kompleks',
        code: 'Urutan gerakan dan belokan di dalam loop dapat membuat jalur yang kompleks.'
      }
    ]
  },
  {
    id: 8,
    name: 'Labirin',
    description: 'Labirin sederhana untuk menguji keterampilan mencari jalan Anda.',
    gridSize: { width: 7, height: 7 },
    start: { pos: { x: 1, y: 1 }, dir: 'RIGHT' },
    goal: { x: 5, y: 5 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT'],
    library: [
       {
        title: 'Memecahkan Labirin',
        code: 'Ikuti jalan dengan hati-hati. Tidak semua rute menuju tujuan.'
      }
    ]
  },
  {
    id: 9,
    name: 'Labirin Berulang',
    description: 'Labirin ini memiliki pola berulang. Bisakah Anda menyelesaikannya dengan loop?',
    gridSize: { width: 8, height: 5 },
    start: { pos: { x: 0, y: 2 }, dir: 'RIGHT' },
    goal: { x: 7, y: 2 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Pengenalan Pola',
        code: 'Identifikasi bagian labirin yang berulang dan ulangi bagian tersebut.'
      }
    ]
  },
  {
    id: 10,
    name: 'Tantangan Terakhir',
    description: 'Gabungkan semua yang telah Anda pelajari untuk menyelesaikan teka-teki terakhir ini.',
    gridSize: { width: 8, height: 8 },
    start: { pos: { x: 0, y: 0 }, dir: 'RIGHT' },
    goal: { x: 7, y: 7 },
    availableBlocks: ['MOVE_FORWARD', 'TURN_LEFT', 'TURN_RIGHT', 'LOOP_START', 'LOOP_END'],
    library: [
       {
        title: 'Programmer Ahli',
        code: 'Gunakan loop dan logika kondisional untuk membuat solusi yang paling efisien.'
      }
    ]
  }
];
