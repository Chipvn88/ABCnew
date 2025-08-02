import React, { useState } from 'react';
import { Calendar, Target, Coins, Gift } from 'lucide-react';
import { TokenPhase } from '../types';
import PurchaseModal from './PurchaseModal';
import { getTokenPhases } from '../utils/web3';

interface TokenSaleProps {
  onPurchase: (amount: number, paymentMethod: 'USDT' | 'BNB', referralCode?: string) => void;
  isWalletConnected: boolean;
}

const TokenSale: React.FC<TokenSaleProps> = ({ onPurchase, isWalletConnected }) => {
  const [phases] = useState<TokenPhase[]>(getTokenPhases());
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedPhase, setSelectedPhase] = useState<TokenPhase | null>(null);

  const currentPhase = phases.find(p => p.isCurrent);
  const totalSold = phases.reduce((sum, phase) => sum + phase.tokensSold, 0);
  const totalAllocated = phases.reduce((sum, phase) => sum + phase.tokensAllocated, 0);
  const progressPercentage = (totalSold / totalAllocated) * 100;

  const handleBuyClick = (phase: TokenPhase) => {
    if (!isWalletConnected) {
      alert('Please connect your wallet first');
      return;
    }
    setSelectedPhase(phase);
    setShowPurchaseModal(true);
  };

  return (
    <section id="sale" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Token Sale Progress</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Secure your CNC tokens with our progressive pricing structure. Earlier phases offer better value.
          </p>
        </div>

        {/* Sale Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <Target className="w-8 h-8 text-blue-600" />
              <span className="text-sm font-medium text-gray-500">PROGRESS</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{progressPercentage.toFixed(1)}%</h3>
            <p className="text-gray-600">Tokens Sold</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <Coins className="w-8 h-8 text-orange-600" />
              <span className="text-sm font-medium text-gray-500">CURRENT PHASE</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Phase {currentPhase?.phase}</h3>
            <p className="text-gray-600">${currentPhase?.price.toFixed(2)} per token</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <Calendar className="w-8 h-8 text-green-600" />
              <span className="text-sm font-medium text-gray-500">TIME LEFT</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">23 Days</h3>
            <p className="text-gray-600">Sale Ends</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <Gift className="w-8 h-8 text-purple-600" />
              <span className="text-sm font-medium text-gray-500">AIRDROP</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">1M CNC</h3>
            <p className="text-gray-600">Retroactive Rewards</p>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 mb-12">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Overall Sale Progress</h3>
            <span className="text-sm font-medium text-gray-600">
              {totalSold.toLocaleString()} / {totalAllocated.toLocaleString()} CNC
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className="bg-gradient-to-r from-blue-600 to-orange-600 h-4 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 mt-2">{progressPercentage.toFixed(1)}% completed</p>
        </div>

        {/* Phase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {phases.map((phase) => {
            const phaseProgress = (phase.tokensSold / phase.tokensAllocated) * 100;
            
            return (
              <div 
                key={phase.phase} 
                className={`bg-white rounded-xl p-6 shadow-lg border-2 transition-all duration-300 ${
                  phase.isCurrent 
                    ? 'border-orange-500 shadow-orange-200' 
                    : phase.isCompleted 
                      ? 'border-green-500 shadow-green-200' 
                      : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Phase {phase.phase}</h3>
                  {phase.isCompleted && (
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      Completed
                    </span>
                  )}
                  {phase.isCurrent && (
                    <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                      Active
                    </span>
                  )}
                </div>

                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-2xl font-bold text-blue-600">${phase.price.toFixed(2)}</span>
                    <span className="text-sm text-gray-600">per token</span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                    <div 
                      className={`h-3 rounded-full transition-all duration-500 ${
                        phase.isCompleted 
                          ? 'bg-green-500' 
                          : phase.isCurrent 
                            ? 'bg-gradient-to-r from-orange-500 to-orange-600' 
                            : 'bg-gray-400'
                      }`}
                      style={{ width: phase.isCompleted ? '100%' : `${phaseProgress}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{phase.tokensSold.toLocaleString()} sold</span>
                    <span>{phase.tokensAllocated.toLocaleString()} total</span>
                  </div>
                </div>

                <button
                  onClick={() => handleBuyClick(phase)}
                  disabled={phase.isCompleted || !phase.isCurrent}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all ${
                    phase.isCompleted
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : phase.isCurrent
                        ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white transform hover:scale-105'
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {phase.isCompleted ? '100% Completed' : phase.isCurrent ? 'Buy Now' : 'Coming Soon'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Purchase Modal */}
        {showPurchaseModal && selectedPhase && (
          <PurchaseModal
            phase={selectedPhase}
            onClose={() => setShowPurchaseModal(false)}
            onPurchase={onPurchase}
          />
        )}
      </div>
    </section>
  );
};

export default TokenSale;