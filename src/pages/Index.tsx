import { useState, useEffect } from 'react';
import SplashScreen from '../components/SplashScreen';
import LandingPage from '../components/LandingPage';

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [hasSeenSplash, setHasSeenSplash] = useState(false);

  useEffect(() => {
    
    const seen = sessionStorage.getItem('decisionGraveyard_splashSeen');
    if (seen) {
      setShowSplash(false);
      setHasSeenSplash(true);
    }
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    setHasSeenSplash(true);
    sessionStorage.setItem('decisionGraveyard_splashSeen', 'true');
  };

  if (showSplash && !hasSeenSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return <LandingPage />;
};

export default Index;
