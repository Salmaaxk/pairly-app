import React from 'react';

interface RoleSelectionProps {
  onChooseElder: () => void;
  onChooseYouth: () => void;
}

const RoleSelection: React.FC<RoleSelectionProps> = ({ onChooseElder, onChooseYouth }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pairly-cream p-8">
      <h2 className="text-3xl font-serif mb-8">Choose your role</h2>
      <div className="flex gap-8">
        <button
          onClick={onChooseElder}
          className="bg-pairly-card p-6 rounded-xl shadow hover:shadow-lg transition text-center"
        >
          <h3 className="text-2xl font-serif mb-2">I'm an Elder</h3>
          <p className="text-sm text-pairly-navy">Share your skills the easy way.</p>
        </button>
        <button
          onClick={onChooseYouth}
          className="bg-pairly-card p-6 rounded-xl shadow hover:shadow-lg transition text-center"
        >
          <h3 className="text-2xl font-serif mb-2">I'm a Youth</h3>
          <p className="text-sm text-pairly-navy">Help elders with tech and learn from them.</p>
        </button>
      </div>
    </div>
  );
};

export default RoleSelection;