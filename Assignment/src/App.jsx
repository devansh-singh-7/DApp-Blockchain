import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ContractInteraction from './components/ContractInteraction';
import { connectWallet, isMetaMaskInstalled, onAccountsChanged, onChainChanged } from './utils/ethereum';

/**
 * Main App Component
 * Manages wallet connection and renders UI
 */
function App() {
  const [account, setAccount] = useState(null);
  const [error, setError] = useState('');

  /**
   * Handle wallet connection
   */
  const handleConnect = async () => {
    try {
      setError('');
      
      if (!isMetaMaskInstalled()) {
        setError('MetaMask is not installed. Please install MetaMask to use this DApp.');
        window.open('https://metamask.io/download/', '_blank');
        return;
      }

      const address = await connectWallet();
      setAccount(address);
    } catch (error) {
      console.error('Connection error:', error);
      
      if (error.code === 4001) {
        setError('Connection rejected. Please approve the connection in MetaMask.');
      } else {
        setError(error.message || 'Failed to connect wallet');
      }
    }
  };

  /**
   * Check if wallet is already connected on page load
   */
  useEffect(() => {
    const checkConnection = async () => {
      if (!isMetaMaskInstalled()) return;

      try {
        const accounts = await window.ethereum.request({ 
          method: 'eth_accounts' 
        });
        
        if (accounts.length > 0) {
          setAccount(accounts[0]);
        }
      } catch (error) {
        console.error('Error checking connection:', error);
      }
    };

    checkConnection();
  }, []);

  /**
   * Listen for account and network changes
   */
  useEffect(() => {
    // Listen for account changes
    onAccountsChanged((newAccount) => {
      setAccount(newAccount);
      if (!newAccount) {
        setError('Wallet disconnected');
      }
    });

    // Listen for network changes
    onChainChanged(() => {
      window.location.reload();
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <Header account={account} onConnect={handleConnect} />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Error Message */}
          {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
              <p className="text-red-800 font-medium">{error}</p>
            </div>
          )}

          {/* Welcome Card */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Welcome to the Simple DApp
            </h2>
            <p className="text-gray-600">
              This is a beginner-friendly decentralized application that demonstrates blockchain interaction using React, Tailwind CSS, and ethers.js. Connect your MetaMask wallet to get started.
            </p>
          </div>

          {/* Contract Interaction Component */}
          <ContractInteraction account={account} />

          {/* Footer Info */}
          <div className="mt-8 text-center text-sm text-gray-600">
            <p>Built with React + Vite, Tailwind CSS, and ethers.js</p>
            <p className="mt-1">Blockchain Assignment Project</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
