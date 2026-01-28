import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 sm:px-6">
      <div className="grain-overlay" />
      <div className="fog-layer" />
      
      <div className="relative z-10 text-center max-w-lg">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-foreground leading-relaxed tracking-wide mb-10 sm:mb-12 animate-fade-in">
          Some decisions don't fail.
          <br />
          They teach.
        </h1>
        
        <button
          onClick={() => navigate('/graveyard')}
          className="btn-bury text-base sm:text-lg tracking-widest uppercase opacity-0 animate-fade-in w-full sm:w-auto"
          style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
        >
          Step Inside The Graveyard
        </button>
        
        <p 
          className="mt-12 sm:mt-16 text-xs sm:text-sm text-muted-foreground opacity-0 animate-fade-in"
          style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}
        >
          Private. Stored only on this device.
        </p>
      </div>
    </div>
  );
};

export default LandingPage;
