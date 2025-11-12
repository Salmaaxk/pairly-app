import React from 'react';

interface IntroScreenProps {
  onGetStarted: () => void;
}

const IntroScreen: React.FC<IntroScreenProps> = ({ onGetStarted }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-pairly-cream p-8">
      <h1 className="text-4xl font-serif mb-4">Connection reimagined.</h1>
      <p className="text-lg mb-6 text-center max-w-lg">
        Pairly connects elders and youth to teach, learn, and earn together—through crafts, stories, and technology.
      </p>
      <button
        className="px-6 py-3 rounded-full bg-pairly-green text-white font-semibold shadow"
        onClick={onGetStarted}
      >
        Get Started with Pairly
      </button>
    </div>
  );
};

export default IntroScreen;