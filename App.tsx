import React, { useState } from 'react';
import { Step } from './types';
import IntroScreen from './components/IntroScreen';
import HandshakeIntro from './components/HandshakeIntro';
import RoleSelection from './components/RoleSelection';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('intro');

  return (
    <div className="min-h-screen">
      {step === 'intro' && <IntroScreen onGetStarted={() => setStep('handshake')} />}
      {step === 'handshake' && <HandshakeIntro onComplete={() => setStep('role-selection')} />}
      {step === 'role-selection' && (
        <RoleSelection
          onChooseElder={() => alert('Elder flow not yet implemented')}
          onChooseYouth={() => alert('Youth flow not yet implemented')}
        />
      )}
    </div>
  );
};

export default App;