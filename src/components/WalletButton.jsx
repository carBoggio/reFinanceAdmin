import { useState } from 'react';
import { useWallet } from '../contexts/WalletContext';
import { openWalletModal, disconnectWallet } from '../services/wallet.service';

const WalletButton = () => {
  const { isConnected, walletAddress, updateWalletStatus } = useWallet();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      await openWalletModal({
        onWalletSelected: async (wallet) => {
          try {
            const address = await wallet.getAddress();
            updateWalletStatus(true, address);
          } catch (error) {
            console.error('Error getting wallet address:', error);
            updateWalletStatus(false);
          }
        },
        onClosed: () => {
          setIsConnecting(false);
        },
        modalTitle: 'Conectar Wallet',
        notAvailableText: 'No hay wallets disponibles'
      });
    } catch (error) {
      console.error('Error opening wallet modal:', error);
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    disconnectWallet();
    updateWalletStatus(false);
  };

  if (isConnecting) {
    return (
      <button className="bg-refinance-blue text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50" disabled>
        Conectando...
      </button>
    );
  }

  if (isConnected) {
    return (
      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-600 truncate max-w-24">
          {walletAddress.slice(0, 8)}...{walletAddress.slice(-6)}
        </span>
        <button
          onClick={handleDisconnect}
          className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition-colors text-sm"
        >
          Desconectar
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      className="bg-refinance-blue text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
    >
      Conectar Wallet
    </button>
  );
};

export default WalletButton; 