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
      <div className="card bg-yellow-900/20 border-yellow-500/30 p-5">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6 text-yellow-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <div>
            <h3 className="text-yellow-300 font-semibold">Wallet Required</h3>
            <p className="text-slate-400 text-sm">Please connect your wallet to interact with the smart contract.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Display Current Value Section */}
      <div className="card card-hover p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Read from Blockchain</h2>

        <div className="space-y-4">
          <button
            onClick={fetchValue}
            disabled={loading}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-5 py-2.5 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Fetching...' : 'Get Current Value'}
          </button>

          {(currentValue || currentValue === '0' || currentValue === 0) && (
            <div className="bg-slate-900 rounded-lg p-5 border border-slate-700">
              <p className="text-sm text-slate-400 mb-1">Current Value</p>
              <p className="text-4xl font-bold text-white">{currentValue}</p>
            </div>
          )}
        </div>
      </div>

      {/* Update Value Section */}
      <div className="card card-hover p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Write to Blockchain</h2>

        <div className="space-y-4">
          <div>
            <label htmlFor="newValue" className="block text-sm font-medium text-slate-400 mb-2">
              Enter New Value
            </label>
            <input
              id="newValue"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={newValue}
              onChange={(e) => {
                const val = e.target.value.replace(/[^0-9]/g, '');
                setNewValue(val);
              }}
              placeholder="e.g., 42"
              className="w-full px-4 py-2.5 bg-slate-900 rounded-lg text-white placeholder-slate-500 border border-slate-700 focus:border-indigo-500"
              disabled={txLoading}
            />
          </div>

          <button
            onClick={updateValue}
            disabled={txLoading || !newValue}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {txLoading ? 'Processing...' : 'Update Value'}
          </button>
        </div>
      </div>

      {/* Message Display */}
      {message.text && (
        <div className={`card p-4 flex items-center gap-3 ${message.type === 'success'
            ? 'bg-green-900/20 border-green-500/30'
            : message.type === 'error'
              ? 'bg-red-900/20 border-red-500/30'
              : 'bg-blue-900/20 border-blue-500/30'
          }`}>
          <p className={`${message.type === 'success' ? 'text-green-300'
              : message.type === 'error' ? 'text-red-300'
                : 'text-blue-300'
            }`}>{message.text}</p>
        </div>
      )}
    </div>
  );
};

export default ContractInteraction;
