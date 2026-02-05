import React from 'react';
import { formatAddress } from '../utils/ethereum';

/**
 * Header Component
 * Modern glassmorphism header with glowing wallet connection
 */
const Header = ({ account, onConnect }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-strong shadow-glass">
      <div className="container mx-auto px-6 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* App Name with Logo */}
          <div className="flex items-center gap-3">
            {/* Ethereum-inspired logo */}
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-purple via-accent-cyan to-accent-pink rounded-xl animate-pulse-slow opacity-50 blur-sm"></div>
              <div className="relative w-10 h-10 bg-dark-800 rounded-xl flex items-center justify-center border border-white/10">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L4 12L12 16L20 12L12 2Z" fill="url(#gradient1)" />
                  <path d="M12 16L4 12L12 22L20 12L12 16Z" fill="url(#gradient2)" opacity="0.8" />
                  <defs>
                    <linearGradient id="gradient1" x1="4" y1="2" x2="20" y2="16" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#7C3AED" />
                      <stop offset="1" stopColor="#06B6D4" />
                    </linearGradient>
                    <linearGradient id="gradient2" x1="4" y1="12" x2="20" y2="22" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#06B6D4" />
                      <stop offset="1" stopColor="#EC4899" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            <div className="text-center md:text-left">
              <h1 className="text-2xl font-bold gradient-text">Simple DApp</h1>
              <p className="text-gray-400 text-xs font-medium tracking-wide">BLOCKCHAIN ASSIGNMENT</p>
            </div>
          </div>

          {/* Wallet Connection */}
          <div className="flex items-center gap-4">
            {account ? (
              <div className="glass rounded-xl px-4 py-2.5 flex items-center gap-3 glow-border">
                <div className="relative">
                  <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 w-2.5 h-2.5 bg-green-400 rounded-full animate-ping opacity-75"></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400 font-medium">Connected</span>
                  <span className="font-mono text-sm text-white font-medium">{formatAddress(account)}</span>
                </div>
              </div>
            ) : (
              <button
                onClick={onConnect}
                className="btn-glow text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 7H18V6C18 4.34 16.66 3 15 3H9C7.34 3 6 4.34 6 6V7H5C3.34 7 2 8.34 2 10V18C2 19.66 3.34 21 5 21H19C20.66 21 22 19.66 22 18V10C22 8.34 20.66 7 19 7ZM8 6C8 5.45 8.45 5 9 5H15C15.55 5 16 5.45 16 6V7H8V6ZM20 18C20 18.55 19.55 19 19 19H5C4.45 19 4 18.55 4 18V10C4 9.45 4.45 9 5 9H19C19.55 9 20 9.45 20 10V18ZM12 12C10.34 12 9 13.34 9 15C9 16.66 10.34 18 12 18C13.66 18 15 16.66 15 15C15 13.34 13.66 12 12 12Z" fill="currentColor" />
                </svg>
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
