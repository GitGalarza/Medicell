
import React, { useState } from 'react';
import { STORE_NAME } from '../constants';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  isAdmin: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage, isAdmin }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', id: 'home' },
    { name: 'Catálogo', id: 'catalog' },
    { name: 'Nosotros', id: 'about' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div 
            className="flex-shrink-0 cursor-pointer flex items-center gap-3"
            onClick={() => onNavigate('home')}
          >
            <div className="relative w-12 h-12 flex items-center justify-center">
                {/* Simplified SVG representation of the MediCell circuit logo */}
                <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-400 fill-current">
                    <path d="M50 75c-1.5 0-3-.5-4.2-1.5l-20-15c-2.4-1.8-2.4-4.8 0-6.6s6-.2 8.4 1.6l15.8 11.8 15.8-11.8c2.4-1.8 6-1.6 8.4 0s2.4 4.8 0 6.6l-20 15c-1.2 1-2.7 1.5-4.2 1.5z" />
                    <circle cx="50" cy="30" r="8" />
                    <circle cx="30" cy="45" r="5" />
                    <circle cx="70" cy="45" r="5" />
                    <path d="M50 38v15M30 45l15 10M70 45L55 55" stroke="currentColor" strokeWidth="2" />
                    <path d="M45 80h10v10H45z" />
                </svg>
                <div className="absolute inset-0 border-2 border-cyan-400/20 rounded-xl"></div>
            </div>
            <div className="flex flex-col">
                <span className="text-xl font-black tracking-tighter text-white leading-none">MEDICELL</span>
                <span className="text-[10px] font-bold text-cyan-400 tracking-[0.2em] leading-none">LOJA</span>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    currentPage === link.id ? 'text-cyan-400' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => onNavigate('admin')}
                className={`px-4 py-2 text-sm font-bold rounded-full transition-all border ${
                  isAdmin 
                  ? 'border-cyan-500 text-cyan-400' 
                  : 'border-slate-700 text-slate-400 hover:border-cyan-500 hover:text-white'
                }`}
              >
                {isAdmin ? 'Panel Admin' : 'Admin'}
              </button>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden glass border-t border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => { onNavigate(link.id); setIsOpen(false); }}
                className="block w-full text-left px-3 py-4 text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg"
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => { onNavigate('admin'); setIsOpen(false); }}
              className="block w-full text-left px-3 py-4 text-base font-bold text-cyan-400 hover:bg-slate-800 rounded-lg"
            >
              Panel Administrador
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
