import React from 'react';
import { Wallet, Menu, X } from 'lucide-react';
import { WalletConnection } from '../types';

interface HeaderProps {
  wallet: WalletConnection;
  onConnectWallet: () => void;
  onDisconnectWallet: () => void;
}

const Header: React.FC<HeaderProps> = ({ wallet, onConnectWallet, onDisconnectWallet }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <header className="bg-blue-900/95 backdrop-blur-sm border-b border-blue-800/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <div>
                <h1 className="text-white text-xl font-bold">CNC Token</h1>
                <p className="text-blue-300 text-xs">BNB Chain</p>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#sale" className="text-blue-200 hover:text-white transition-colors">Token Sale</a>
            <a href="#tokenomics" className="text-blue-200 hover:text-white transition-colors">Tokenomics</a>
            <a href="#referral" className="text-blue-200 hover:text-white transition-colors">Referral</a>
            <a href="#contact" className="text-blue-200 hover:text-white transition-colors">Contact</a>
          </nav>

          <div className="flex items-center space-x-4">
            {wallet.isConnected ? (
              <div className="flex items-center space-x-3">
                <div className="hidden sm:block text-right">
                  <p className="text-white text-sm font-medium">{formatAddress(wallet.address!)}</p>
                  <p className="text-blue-300 text-xs">
                    {wallet.balance.bnb.toFixed(2)} BNB | {wallet.balance.usdt.toFixed(0)} USDT
                  </p>
                </div>
                <button
                  onClick={onDisconnectWallet}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={onConnectWallet}
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 rounded-lg font-medium flex items-center space-x-2 transition-all transform hover:scale-105"
              >
                <Wallet size={18} />
                <span>Connect Wallet</span>
              </button>
            )}

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-blue-800/90 rounded-lg mt-2 mb-4 p-4">
            <nav className="flex flex-col space-y-3">
              <a href="#sale" className="text-blue-200 hover:text-white transition-colors">Token Sale</a>
              <a href="#tokenomics" className="text-blue-200 hover:text-white transition-colors">Tokenomics</a>
              <a href="#referral" className="text-blue-200 hover:text-white transition-colors">Referral</a>
              <a href="#contact" className="text-blue-200 hover:text-white transition-colors">Contact</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;