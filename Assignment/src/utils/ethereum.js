import { ethers } from 'ethers';
import { CONTRACT_ADDRESS } from '../config/contractConfig';
import contractABI from '../abi/contractABI.json';

/**
 * Check if MetaMask is installed
 */
export const isMetaMaskInstalled = () => {
  return typeof window.ethereum !== 'undefined';
};

/**
 * Connect to MetaMask wallet
 * Returns the connected wallet address
 */
export const connectWallet = async () => {
  try {
    if (!isMetaMaskInstalled()) {
      throw new Error('MetaMask is not installed. Please install MetaMask extension.');
    }

    // Request account access
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts',
    });

    return accounts[0];
  } catch (error) {
    console.error('Error connecting wallet:', error);
    throw error;
  }
};

/**
 * Get the provider (read-only)
 */
export const getProvider = () => {
  if (!isMetaMaskInstalled()) {
    throw new Error('MetaMask is not installed');
  }
  return new ethers.BrowserProvider(window.ethereum);
};

/**
 * Get the signer (for transactions)
 */
export const getSigner = async () => {
  const provider = getProvider();
  return await provider.getSigner();
};

/**
 * Get contract instance for reading data
 */
export const getContract = async () => {
  const provider = getProvider();
  return new ethers.Contract(CONTRACT_ADDRESS, contractABI, provider);
};

/**
 * Get contract instance for writing data (transactions)
 */
export const getContractWithSigner = async () => {
  const signer = await getSigner();
  return new ethers.Contract(CONTRACT_ADDRESS, contractABI, signer);
};

/**
 * Read function: Get value from smart contract
 */
export const readValue = async () => {
  try {
    const contract = await getContract();
    const value = await contract.getValue();
    return value.toString();
  } catch (error) {
    console.error('Error reading value:', error);
    throw error;
  }
};

/**
 * Write function: Set value in smart contract
 * @param {string|number} newValue - The new value to set
 */
export const writeValue = async (newValue) => {
  try {
    const contract = await getContractWithSigner();
    
    // Execute transaction
    const tx = await contract.setValue(newValue);
    
    // Wait for transaction to be mined
    const receipt = await tx.wait();
    
    return receipt;
  } catch (error) {
    console.error('Error writing value:', error);
    throw error;
  }
};

/**
 * Format wallet address (shortened version)
 * Example: 0x1234...5678
 */
export const formatAddress = (address) => {
  if (!address) return '';
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
};

/**
 * Listen for account changes
 */
export const onAccountsChanged = (callback) => {
  if (!isMetaMaskInstalled()) return;
  
  window.ethereum.on('accountsChanged', (accounts) => {
    callback(accounts[0] || null);
  });
};

/**
 * Listen for chain/network changes
 */
export const onChainChanged = (callback) => {
  if (!isMetaMaskInstalled()) return;
  
  window.ethereum.on('chainChanged', () => {
    // Reload the page on network change (recommended by MetaMask)
    callback();
  });
};
