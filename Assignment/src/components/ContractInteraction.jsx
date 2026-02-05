import React, { useState, useEffect } from 'react';
import { readValue, writeValue } from '../utils/ethereum';

/**
 * ContractInteraction Component
 * Handles reading from and writing to the smart contract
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
      
      setMessage({ type: 'success', text: 'Value fetched successfully!' });
    } catch (error) {
      console.error('Error fetching value:', error);
      setMessage({ 
        type: 'error', 
        text: error.message || 'Failed to fetch value from contract' 
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update value on blockchain (transaction)
   */
  const updateValue = async () => {
    if (!newValue || isNaN(newValue)) {
      setMessage({ type: 'error', text: 'Please enter a valid number' });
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
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
        <p className="text-yellow-800">
          Please connect your wallet to interact with the smart contract.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Display Current Value Section */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Read from Blockchain</h2>
        
        <div className="space-y-4">
          <button
            onClick={fetchValue}
            disabled={loading}
            className="w-full md:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Fetching...' : 'Get Current Value'}
          </button>

          {currentValue && (
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Current Value:</p>
              <p className="text-3xl font-bold text-gray-800">{currentValue}</p>
            </div>
          )}
        </div>
      </div>

      {/* Update Value Section */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Write to Blockchain</h2>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="newValue" className="block text-sm font-medium text-gray-700 mb-2">
              Enter New Value
            </label>
            <input
              id="newValue"
              type="number"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder="e.g., 42"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              disabled={txLoading}
            />
          </div>

          <button
            onClick={updateValue}
            disabled={txLoading || !newValue}
            className="w-full md:w-auto bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {txLoading ? 'Processing Transaction...' : 'Update Value'}
          </button>
        </div>
      </div>

      {/* Message Display */}
      {message.text && (
        <div className={`p-4 rounded-lg border-l-4 ${
          message.type === 'success' 
            ? 'bg-green-50 border-green-400 text-green-800'
            : message.type === 'error'
            ? 'bg-red-50 border-red-400 text-red-800'
            : 'bg-blue-50 border-blue-400 text-blue-800'
        }`}>
          <p className="font-medium">{message.text}</p>
        </div>
      )}

      {/* Info Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">How it works:</h3>
        <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
          <li>Reading data is free (no gas fees)</li>
          <li>Writing data requires a transaction (gas fees apply)</li>
          <li>MetaMask will prompt you to confirm transactions</li>
          <li>Wait for confirmation before the value updates</li>
        </ul>
      </div>
    </div>
  );
};

export default ContractInteraction;
