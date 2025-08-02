import React, { useState } from 'react';
import { Gift, Share2, Users, Trophy, Copy, Check } from 'lucide-react';

const ReferralSection: React.FC = () => {
  const [referralCode, setReferralCode] = useState('CNC-REF-ABC123');
  const [copied, setCopied] = useState(false);

  const copyReferralCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareUrl = `https://cnc-token.com/ref/${referralCode}`;

  return (
    <section id="referral" className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Referral Program</h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Earn 15% bonus tokens for every successful referral. Share the opportunity and grow together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Referral Benefits */}
          <div className="space-y-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex items-center space-x-3 mb-6">
                <Gift className="w-8 h-8 text-orange-400" />
                <h3 className="text-2xl font-bold text-white">How It Works</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Share Your Code</h4>
                    <p className="text-blue-200">Share your unique referral code with friends and colleagues.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">2</div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">They Purchase</h4>
                    <p className="text-blue-200">When someone uses your code to buy tokens, they get verified.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">3</div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Earn Rewards</h4>
                    <p className="text-blue-200">Receive 15% of their token purchase as bonus tokens instantly.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center">
                <Users className="w-8 h-8 text-orange-400 mx-auto mb-3" />
                <h4 className="text-2xl font-bold text-white">15%</h4>
                <p className="text-blue-200 text-sm">Bonus Tokens</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center">
                <Trophy className="w-8 h-8 text-orange-400 mx-auto mb-3" />
                <h4 className="text-2xl font-bold text-white">Instant</h4>
                <p className="text-blue-200 text-sm">Rewards</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center">
                <Gift className="w-8 h-8 text-orange-400 mx-auto mb-3" />
                <h4 className="text-2xl font-bold text-white">Unlimited</h4>
                <p className="text-blue-200 text-sm">Referrals</p>
              </div>
            </div>
          </div>

          {/* Referral Dashboard */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="flex items-center space-x-3 mb-6">
              <Share2 className="w-8 h-8 text-orange-400" />
              <h3 className="text-2xl font-bold text-white">Your Referral Dashboard</h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-blue-200 mb-2">Your Referral Code</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={referralCode}
                    readOnly
                    className="flex-1 bg-white/20 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-blue-300"
                  />
                  <button
                    onClick={copyReferralCode}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-200 mb-2">Referral Link</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={shareUrl}
                    readOnly
                    className="flex-1 bg-white/20 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-blue-300 text-sm"
                  />
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(shareUrl);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg transition-colors"
                  >
                    <Copy size={18} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/20 rounded-lg p-4">
                  <h4 className="text-2xl font-bold text-white">0</h4>
                  <p className="text-blue-200 text-sm">Total Referrals</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <h4 className="text-2xl font-bold text-white">0 CNC</h4>
                  <p className="text-blue-200 text-sm">Bonus Earned</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-white">Share on Social Media</h4>
                <div className="grid grid-cols-3 gap-3">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm transition-colors">
                    Twitter
                  </button>
                  <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg text-sm transition-colors">
                    Telegram
                  </button>
                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg text-sm transition-colors">
                    Discord
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Terms */}
        <div className="mt-12 bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h4 className="font-semibold text-white mb-3">Referral Terms & Conditions</h4>
          <ul className="text-blue-200 text-sm space-y-1">
            <li>• Referral bonus is calculated as 15% of the referred user's token purchase</li>
            <li>• Bonus tokens are distributed instantly after successful purchase confirmation</li>
            <li>• Same vesting schedule applies to bonus tokens as purchased tokens</li>
            <li>• Referral codes are case-sensitive and must be entered exactly</li>
            <li>• Self-referrals and circular referrals are not allowed</li>
            <li>• CNC Token reserves the right to modify referral terms with notice</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ReferralSection;