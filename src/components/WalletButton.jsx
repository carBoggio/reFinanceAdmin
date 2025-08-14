import { useState, useRef, useEffect } from 'react';
import { useWallet } from '../contexts/WalletContext';
import { openWalletModal, disconnectWallet, setSelectedWallet, waitForConnection } from '../services/wallet.service';

const WalletButton = () => {
  const { isConnected, walletAddress, updateWalletStatus } = useWallet();
  const [isConnecting, setIsConnecting] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [connectedWalletInfo, setConnectedWalletInfo] = useState(null);
  const profileRef = useRef(null);

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      await openWalletModal({
        onWalletSelected: async (wallet) => {
          try {
            console.log('Wallet selected:', wallet);
            setConnectedWalletInfo(wallet);
            
            // Set the selected wallet in the kit
            console.log('Setting selected wallet in kit:', wallet.id);
            setSelectedWallet(wallet.id);
            
            // After wallet selection, wait for connection and get address
            console.log('Waiting for wallet connection...');
            const connected = await waitForConnection(5000);
            
            if (connected) {
              console.log('Wallet connected, getting address...');
              // Import getWalletAddress here to avoid circular dependency
              const { getWalletAddress } = await import('../services/wallet.service');
              const address = await getWalletAddress();
              console.log('Wallet address obtained:', address);
              updateWalletStatus(true, address);
            } else {
              console.error('Wallet connection timeout');
              updateWalletStatus(false);
              setConnectedWalletInfo(null);
            }
          } catch (error) {
            console.error('Error getting wallet address:', error);
            updateWalletStatus(false);
            setConnectedWalletInfo(null);
          } finally {
            setIsConnecting(false);
          }
        },
        onClosed: () => {
          console.log('Modal closed');
          setIsConnecting(false);
        },
        modalTitle: 'Conectar Wallet Stellar',
        notAvailableText: 'No hay wallets Stellar disponibles'
      });
    } catch (error) {
      console.error('Error opening wallet modal:', error);
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    try {
      disconnectWallet();
      updateWalletStatus(false);
      setConnectedWalletInfo(null);
      setShowProfileMenu(false);
    } catch (error) {
      console.error('Error disconnecting wallet:', error);
    }
  };

  const toggleProfileMenu = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  // Generate initials from wallet address
  const getInitials = (address) => {
    if (!address) return '?';
    return address.slice(2, 4).toUpperCase();
  };

  // Debug logging
  console.log('WalletButton render:', { isConnected, walletAddress, isConnecting, connectedWalletInfo });

  if (isConnecting) {
    return (
      <button className="bg-refinance-blue text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50" disabled>
        Conectando...
      </button>
    );
  }

  if (isConnected && walletAddress) {
    return (
      <div className="relative" ref={profileRef}>
        {/* Profile Button */}
        <button
          onClick={toggleProfileMenu}
          className="flex items-center space-x-3 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 transition-all duration-200 shadow-sm hover:shadow-md"
        >
          {/* Avatar */}
          <div className="w-8 h-8 bg-refinance-blue rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {getInitials(walletAddress)}
          </div>
          
          {/* Wallet Info */}
          <div className="text-left">
            <div className="text-sm font-medium text-gray-900">
              {connectedWalletInfo ? connectedWalletInfo.name : 'Wallet Stellar'}
            </div>
            <div className="text-xs text-gray-500 font-mono">
              {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
            </div>
          </div>
          
          {/* Dropdown Arrow */}
          <svg 
            className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Profile Dropdown Menu */}
        {showProfileMenu && (
          <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
            {/* Header */}
            <div className="px-4 py-3 border-b border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-refinance-blue rounded-full flex items-center justify-center text-white font-semibold text-lg">
                  {getInitials(walletAddress)}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    {connectedWalletInfo ? connectedWalletInfo.name : 'Wallet Stellar'}
                  </div>
                  <div className="text-xs text-gray-500 font-mono break-all">
                    {walletAddress}
                  </div>
                  {connectedWalletInfo && (
                    <div className="text-xs text-gray-400 mt-1">
                      Tipo: {connectedWalletInfo.type}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="py-1">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(walletAddress);
                  setShowProfileMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copiar Dirección</span>
              </button>
              
              <button
                onClick={() => {
                  // Aquí puedes agregar funcionalidad para ver transacciones
                  setShowProfileMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span>Ver Transacciones</span>
              </button>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-100 my-1"></div>

            {/* Disconnect Button */}
            <div className="px-4 py-2">
              <button
                onClick={handleDisconnect}
                className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md flex items-center space-x-2 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>Desconectar Wallet</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      className="bg-refinance-blue text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
      <span>Conectar Wallet Stellar</span>
    </button>
  );
};

export default WalletButton; 