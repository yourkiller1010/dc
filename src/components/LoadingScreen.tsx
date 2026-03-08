import { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('INITIALIZING');

  useEffect(() => {
    const texts = ['INITIALIZING', 'LOADING ASSETS', 'CONNECTING', 'READY'];
    let textIndex = 0;
    
    const textInterval = setInterval(() => {
      textIndex = (textIndex + 1) % texts.length;
      setText(texts[textIndex]);
    }, 600);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 15;
        if (newProgress >= 100) {
          clearInterval(progressInterval);
          clearInterval(textInterval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return newProgress;
      });
    }, 200);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black z-[9999] flex flex-col items-center justify-center">
      {/* Logo Animation */}
      <div className="relative mb-8">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center animate-pulse-glow">
          <Zap className="w-10 h-10 text-white" />
        </div>
        <div className="absolute inset-0 rounded-2xl bg-red-500 blur-2xl opacity-50 animate-pulse" />
      </div>

      {/* Brand Name */}
      <h1 className="font-bold text-3xl tracking-wider mb-2">
        <span className="text-white">KILL</span>
        <span className="text-red-500">BYTE</span>
      </h1>

      {/* Loading Text */}
      <div className="text-sm text-gray-500 tracking-[0.3em] mb-8">
        {text}...
      </div>

      {/* Progress Bar */}
      <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-200 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Progress Percentage */}
      <div className="mt-4 text-xs text-gray-600 font-mono">
        {Math.floor(progress)}%
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-red-800/5 rounded-full blur-3xl" />
      </div>
    </div>
  );
}
