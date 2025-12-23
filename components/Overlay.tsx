import React, { useState } from 'react';

interface OverlayProps {
  onSendWish: (text: string) => void;
  answer: string | null;
  isProcessing: boolean;
}

const Overlay: React.FC<OverlayProps> = ({ onSendWish, answer, isProcessing }) => {
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim() || isProcessing) return;
    onSendWish(inputText);
    setInputText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Answer Display */}
      <div 
        className={`absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 
                    text-[#FFD700] text-3xl md:text-5xl text-center pointer-events-none 
                    transition-opacity duration-[2000ms] z-10 font-bold tracking-widest
                    ${answer ? 'opacity-100' : 'opacity-0'}`}
        style={{ textShadow: '0 0 30px rgba(255, 215, 0, 0.8)' }}
      >
        {answer || "TRUST THE PROCESS"}
      </div>

      {/* Input Control */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 w-[90%] max-w-[500px] flex flex-col items-center gap-4">
        <div className="w-full flex items-center bg-white/5 backdrop-blur-xl border border-[#FFD7B4]/30 rounded-full px-5 py-1.5 shadow-[0_0_30px_rgba(255,100,150,0.2)] transition-all hover:border-[#FFD7B4]/60">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isProcessing ? "Manifesting..." : "Enter your wish..."}
            disabled={isProcessing}
            className="flex-1 bg-transparent border-none text-[#ffdae0] py-3 text-sm md:text-base font-mono outline-none placeholder-[#ffdae0]/50"
            autoComplete="off"
          />
          <button
            onClick={handleSend}
            disabled={isProcessing || !inputText.trim()}
            className={`
              ml-2 text-[#FFD700] font-bold uppercase tracking-widest text-sm
              transition-all duration-300
              ${isProcessing || !inputText.trim() ? 'opacity-50 cursor-not-allowed' : 'opacity-100 hover:text-white hover:drop-shadow-[0_0_8px_#FFD700]'}
            `}
          >
            Send
          </button>
        </div>
      </div>
    </>
  );
};

export default Overlay;