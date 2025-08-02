import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TokenSale from './components/TokenSale';
import StatsSection from './components/StatsSection';
import ReferralSection from './components/ReferralSection';
import Footer from './components/Footer';
import WalletModal from './components/WalletModal';
import { WalletConnection } from './types';
import { connectWallet, disconnectWallet, processPurchase } from './utils/web3';

function App() {
  const [wallet, setWallet] = useState<WalletConnection>({
    address: null,
    isConnected: false,
    balance: { bnb: 0, usdt: 0 }
  });
  const [showWalletModal, setShowWalletModal] = useState(false);

  const handleConnectWallet = async (walletType: 'metamask' | 'okx') => {
    try {
      const connection = await connectWallet(walletType);
      setWallet(connection);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };

  const handleDisconnectWallet = () => {
    setWallet(disconnectWallet());
  };

  const handlePurchase = async (amount: number, paymentMethod: 'USDT' | 'BNB', referralCode?: string) => {
    try {
      const result = await processPurchase({ amount, paymentMethod, referralCode });
      
      if (result.success) {
        alert(`Purchase successful! Transaction hash: ${result.txHash}\n\nTokens will be distributed instantly after blockchain confirmation.`);
      } else {
        alert(`Purchase failed: ${result.error}`);
      }
    } catch (error) {
      console.error('Purchase error:', error);
      alert('Purchase failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        wallet={wallet}
        onConnectWallet={() => setShowWalletModal(true)}
        onDisconnectWallet={handleDisconnectWallet}
      />
      
      <Hero />
      
      <TokenSale 
        onPurchase={handlePurchase}
        isWalletConnected={wallet.isConnected}
      />
      
      <StatsSection />
      
      <ReferralSection />
      
      <Footer />

      {showWalletModal && (
        <WalletModal
          onClose={() => setShowWalletModal(false)}
          onConnect={handleConnectWallet}
        />
      )}
    </div>
  );
}

export default App;