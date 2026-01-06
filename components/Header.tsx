
import React from 'react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onHomeClick: () => void;
  onAboutClick: () => void;
  onCollectionsClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  cartCount, 
  onCartClick, 
  onHomeClick, 
  onAboutClick,
  onCollectionsClick 
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <button 
          onClick={onHomeClick}
          className="text-2xl font-bold tracking-tight text-slate-900 hover:opacity-70 transition-opacity"
        >
          LUXE<span className="text-blue-600">SHIELD</span>
        </button>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
          <button onClick={onHomeClick} className="hover:text-blue-600 transition-colors">New Arrivals</button>
          <button onClick={onCollectionsClick} className="hover:text-blue-600 transition-colors">Collections</button>
          <button onClick={onAboutClick} className="hover:text-blue-600 transition-colors">About</button>
        </nav>

        <button 
          onClick={onCartClick}
          className="relative p-2 text-slate-700 hover:text-blue-600 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
