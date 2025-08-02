import React, { useState } from 'react';
import { X, CreditCard, Coins, Gift } from 'lucide-react';
import { TokenPhase } from '../types';

interface PurchaseModalProps {
  phase: TokenPhase;
  onClose: () => void;
  onPurchase: (amount: number, paymentMethod: 'USDT' | 'BNB', referralCode?: string) => void;
}

const PurchaseModal: React.FC<PurchaseModalProps> = ({ phase, onClose, onPurchase }) => {
  const [amount, setAmount] = useState<number>(100);
  const [paymentMethod, setPaymentMethod] = useState<'USDT' | 'BNB'>('USDT');
  const [referralCode, setReferralCode] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);

  const tokenAmount = amount / phase.price;
  const referralBonus = tokenAmount * 0.15;

  const handlePurchase = async () => {
    if (amount < 100 || amount > 2000) {
      alert('Investment amount must be between $100 and $2,000');
      return;
    }

    setIsProcessing(true);
    
    try {
      await onPurchase(amount, paymentMethod, referralCode || undefined);
      onClose();
    } catch (error) {
      console.error('Purchase failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Buy CNC Tokens</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">Phase {phase.phase} Details</h3>
          <div className="space-y-1 text-sm text-blue-800">
            <p>Price: <span className="font-medium">${phase.price.toFixed(2)} per CNC</span></p>
            <p>Network: <span className="font-medium">BNB Chain</span></p>
            <p>Distribution: <span className="font-medium">Instant after confirmation</span></p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Investment Amount (USD)
            </label>
            <input
              type="number"
              min="100"
              max="2000"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="100"
            />
            <p className="text-xs text-gray-500 mt-1">Minimum: $100 | Maximum: $2,000</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment Method
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setPaymentMethod('USDT')}
                className={`p-3 rounded-lg border-2 transition-all flex items-center justify-center space-x-2 ${
                  paymentMethod === 'USDT' 
                    ? 'border-blue-500 bg-blue-50 text-blue-700' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <CreditCard size={18} />
                <span className="font-medium">USDT</span>
              </button>
              <button
                onClick={() => setPaymentMethod('BNB')}
                className={`p-3 rounded-lg border-2 transition-all flex items-center justify-center space-x-2 ${
                  paymentMethod === 'BNB' 
                    ? 'border-blue-500 bg-blue-50 text-blue-700' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Coins size={18} />
                <span className="font-medium">BNB</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Referral Code (Optional)
            </label>
            <input
              type="text"
              value={referralCode}
              onChange={(e) => setReferralCode(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter referral code"
            />
          </div>

          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <h4 className="font-medium text-gray-900">Purchase Summary</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Investment:</span>
                <span className="font-medium">${amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">CNC Tokens:</span>
                <span className="font-medium">{tokenAmount.toFixed(2)} CNC</span>
              </div>
              {referralCode && (
                <div className="flex justify-between text-green-600">
                  <span className="flex items-center space-x-1">
                    <Gift size={14} />
                    <span>Referral Bonus:</span>
                  </span>
                  <span className="font-medium">+{referralBonus.toFixed(2)} CNC</span>
                </div>
              )}
              <div className="border-t pt-2 flex justify-between font-semibold">
                <span>Total CNC:</span>
                <span>{(tokenAmount + (referralCode ? referralBonus : 0)).toFixed(2)} CNC</span>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
            <h5 className="font-medium text-orange-900 mb-1">Token Distribution</h5>
            <ul className="text-sm text-orange-800 space-y-1">
              <li>• 50% unlocked at listing</li>
              <li>• 25% unlocked after 1 month</li>
              <li>• 25% unlocked after 2 months</li>
            </ul>
          </div>

          <button
            onClick={handlePurchase}
            disabled={isProcessing || amount < 100 || amount > 2000}
            className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all ${
              isProcessing || amount < 100 || amount > 2000
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transform hover:scale-105'
            }`}
          >
            {isProcessing ? 'Processing...' : `Purchase ${tokenAmount.toFixed(2)} CNC`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PurchaseModal;