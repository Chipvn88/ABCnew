import React, { useState } from 'react';
import { X, Wallet, Loader } from 'lucide-react';

interface WalletModalProps {
  onClose: () => void;
  onConnect: (walletType: 'metamask' | 'okx') => void;
}

const WalletModal: React.FC<WalletModalProps> = ({ onClose, onConnect }) => {
  const [connecting, setConnecting] = useState<string | null>(null);

  const handleConnect = async (walletType: 'metamask' | 'okx') => {
    setConnecting(walletType);
    try {
      await onConnect(walletType);
      onClose();
    } catch (error) {
      console.error('Wallet connection failed:', error);
    } finally {
      setConnecting(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Connect Wallet</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => handleConnect('metamask')}
            disabled={connecting !== null}
            className="w-full flex items-center justify-between p-4 border-2 border-gray-200 hover:border-orange-300 hover:bg-orange-50 rounded-xl transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                <Wallet className="w-5 h-5 text-orange-600" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">MetaMask</h3>
                <p className="text-sm text-gray-600">Connect using MetaMask wallet</p>
              </div>
            </div>
            {connecting === 'metamask' && <Loader className="w-5 h-5 animate-spin text-orange-600" />}
          </button>

          <button
            onClick={() => handleConnect('okx')}
            disabled={connecting !== null}
            className="w-full flex items-center justify-between p-4 border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 rounded-xl transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                <Wallet className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">OKX Web3 Wallet</h3>
                <p className="text-sm text-gray-600">Connect using OKX wallet</p>
              </div>
            </div>
            {connecting === 'okx' && <Loader className="w-5 h-5 animate-spin text-blue-600" />}
          </button>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            By connecting your wallet, you agree to our Terms of Service and acknowledge that you have read our Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WalletModal;