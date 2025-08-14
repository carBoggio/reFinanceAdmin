import {
  StellarWalletsKit,
  WalletNetwork,
  allowAllModules
} from '@creit.tech/stellar-wallets-kit';

// Singleton instance to ensure only one instance is created
let kitInstance = null;

/**
 * Get or create the StellarWalletsKit instance
 * @returns {StellarWalletsKit} The kit instance
 */
export const getWalletKit = () => {
  if (!kitInstance) {
    console.log('Creating new StellarWalletsKit instance...');
    kitInstance = new StellarWalletsKit({
      network: WalletNetwork.TESTNET,
      modules: allowAllModules(),
    });
    console.log('StellarWalletsKit instance created:', kitInstance);
    console.log('Available methods:', Object.getOwnPropertyNames(Object.getPrototypeOf(kitInstance)));
  }
  return kitInstance;
};

/**
 * Set the selected wallet
 * @param {string} walletId - The wallet ID to set
 */
export const setSelectedWallet = (walletId) => {
  const kit = getWalletKit();
  try {
    console.log('Setting selected wallet:', walletId);
    kit.setWallet(walletId);
    console.log('Wallet set successfully');
  } catch (error) {
    console.error('Error setting wallet:', error);
    throw error;
  }
};

/**
 * Wait for wallet to be connected
 * @param {number} maxWaitTime - Maximum time to wait in milliseconds
 * @returns {Promise<boolean>} True if connected, false if timeout
 */
export const waitForConnection = async (maxWaitTime = 5000) => {
  const kit = getWalletKit();
  const startTime = Date.now();
  
  while (Date.now() - startTime < maxWaitTime) {
    try {
      // Try to get address to check if connected
      await kit.getAddress();
      return true;
    } catch (error) {
      // If we can't get address, wallet is not connected yet
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }
  
  return false;
};

/**
 * Open wallet selection modal
 * @param {Object} params - Modal parameters
 * @param {Function} params.onWalletSelected - Callback when wallet is selected
 * @param {Function} params.onClosed - Callback when modal is closed
 * @param {string} params.modalTitle - Custom modal title
 * @param {string} params.notAvailableText - Custom not available text
 */
export const openWalletModal = async (params) => {
  console.log('Opening wallet modal with params:', params);
  const kit = getWalletKit();
  console.log('Kit instance for modal:', kit);
  
  // Log available wallets before opening modal
  console.log('Available wallets before modal:', kit.modules);
  
  try {
    const result = await kit.openModal(params);
    console.log('Modal opened successfully:', result);
    return result;
  } catch (error) {
    console.error('Error opening modal:', error);
    throw error;
  }
};

/**
 * Get current wallet address
 * @returns {Promise<string>} The wallet address
 */
export const getWalletAddress = async () => {
  const kit = getWalletKit();
  console.log('Getting wallet address from kit:', kit);
  try {
    const { address } = await kit.getAddress();
    console.log('Address obtained from kit:', address);
    return address;
  } catch (error) {
    console.error('Error getting wallet address:', error);
    throw error;
  }
};

/**
 * Check if wallet is connected
 * @returns {Promise<boolean>} True if wallet is connected
 */
export const isWalletConnected = async () => {
  const kit = getWalletKit();
  console.log('Checking if wallet is connected, kit:', kit);
  try {
    // Try to get address to check if connected
    await kit.getAddress();
    console.log('Wallet is connected (can get address)');
    return true;
  } catch (error) {
    console.log('Wallet not connected (cannot get address):', error.message);
    return false;
  }
};

/**
 * Disconnect wallet
 */
export const disconnectWallet = () => {
  const kit = getWalletKit();
  console.log('Disconnecting wallet, kit:', kit);
  try {
    // Check if disconnect method exists
    if (typeof kit.disconnect === 'function') {
      kit.disconnect();
      console.log('Wallet disconnected successfully');
    } else {
      console.log('Disconnect method not available, clearing state only');
    }
  } catch (error) {
    console.error('Error disconnecting wallet:', error);
  }
};
