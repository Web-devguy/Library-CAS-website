import { Home, Bookmark, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';

export function MobileBottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Bookmark, label: 'Saved', path: '/saved' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center py-2 px-4 min-w-[80px] rounded-lg transition-colors ${
                isActive
                  ? 'text-[#006D77]'
                  : 'text-[#6B6C6E] hover:text-[#2D2E2E]'
              }`}
            >
              <Icon
                className="w-6 h-6 mb-1"
                fill={isActive ? 'currentColor' : 'none'}
              />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
