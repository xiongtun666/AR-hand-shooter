import React, { useState } from 'react';
import ARShooter from './components/ARShooter';
import { GameState } from './types';
import { Target, Hand, Info } from 'lucide-react';
import { playSound } from './utils/audio';

export default function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [score, setScore] = useState(0);

  const startGame = () => {
    setScore(0);
    setGameState(GameState.PLAYING);
    playSound('start');
  };

  return (
    <div className="relative w-full h-screen bg-zinc-900 text-white font-sans overflow-hidden select-none">
      
      {/* Game Layer */}
      <div className="absolute inset-0 z-0">
        <ARShooter 
          gameState={gameState} 
          setGameState={setGameState} 
          setScore={setScore}
          score={score}
        />
      </div>

      {/* HUD Layer */}
      <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-6">
        {/* Top HUD */}
        <div className="flex justify-between items-start">
          <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
             <div className="text-xs text-gray-400 uppercase tracking-wider">Score</div>
             <div className="text-3xl font-bold text-yellow-400">{score}</div>
          </div>
          
          <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20 flex flex-col items-end">
             <div className="flex items-center space-x-2 text-green-400 mb-1">
               <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
               <span className="text-xs font-bold">SYSTEM ONLINE</span>
             </div>
             <div className="text-xs text-gray-400">FPS: 60</div>
          </div>
        </div>

        {/* Bottom HUD - Gestures Hint */}
        {gameState === GameState.PLAYING && (
          <div className="self-center bg-black/40 backdrop-blur px-6 py-3 rounded-full border border-white/10 flex items-center space-x-6">
             <div className="flex items-center space-x-2">
               <Hand className="w-5 h-5 text-blue-400" />
               <div className="text-xs">
                 <span className="font-bold block text-blue-200">INDEX FINGER</span>
                 <span className="text-gray-400">Aim Cursor</span>
               </div>
             </div>
             <div className="w-px h-8 bg-white/20"></div>
             <div className="flex items-center space-x-2">
               <Target className="w-5 h-5 text-red-400" />
               <div className="text-xs">
                 <span className="font-bold block text-red-200">THUMB DOWN</span>
                 <span className="text-gray-400">Fire Weapon</span>
               </div>
             </div>
          </div>
        )}
      </div>

      {/* Menu Overlay */}
      {gameState === GameState.MENU && (
        <div className="absolute inset-0 z-30 bg-black/80 flex flex-col items-center justify-center p-4">
          <div className="max-w-md w-full text-center space-y-8">
            <div className="space-y-2">
              <h1 className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
                NEON<br/>STRIKE
              </h1>
              <p className="text-xl text-gray-300">AR Gesture Combat Simulator</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 text-left space-y-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Hand className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-bold">Aim</h3>
                  <p className="text-sm text-gray-400">Point with your index finger to control the magnetic targeting system.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                 <div className="p-2 bg-red-500/20 rounded-lg">
                  <Target className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="font-bold">Fire</h3>
                  <p className="text-sm text-gray-400">Close your thumb (make a gun shape) to trigger the laser.</p>
                </div>
              </div>
            </div>

            <button 
              onClick={startGame}
              className="pointer-events-auto group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-blue-600 font-lg rounded-full hover:bg-blue-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] focus:outline-none ring-offset-2 ring-blue-600"
            >
              <span>INITIALIZE MISSION</span>
              <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40"></div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}