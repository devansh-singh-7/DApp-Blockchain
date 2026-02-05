import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CHAIN_ID, NETWORK_NAME } from '../config/contractConfig';
import contractABI from '../abi/contractABI.json';

/**
 * Check if MetaMask is installed
 */
export const isMetaMaskInstalled = () => {
  return typeof window.ethereum !== 'undefined';
};

/**
 * Get the current chain ID from MetaMask
 */
export const getCurrentChainId = async () => {
  if (!isMetaMaskInstalled()) return null;

  const chainIdHex = await window.ethereum.request({ method: 'eth_chainId' });
  return parseInt(chainIdHex, 16);
};

/**
 * Check if user is on the correct network
 */
export const isCorrectNetwork = async () => {
  const currentChainId = await getCurrentChainId();
  return currentChainId === CHAIN_ID;
};

/**
 * Get network info for display
 * updated for HMR
 */
export const getNetworkInfo = () => ({
  chainId: CHAIN_ID,
  networkName: NETWORK_NAME,
});

/**
 * Request MetaMask to switch to the correct network
 */
export const switchNetwork = async () => {
  if (!isMetaMaskInstalled()) {
    throw new Error('MetaMask is not installed');
  }

  const chainIdHex = '0x' + CHAIN_ID.toString(16);

  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: chainIdHex }],
    });
    return true;
  } catch (error) {
    // Error code 4902 means the chain hasn't been added to MetaMask
    if (error.code === 4902) {
      throw new Error(`Please add ${NETWORK_NAME} to MetaMask manually.`);
    }
    throw error;
  }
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
 * Returns a cleanup function to remove the listener
 */
export const onAccountsChanged = (callback) => {
  if (!isMetaMaskInstalled()) return () => { };

  const handler = (accounts) => {
    callback(accounts[0] || null);
  };

  window.ethereum.on('accountsChanged', handler);

  // Return cleanup function
  return () => {
    window.ethereum.removeListener('accountsChanged', handler);
  };
};

/**
 * Listen for chain/network changes
 * Returns a cleanup function to remove the listener
 */
export const onChainChanged = (callback) => {
  if (!isMetaMaskInstalled()) return () => { };

  const handler = () => {
    callback();
  };

  window.ethereum.on('chainChanged', handler);

  // Return cleanup function
  return () => {
    window.ethereum.removeListener('chainChanged', handler);
  };
};
