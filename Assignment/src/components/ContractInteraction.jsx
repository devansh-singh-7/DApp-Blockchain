import React, { useState, useEffect } from 'react';
import { readValue, writeValue } from '../utils/ethereum';

/**
 * ContractInteraction Component
 * Modern glassmorphism design for blockchain interactions
 */
const ContractInteraction = ({ account }) => {
  const [currentValue, setCurrentValue] = useState('');
  const [newValue, setNewValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [txLoading, setTxLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  /**
   * Fetch current value from blockchain
   */
  const fetchValue = async () => {
    try {
      setLoading(true);
      setMessage({ type: '', text: '' });

      const value = await readValue();
      setCurrentValue(value);

      setMessage({ type: 'success', text: `Value fetched successfully: ${value}` });
    } catch (error) {
      console.error('Error fetching value:', error);
      let errorMessage = error.message;
      if (error.code === 'BAD_DATA') errorMessage = "Contract not found at this address (is it deployed on Sepolia?)";
      if (error.code === 'CALL_EXCEPTION') errorMessage = "Function call failed (check ABI or contract restrictions)";

      setMessage({
        type: 'error',
        text: errorMessage || 'Failed to fetch value'
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update value on blockchain (transaction)
   */
  // Regex pattern for valid non-negative integers (safe for uint256)
  const isValidInteger = (value) => /^[0-9]+$/.test(value);

  const updateValue = async () => {
    if (!newValue || !isValidInteger(newValue)) {
      setMessage({ type: 'error', text: 'Please enter a valid positive integer' });
      return;
    }

    try {
      setTxLoading(true);
      setMessage({ type: 'info', text: 'Transaction submitted. Waiting for confirmation...' });

      const receipt = await writeValue(newValue);

      setMessage({
        type: 'success',
        text: `Transaction successful! Block: ${receipt.blockNumber}`
      });

      // Clear input
      setNewValue('');

      // Refresh the value after transaction
      setTimeout(() => fetchValue(), 2000);

    } catch (error) {
      console.error('Error updating value:', error);

      // Handle user rejection
      if (error.code === 'ACTION_REJECTED') {
        setMessage({ type: 'error', text: 'Transaction rejected by user' });
      } else {
        setMessage({
          type: 'error',
          text: error.message || 'Transaction failed'
        });
      }
    } finally {
      setTxLoading(false);
    }
  };

  // Auto-fetch value when component mounts and account is connected
  useEffect(() => {
    if (account) {
      fetchValue();
    }
  }, [account]);

  // Show message if wallet is not connected
  if (!account) {
    return (
      <div className="glass rounded-2xl p-6 border-l-4 border-yellow-500/50 glow-border">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-yellow-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h3 className="text-yellow-300 font-semibold text-lg">Wallet Required</h3>
            <p className="text-gray-400">Please connect your wallet to interact with the smart contract.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Display Current Value Section */}
      <div className="glass rounded-2xl p-6 glow-border group hover:shadow-glow-sm transition-all duration-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-teal flex items-center justify-center">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 6V12L16 14M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-white">Read from Blockchain</h2>
        </div>

        <div className="space-y-4">
          <button
            onClick={fetchValue}
            disabled={loading}
            className="btn-cyan text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none hover:scale-105 active:scale-95 transition-all"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Fetching...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 4V9H4.58152M19.9381 11C19.446 7.05369 16.0796 4 12 4C8.64262 4 5.76829 6.06817 4.58152 9M4.58152 9H9M20 20V15H19.4185M19.4185 15C18.2317 17.9318 15.3574 20 12 20C7.92038 20 4.55399 16.9463 4.06189 13M19.4185 15H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Get Current Value</span>
              </>
            )}
          </button>

          {(currentValue || currentValue === '0' || currentValue === 0) && (
            <div className="glass-dark rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-cyan/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider font-medium">Current Value</p>
              <p className="text-5xl font-bold gradient-text">{currentValue}</p>
            </div>
          )}
        </div>
      </div>

      {/* Update Value Section */}
      <div className="glass rounded-2xl p-6 glow-border group hover:shadow-glow-sm transition-all duration-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.2322 5.23223L18.7678 8.76777M16.7322 3.73223C17.7085 2.75592 19.2915 2.75592 20.2678 3.73223C21.2441 4.70854 21.2441 6.29146 20.2678 7.26777L6.5 21.0355H3V17.4644L16.7322 3.73223Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-white">Write to Blockchain</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="newValue" className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
              Enter New Value
            </label>
            <input
              id="newValue"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={newValue}
              onChange={(e) => {
                // Only allow digits
                const val = e.target.value.replace(/[^0-9]/g, '');
                setNewValue(val);
              }}
              placeholder="e.g., 42"
              className="w-full px-4 py-3 glass-dark rounded-xl text-white placeholder-gray-500 focus:ring-2 focus:ring-accent-purple/50 border border-white/10"
              disabled={txLoading}
            />
          </div>

          <button
            onClick={updateValue}
            disabled={txLoading || !newValue}
            className="btn-glow text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none hover:scale-105 active:scale-95 transition-all"
          >
            {txLoading ? (
              <>
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Processing Transaction...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 19L12 5M12 5L5 12M12 5L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Update Value</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Message Display */}
      {message.text && (
        <div className={`glass rounded-xl p-4 flex items-center gap-3 border-l-4 ${message.type === 'success'
          ? 'border-green-500 bg-green-500/5'
          : message.type === 'error'
            ? 'border-red-500 bg-red-500/5'
            : 'border-accent-cyan bg-accent-cyan/5'
          }`}>
          {message.type === 'success' && (
            <svg className="w-5 h-5 text-green-400 flex-shrink-0" viewBox="0 0 24 24" fill="none">
              <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {message.type === 'error' && (
            <svg className="w-5 h-5 text-red-400 flex-shrink-0" viewBox="0 0 24 24" fill="none">
              <path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
          {message.type === 'info' && (
            <svg className="w-5 h-5 text-accent-cyan flex-shrink-0 animate-pulse" viewBox="0 0 24 24" fill="none">
              <path d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
          <p className={`font-medium ${message.type === 'success' ? 'text-green-300'
            : message.type === 'error' ? 'text-red-300'
              : 'text-accent-cyan'
            }`}>{message.text}</p>
        </div>
      )}

      {/* Info Section */}
      <div className="glass rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-purple via-accent-cyan to-accent-pink"></div>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple/20 to-accent-cyan/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-accent-cyan" viewBox="0 0 24 24" fill="none">
              <path d="M13 16H12V12H11M12 8H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <h3 className="font-bold text-white text-lg">How it works</h3>
        </div>

        <ul className="text-gray-400 space-y-3">
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">✓</span>
            <span>Reading data is <span className="text-green-400 font-medium">free</span> (no gas fees)</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-lg bg-accent-purple/20 text-accent-purple flex items-center justify-center flex-shrink-0 text-xs font-bold">⛽</span>
            <span>Writing data requires a <span className="text-accent-purple font-medium">transaction</span> (gas fees apply)</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">🦊</span>
            <span>MetaMask will prompt you to <span className="text-orange-400 font-medium">confirm</span> transactions</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-lg bg-accent-cyan/20 text-accent-cyan flex items-center justify-center flex-shrink-0 text-xs font-bold">⏳</span>
            <span>Wait for <span className="text-accent-cyan font-medium">confirmation</span> before the value updates</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ContractInteraction;
