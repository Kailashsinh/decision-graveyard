import { useNavigate, useLocation } from 'react-router-dom';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  const navItems = [
    { path: '/graveyard', label: 'Decisions' },
    { path: '/letters', label: 'Letters' },
    { path: '/losses', label: 'Losses' },
    { path: '/patterns', label: 'Patterns' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border sm:hidden z-40">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex-1 h-full flex items-center justify-center text-xs transition-colors ${
              isActive(item.path)
                ? 'text-foreground'
                : 'text-muted-foreground'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
