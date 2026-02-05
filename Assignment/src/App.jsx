import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ContractInteraction from './components/ContractInteraction';
import {
  connectWallet,
  isMetaMaskInstalled,
  onAccountsChanged,
  onChainChanged,
  isCorrectNetwork,
  getNetworkInfo,
  switchNetwork
} from './utils/ethereum';

/**
 * Main App Component
 * Manages wallet connection and renders UI
 */
function App() {
  const [account, setAccount] = useState(null);
  const [error, setError] = useState('');
  const [wrongNetwork, setWrongNetwork] = useState(false);
  const [switching, setSwitching] = useState(false);

  const networkInfo = getNetworkInfo();

  /**
   * Check if user is on correct network
   */
  const checkNetwork = async () => {
    if (!isMetaMaskInstalled()) return;

    const correct = await isCorrectNetwork();
    setWrongNetwork(!correct);
  };

  /**
   * Handle switching to correct network
   */
  const handleSwitchNetwork = async () => {
    try {
      setSwitching(true);
      setError('');
      await switchNetwork();
      setWrongNetwork(false);
    } catch (error) {
      console.error('Error switching network:', error);
      setError(error.message || 'Failed to switch network');
    } finally {
      setSwitching(false);
    }
  };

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

      // Connect wallet first
      const address = await connectWallet();
      setAccount(address);

      // Then check network
      await checkNetwork();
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

      // Check network first
      await checkNetwork();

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
    const cleanupAccounts = onAccountsChanged((newAccount) => {
      setAccount(newAccount);
      if (!newAccount) {
        setError('Wallet disconnected');
      }
    });

    // Listen for network changes - recheck network
    const cleanupChain = onChainChanged(async () => {
      await checkNetwork();
      // Reload to reset state
      window.location.reload();
    });

    // Cleanup listeners on unmount
    return () => {
      cleanupAccounts();
      cleanupChain();
    };
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-cyan/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-accent-pink/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-5s' }}></div>

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
      </div>

      {/* Header */}
      <Header account={account} onConnect={handleConnect} />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 pt-28 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Wrong Network Warning */}
          {wrongNetwork && (
            <div className="mb-6 glass rounded-xl p-6 border-l-4 border-orange-500 glow-border">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-orange-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 9V13M12 17H12.01M5.07183 19H18.9282C20.4678 19 21.4301 17.3333 20.6603 16L13.7321 4C12.9623 2.66667 11.0378 2.66667 10.268 4L3.33978 16C2.56998 17.3333 3.53223 19 5.07183 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-orange-300 font-semibold text-lg">Wrong Network</h3>
                    <p className="text-gray-400">Please switch to <span className="text-white font-medium">{networkInfo.networkName}</span> to use this DApp.</p>
                  </div>
                </div>
                <button
                  onClick={handleSwitchNetwork}
                  disabled={switching}
                  className="btn-glow text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {switching ? (
                    <>
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Switching...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4 4V9H4.58152M19.9381 11C19.446 7.05369 16.0796 4 12 4C8.64262 4 5.76829 6.06817 4.58152 9M4.58152 9H9M20 20V15H19.4185M19.4185 15C18.2317 17.9318 15.3574 20 12 20C7.92038 20 4.55399 16.9463 4.06189 13M19.4185 15H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>Switch Network</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 glass rounded-xl p-4 border-l-4 border-red-500 glow-border">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-red-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" />
                  <path d="M15 9L9 15M9 9L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="text-red-300 font-medium">{error}</p>
              </div>
            </div>
          )}

          {/* Welcome Card */}
          <div className="glass rounded-2xl p-8 mb-8 glow-border relative overflow-hidden group hover:shadow-glow-md transition-all duration-500">
            {/* Subtle gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/5 to-accent-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-white">
                  Welcome to <span className="gradient-text">Simple DApp</span>
                </h2>
              </div>
              <p className="text-gray-400 text-lg leading-relaxed">
                This is a beginner-friendly decentralized application that demonstrates blockchain interaction using React, Tailwind CSS, and ethers.js. Connect your MetaMask wallet to get started.
              </p>
            </div>
          </div>

          {/* Contract Interaction Component - only show if on correct network */}
          {!wrongNetwork && <ContractInteraction account={account} />}

          {/* Footer Info */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 glass rounded-full px-6 py-3">
              <span className="text-gray-400 text-sm">Built with</span>
              <span className="gradient-text font-semibold">React + Vite</span>
              <span className="text-gray-600">•</span>
              <span className="text-accent-cyan font-semibold">Tailwind CSS</span>
              <span className="text-gray-600">•</span>
              <span className="text-accent-purple font-semibold">ethers.js</span>
            </div>
            <p className="mt-3 text-sm text-gray-500">Blockchain Assignment Project</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
