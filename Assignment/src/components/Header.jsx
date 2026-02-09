import React from 'react';
import { formatAddress } from '../utils/ethereum';

/**
 * Header Component
 * Clean and minimal header design
 */
const Header = ({ account, onConnect }) => {
  return (
    <header className="bg-[#1e293b] border-b border-slate-700">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* App Name */}
          <div>
            <h1 className="text-xl font-semibold text-white">Simple DApp</h1>
          </div>

          {/* Wallet Connection */}
          <div>
            {account ? (
              <div className="bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="font-mono text-sm text-slate-300">{formatAddress(account)}</span>
              </div>
            ) : (
              <button
                onClick={onConnect}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium"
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
