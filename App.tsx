import React, { useState, useCallback } from 'react';
import Scene from './components/Scene';
import Overlay from './components/Overlay';
import { ANSWERS } from './constants';

type AppState = 'IDLE' | 'FLYING' | 'EXPLODING';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppState>('IDLE');
  const [currentAnswer, setCurrentAnswer] = useState<string | null>(null);

  const handleSendWish = useCallback((text: string) => {
    if (status !== 'IDLE') return;
    setStatus('FLYING');
    setCurrentAnswer(null); // Reset answer
  }, [status]);

  const handleExplosionTrigger = useCallback(() => {
    setStatus('EXPLODING');
    
    // Select random answer
    const randomAnswer = ANSWERS[Math.floor(Math.random() * ANSWERS.length)];
    setCurrentAnswer(randomAnswer);

    // Reset after delay
    setTimeout(() => {
      setCurrentAnswer(null); // Fade out text
      setStatus('IDLE'); // Morph tree back
    }, 8000);
  }, []);

  return (
    <div className="w-full h-screen relative font-['Space_Mono'] bg-[#050a05] text-white">
      <Scene 
        isFlying={status === 'FLYING'}
        isExploding={status === 'EXPLODING'}
        onExplosionTrigger={handleExplosionTrigger}
      />
      <Overlay 
        onSendWish={handleSendWish}
        answer={currentAnswer}
        isProcessing={status !== 'IDLE'}
      />
    </div>
  );
};

export default App;