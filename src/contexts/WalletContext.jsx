import { createContext, useContext, useState, useEffect } from 'react';
import { getWalletKit, isWalletConnected, getWalletAddress } from '../services/wallet.service.js';

const WalletContext = createContext();

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

export const WalletProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize wallet kit on mount
  useEffect(() => {
    const initializeWallet = () => {
      try {
        console.log('Initializing wallet...');
        // This will create the singleton instance
        getWalletKit();
        setIsInitialized(true);
        // Check connection status after a short delay to ensure kit is ready
        setTimeout(() => {
          checkConnectionStatus();
        }, 100);
      } catch (error) {
        console.error('Error initializing wallet:', error);
        setIsInitialized(true);
        setIsConnected(false);
      }
    };

    initializeWallet();
  }, []);

  const checkConnectionStatus = async () => {
    try {
      console.log('Checking connection status...');
      const connected = await isWalletConnected();
      console.log('Wallet connected status:', connected);
      setIsConnected(connected);
      
      if (connected) {
        try {
          const address = await getWalletAddress();
          console.log('Wallet address from check:', address);
          setWalletAddress(address);
        } catch (addressError) {
          console.error('Error getting wallet address:', addressError);
          setIsConnected(false);
          setWalletAddress('');
        }
      } else {
        console.log('Wallet not connected, clearing address');
        setWalletAddress('');
      }
    } catch (error) {
      console.error('Error checking connection status:', error);
      setIsConnected(false);
      setWalletAddress('');
    }
  };

  const updateWalletStatus = (connected, address = '') => {
    console.log('Updating wallet status:', { connected, address });
    setIsConnected(connected);
    setWalletAddress(address);
  };

  // Debug logging for state changes
  useEffect(() => {
    console.log('Wallet state changed:', { isConnected, walletAddress, isInitialized });
  }, [isConnected, walletAddress, isInitialized]);

  const value = {
    isConnected,
    walletAddress,
    isInitialized,
    updateWalletStatus,
    checkConnectionStatus
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}; 