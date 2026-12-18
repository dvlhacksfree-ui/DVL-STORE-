import { useState } from 'react';
import { Menu, X, Gamepad2, Smartphone, PlayCircle, ShieldCheck, Home } from 'lucide-react';
import { STORE_LOGO_URL, StoreView } from '../data/storeData';

interface HeaderProps {
  currentView: StoreView;
  onNavigate: (view: StoreView) => void;
}

const NAV_ITEMS: { id: StoreView; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'android', label: 'Android Panel', icon: Gamepad2 },
  { id: 'ios', label: 'iOS Panel', icon: Smartphone },
  { id: 'gameplay', label: 'Gameplay', icon: PlayCircle },
  { id: 'proofs', label: 'Proofs', icon: ShieldCheck },
];

export default function Header({ currentView, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (view: StoreView) => {
    onNavigate(view);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#d6b894]/15 bg-[#0e0907]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Zone 1: Brand Mark + Title */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8bc95] rounded-lg"
        >
          <img
            src={STORE_LOGO_URL}
            alt="Devil Store Logo"
            referrerPolicy="no-referrer"
            className="h-9 w-9 object-contain shrink-0 drop-shadow-[0_2px_8px_rgba(216,188,149,0.25)]"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#e8d5bc] whitespace-nowrap">
            Devil Store
          </span>
        </button>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  active
                    ? 'border-[#d8bc95] text-[#f7ead8]'
                    : 'border-transparent text-[#a89682] hover:text-[#f5efe8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d6b894]/15 bg-[#19120e] text-[#e8d5bc] hover:bg-[#241a14] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="border-t border-[#d6b894]/15 bg-[#120c09] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#2a1e16] text-[#f7ead8] border border-[#d6b894]/30'
                      : 'text-[#b5a390] hover:bg-[#1b1410] hover:text-[#f5efe8]'
                  }`}
                >
                  <Icon className="h-4 w-4 text-[#d8bc95]" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
