'use client';

import React, { useState, useEffect, useMemo, useCallback, startTransition } from 'react';
import {
  ArrowRight,
  RotateCcw,
  RotateCw,
  Repeat,
  Trash2,
  Lightbulb,
  Bot,
  Flag,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Blocks,
  Play,
  RefreshCw,
  XSquare,
  Trophy,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { levels } from '@/lib/levels';
import type { CodeBlock, CharacterState, Direction } from '@/lib/types';
import { executeCode } from '@/lib/puzzle-engine';
import { getHintAction } from '@/app/actions';
import { CodeblocksLogo } from './codeblocks-logo';
import { Separator } from './ui/separator';

const BLOCK_ICONS: Record<CodeBlock['type'], React.ElementType> = {
  MOVE_FORWARD: ArrowRight,
  TURN_LEFT: RotateCcw,
  TURN_RIGHT: RotateCw,
  LOOP_START: Repeat,
  LOOP_END: Repeat,
};

const BLOCK_COLORS: Record<CodeBlock['type'], string> = {
  MOVE_FORWARD: 'bg-teal-500 hover:bg-teal-600',
  TURN_LEFT: 'bg-amber-500 hover:bg-amber-600',
  TURN_RIGHT: 'bg-amber-500 hover:bg-amber-600',
  LOOP_START: 'bg-fuchsia-600 hover:bg-fuchsia-700',
  LOOP_END: 'bg-fuchsia-600 hover:bg-fuchsia-700',
};

const BLOCK_NAMES: Record<CodeBlock['type'], string> = {
  MOVE_FORWARD: 'Maju',
  TURN_LEFT: 'Belok Kiri',
  TURN_RIGHT: 'Belok Kanan',
  LOOP_START: 'Mulai Ulang',
  LOOP_END: 'Selesai Ulang',
}

const DIRECTION_ROTATION_MAP: Record<Direction, string> = {
  UP: 'rotate-0',
  RIGHT: 'rotate-90',
  DOWN: 'rotate-180',
  LEFT: '-rotate-90',
}

export default function CodeBlocksGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [maxUnlockedLevel, setMaxUnlockedLevel] = useState(0);
  const [userCode, setUserCode] = useState<CodeBlock[]>([]);
  const [executionPath, setExecutionPath] = useState<CharacterState[]>([]);
  const [botState, setBotState] = useState<CharacterState>({ pos: { x: -1, y: -1 }, dir: 'RIGHT' });
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'hint'; text: string; score?: number } | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [isHintLoading, setIsHintLoading] = useState(false);
  const [previousHints, setPreviousHints] = useState<string[]>([]);
  const { toast } = useToast();

  const currentLevel = useMemo(() => levels[levelIndex], [levelIndex]);
  
  useEffect(() => {
    const savedMaxLevel = localStorage.getItem('codeblocks_max_level');
    if (savedMaxLevel) {
      setMaxUnlockedLevel(parseInt(savedMaxLevel, 10));
    }
  }, []);

  const resetToCurrentLevel = useCallback(() => {
    const savedState = localStorage.getItem(`codeblocks_level_${currentLevel.id}`);
    if (savedState) {
      setUserCode(JSON.parse(savedState));
    } else {
      setUserCode([]);
    }
    setExecutionPath([]);
    setBotState(currentLevel.start);
    setMessage(null);
    setPreviousHints([]);
    setIsExecuting(false);
  }, [currentLevel]);
  
  useEffect(() => {
    resetToCurrentLevel();
  }, [currentLevel, resetToCurrentLevel]);

  useEffect(() => {
    localStorage.setItem(`codeblocks_level_${currentLevel.id}`, JSON.stringify(userCode));
  }, [userCode, currentLevel.id]);
  
  const addBlock = (type: CodeBlock['type']) => {
    const newBlock: CodeBlock = { id: crypto.randomUUID(), type };
    if (type === 'LOOP_START') {
      newBlock.iterations = 3;
    }
    setUserCode([...userCode, newBlock]);
  };

  const removeBlock = (id: string) => {
    setUserCode(userCode.filter((block) => block.id !== id));
  };

  const updateBlockIterations = (id: string, iterations: number) => {
    setUserCode(userCode.map(block => block.id === id ? {...block, iterations: Math.max(1, iterations)} : block));
  }
  
  const goToNextLevel = () => {
    if (levelIndex < levels.length - 1) {
      const nextLevelIndex = levelIndex + 1;
      setLevelIndex(nextLevelIndex);
      if (nextLevelIndex > maxUnlockedLevel) {
        setMaxUnlockedLevel(nextLevelIndex);
        localStorage.setItem('codeblocks_max_level', String(nextLevelIndex));
      }
    }
  }

  const runCode = () => {
    setIsExecuting(true);
    setMessage(null);
    const result = executeCode(userCode, currentLevel);
    setExecutionPath(result.path);

    let i = 0;
    const interval = setInterval(() => {
      if (i < result.path.length) {
        setBotState(result.path[i]);
        i++;
      } else {
        clearInterval(interval);
        setIsExecuting(false);
        if (result.success) {
          const { optimalSteps } = currentLevel;
          const userSteps = result.steps;
          // Skor 100 jika langkah pengguna <= optimal.
          // Skor berkurang saat langkah pengguna meningkat. Penalti 10 poin per langkah ekstra.
          // Skor minimal 10 jika level diselesaikan.
          const score = Math.max(10, 100 - (userSteps - optimalSteps) * 10);
          setMessage({ type: 'success', text: `Level Selesai! Kerja bagus!`, score });
          toast({
            title: "Sukses! Lanjut ke level berikutnya...",
            description: `Skor Anda: ${score}`,
            variant: "default",
          });
          setTimeout(() => {
            goToNextLevel();
          }, 3000);
        } else {
          setMessage({ type: 'error', text: result.error || 'Terjadi kesalahan.' });
        }
      }
    }, 200);
  };
  
  const handleGetHint = async () => {
    setIsHintLoading(true);
    setMessage(null);
    const puzzleState = JSON.stringify(userCode.map(b => b.type));
    const errorMessages = message?.type === 'error' ? [message.text] : [];

    const hint = await getHintAction({ puzzleState, errorMessages, previousHints });
    
    startTransition(() => {
      setMessage({ type: 'hint', text: hint });
      setPreviousHints(prev => [...prev, hint]);
      setIsHintLoading(false);
    });
  };
  
  const handleLevelChange = (indexStr: string) => {
    const index = Number(indexStr);
    if (index <= maxUnlockedLevel) {
      setLevelIndex(index);
    } else {
       toast({
         title: "Level Terkunci",
         description: "Selesaikan level sebelumnya untuk membuka level ini.",
         variant: "destructive",
       });
    }
  };

  const getMessageTitle = (type: 'success' | 'error' | 'hint') => {
    switch (type) {
      case 'success':
        return 'Sukses';
      case 'error':
        return 'Kesalahan';
      case 'hint':
        return 'Petunjuk';
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground lg:p-4 gap-4">
      <header className="flex items-center justify-between bg-card p-2 rounded-lg border">
        <div className="flex items-center gap-3">
          <CodeblocksLogo />
          <h1 className="text-2xl font-bold text-primary">CodeBlocks</h1>
        </div>
        <div className="flex items-center gap-2">
           <Button onClick={() => setLevelIndex(Math.max(0, levelIndex - 1))} disabled={levelIndex === 0} variant="outline" size="icon">
              <ChevronLeft className="w-4 h-4" />
           </Button>
          <Select value={String(levelIndex)} onValueChange={handleLevelChange}>
            <SelectTrigger className="w-auto md:w-[240px]">
              <SelectValue placeholder="Pilih Level" />
            </SelectTrigger>
            <SelectContent>
              {levels.map((level, index) => (
                <SelectItem key={level.id} value={String(index)} disabled={index > maxUnlockedLevel}>
                  Level {level.id}: {level.name} {index > maxUnlockedLevel ? ' (Terkunci)' : ''}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
           <Button onClick={() => goToNextLevel()} disabled={levelIndex >= maxUnlockedLevel || levelIndex === levels.length - 1} variant="outline" size="icon">
              <ChevronRight className="w-4 h-4" />
           </Button>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 min-h-0 p-4 lg:p-0">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Kotak Alat</CardTitle>
          </CardHeader>
          <CardContent className="flex-1">
            <Tabs defaultValue="blocks">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="blocks"><Blocks className="w-4 h-4 mr-2"/>Blok</TabsTrigger>
                <TabsTrigger value="library"><BookOpen className="w-4 h-4 mr-2"/>Pustaka</TabsTrigger>
              </TabsList>
              <TabsContent value="blocks" className="mt-4">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Klik sebuah blok untuk menambahkannya ke program Anda.</p>
                  {currentLevel.availableBlocks.map((type) => (
                    <Button
                      key={type}
                      onClick={() => addBlock(type)}
                      className={`w-full justify-start gap-2 text-white ${BLOCK_COLORS[type]}`}
                    >
                      {React.createElement(BLOCK_ICONS[type], { className: 'w-4 h-4' })}
                      {BLOCK_NAMES[type]}
                    </Button>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="library" className="mt-4 space-y-4">
                 {currentLevel.library.map((item, idx) => (
                   <div key={idx}>
                     <h4 className="font-semibold">{item.title}</h4>
                     <p className="text-sm text-muted-foreground font-mono bg-muted p-2 rounded-md">{item.code}</p>
                   </div>
                 ))}
                 <Separator />
                 <div>
                    <h4 className="font-semibold">Langkah Optimal</h4>
                    <p className="text-sm text-muted-foreground">Selesaikan level ini dalam <span className="font-bold text-primary">{currentLevel.optimalSteps}</span> langkah untuk skor maksimal!</p>
                 </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Area Kerja</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-4">
            <div className="flex-1 border rounded-lg p-2 space-y-2 overflow-y-auto min-h-[200px] bg-muted/20">
              {userCode.length === 0 && <p className="text-center text-muted-foreground p-8">Tambahkan blok dari kotak alat untuk memulai</p>}
              {userCode.map((block, index) => (
                <div key={block.id} className={`flex items-center justify-between p-2 rounded-md text-white ${BLOCK_COLORS[block.type]}`}>
                  <div className="flex items-center gap-2">
                    {React.createElement(BLOCK_ICONS[block.type], { className: 'w-4 h-4' })}
                    <span>{BLOCK_NAMES[block.type]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {block.type === 'LOOP_START' && (
                      <div className="flex items-center gap-1 bg-white/20 rounded-md p-1">
                         <Label htmlFor={`iterations-${block.id}`} className="text-xs px-1">Kali:</Label>
                         <Input 
                            id={`iterations-${block.id}`}
                            type="number"
                            value={block.iterations}
                            onChange={(e) => updateBlockIterations(block.id, parseInt(e.target.value))}
                            className="w-12 h-6 text-black"
                         />
                      </div>
                    )}
                    <Button variant="ghost" size="icon" className="h-6 w-6 text-white hover:bg-white/20" onClick={() => removeBlock(block.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center">
              <Button onClick={runCode} disabled={isExecuting} className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
                <Play className="w-4 h-4" />
                {isExecuting ? 'Menjalankan...' : 'Jalankan Program'}
              </Button>
              <Button onClick={resetToCurrentLevel} disabled={isExecuting} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" />
                Atur Ulang
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Eksekusi</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-4">
            <div className="border rounded-lg p-2 aspect-square bg-muted/20">
               <div className="grid h-full w-full" style={{gridTemplateColumns: `repeat(${currentLevel.gridSize.width}, 1fr)`, gridTemplateRows: `repeat(${currentLevel.gridSize.height}, 1fr)`}}>
                  {Array.from({length: currentLevel.gridSize.width * currentLevel.gridSize.height}).map((_, i) => {
                      const x = i % currentLevel.gridSize.width;
                      const y = Math.floor(i / currentLevel.gridSize.width);
                      const isBot = botState.pos.x === x && botState.pos.y === y;
                      const isGoal = currentLevel.goal.x === x && currentLevel.goal.y === y;
                      const isObstacle = currentLevel.obstacles?.some(o => o.x === x && o.y === y);
                      const isPath = executionPath.some(p => p.pos.x === x && p.pos.y === y);
                      return (
                          <div key={i} className={`border border-border/50 flex items-center justify-center ${isPath ? 'bg-primary/20' : ''}`}>
                              {isBot && <Bot className={`w-6 h-6 text-primary z-10 transition-transform duration-150 ${DIRECTION_ROTATION_MAP[botState.dir]}`} />}
                              {isGoal && !isBot && <Flag className="w-6 h-6 text-accent" />}
                              {isObstacle && <XSquare className="w-6 h-6 text-destructive" />}
                          </div>
                      )
                  })}
               </div>
            </div>
            <div className="flex-1">
              {message && (
                <Alert variant={message.type === 'error' ? 'destructive' : 'default'} className={message.type === 'hint' ? 'border-primary' : (message.type === 'success' ? 'border-accent' : '')}>
                  <AlertTitle className="flex items-center gap-2">
                    {message.type === 'success' && <Trophy />}
                    {message.type === 'error' && <Bot />}
                    {message.type === 'hint' && <Lightbulb />}
                    {getMessageTitle(message.type)}
                  </AlertTitle>
                  <AlertDescription>
                    {message.text}
                    {message.score !== undefined && (
                      <div className="font-bold text-lg mt-2">Skor Anda: {message.score}</div>
                    )}
                  </AlertDescription>
                </Alert>
              )}
            </div>
            <Button onClick={handleGetHint} disabled={isHintLoading || isExecuting} className="w-full gap-2" variant="outline">
              <Lightbulb className="w-4 h-4" />
              {isHintLoading ? 'Mendapatkan Petunjuk...' : 'Dapatkan Petunjuk'}
            </Button>
          </CardContent>
        </Card>
      </main>
      <footer className="text-center text-sm p-2 bg-card rounded-lg border lg:static fixed bottom-0 left-0 right-0 lg:rounded-lg rounded-none lg:border border-t">
        Created by ICSO SMK Informatika Sumedang
      </footer>
    </div>
  );
}
