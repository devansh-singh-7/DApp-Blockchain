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
    <div className="min-h-screen">
      {/* Header */}
      <Header account={account} onConnect={handleConnect} />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 pt-24">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Wrong Network Warning */}
          {wrongNetwork && (
            <div className="card bg-orange-900/20 border-orange-500/30 p-5">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <svg className="w-6 h-6 text-orange-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 9V13M12 17H12.01M5.07183 19H18.9282C20.4678 19 21.4301 17.3333 20.6603 16L13.7321 4C12.9623 2.66667 11.0378 2.66667 10.268 4L3.33978 16C2.56998 17.3333 3.53223 19 5.07183 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div>
                    <h3 className="text-orange-300 font-semibold">Wrong Network</h3>
                    <p className="text-slate-400 text-sm">Please switch to <span className="text-white">{networkInfo.networkName}</span></p>
                  </div>
                </div>
                <button
                  onClick={handleSwitchNetwork}
                  disabled={switching}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {switching ? 'Switching...' : 'Switch Network'}
                </button>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="card bg-red-900/20 border-red-500/30 p-4">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-red-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" />
                  <path d="M15 9L9 15M9 9L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="text-red-300">{error}</p>
              </div>
            </div>
          )}

          {/* Contract Interaction Component - only show if on correct network */}
          {!wrongNetwork && <ContractInteraction account={account} />}
        </div>
      </main>
    </div>
  );
}

export default App;
