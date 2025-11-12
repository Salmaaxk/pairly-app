import React, { useState } from 'react';

interface HandshakeIntroProps {
  onComplete: () => void;
}

const HandshakeIntro: React.FC<HandshakeIntroProps> = ({ onComplete }) => {
  const [shake, setShake] = useState(false);

  const handleClick = () => {
    setShake(true);
    setTimeout(() => {
      onComplete();
    }, 1200);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-pairly-cream p-8">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-serif mb-2">Where wisdom meets curiosity</h2>
      </div>
      <div className="relative w-96 h-40 mb-8">
        <div
          className={`absolute top-12 left-0 w-32 h-16 bg-pairly-navy rounded-xl transition-transform duration-700 ease-out ${
            shake ? 'translate-x-36' : ''
          }`}
        />
        <div
          className={`absolute top-12 right-0 w-32 h-16 bg-pairly-green rounded-xl transition-transform duration-700 ease-out ${
            shake ? '-translate-x-36' : ''
          }`}
        />
      </div>
      <button
        onClick={handleClick}
        className="px-6 py-3 rounded-full bg-pairly-green text-white font-semibold shadow"
      >
        Connect
      </button>
    </div>
  );
};

export default HandshakeIntro;