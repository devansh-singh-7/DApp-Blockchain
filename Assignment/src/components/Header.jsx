import React from 'react';
import { formatAddress } from '../utils/ethereum';

/**
 * Header Component
 * Displays app name and wallet connection status
 */
const Header = ({ account, onConnect }) => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* App Name */}
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold">Simple DApp</h1>
            <p className="text-blue-100 text-sm mt-1">Blockchain Assignment Project</p>
          </div>

          {/* Wallet Connection */}
          <div className="flex items-center gap-4">
            {account ? (
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="font-mono text-sm">{formatAddress(account)}</span>
              </div>
            ) : (
              <button
                onClick={onConnect}
                className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-md"
              >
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
