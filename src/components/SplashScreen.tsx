import { useState, useEffect } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [phase, setPhase] = useState<'title' | 'subtitle' | 'developer' | 'underline' | 'exit'>('title');
  const [visibleLetters, setVisibleLetters] = useState(0);
  
  const titleLine1 = 'DECISION';
  const titleLine2 = 'GRAVEYARD';
  const totalLetters = titleLine1.length + titleLine2.length;

  useEffect(() => {
    
    if (phase === 'title' && visibleLetters < totalLetters) {
      const timer = setTimeout(() => {
        setVisibleLetters((v) => v + 1);
      }, 120);
      return () => clearTimeout(timer);
    }
    
    if (phase === 'title' && visibleLetters >= totalLetters) {
      const timer = setTimeout(() => setPhase('subtitle'), 500);
      return () => clearTimeout(timer);
    }
    
    if (phase === 'subtitle') {
      const timer = setTimeout(() => setPhase('developer'), 1000);
      return () => clearTimeout(timer);
    }
    
    if (phase === 'developer') {
      const timer = setTimeout(() => setPhase('underline'), 800);
      return () => clearTimeout(timer);
    }
    
    if (phase === 'underline') {
      const timer = setTimeout(() => setPhase('exit'), 1200);
      return () => clearTimeout(timer);
    }
    
    if (phase === 'exit') {
      const timer = setTimeout(onComplete, 600);
      return () => clearTimeout(timer);
    }
  }, [phase, visibleLetters, totalLetters, onComplete]);

  const renderLetter = (letter: string, index: number, offset: number = 0) => {
    const isVisible = visibleLetters > index + offset;
    return (
      <span
        key={index}
        className={`inline-block transition-all duration-200 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
        }`}
        style={{ transitionDelay: `${(index + offset) * 30}ms` }}
      >
        {letter === ' ' ? '\u00A0' : letter}
      </span>
    );
  };

  return (
    <div 
      className={`fixed inset-0 bg-background flex flex-col items-center justify-center z-50 transition-opacity duration-700 ${
        phase === 'exit' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="grain-overlay" />
      <div className="fog-layer" />
      
      <div className="relative z-10 text-center px-6">
        {/* Title */}
        <div className="mb-2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-ultra text-foreground">
            {titleLine1.split('').map((letter, i) => renderLetter(letter, i))}
          </h1>
        </div>
        
        <div className="relative inline-block">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-ultra text-foreground">
            {titleLine2.split('').map((letter, i) => renderLetter(letter, i, titleLine1.length))}
          </h1>
          
          {/* Underline */}
          {(phase === 'underline' || phase === 'exit') && (
            <div 
              className="absolute -bottom-2 left-0 h-0.5 bg-regret animate-underline"
              style={{ width: '100%' }}
            />
          )}
        </div>
        
        {/* Subtitle */}
        <p 
          className={`mt-10 sm:mt-12 text-sm sm:text-base text-muted-foreground tracking-wide transition-opacity duration-700 ${
            phase === 'subtitle' || phase === 'developer' || phase === 'underline' || phase === 'exit' 
              ? 'opacity-100' 
              : 'opacity-0'
          }`}
        >
          Some decisions deserve to stay buried.
        </p>
        
        {/* Developer Credit */}
        <p 
          className={`mt-8 text-xs text-muted-foreground/60 tracking-wide transition-opacity duration-700 ${
            phase === 'developer' || phase === 'underline' || phase === 'exit' 
              ? 'opacity-100' 
              : 'opacity-0'
          }`}
        >
          Developed by Kailashsinh
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;
