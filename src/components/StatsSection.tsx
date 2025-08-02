import React from 'react';
import { PieChart, BarChart3, TrendingUp, Users, Coins, Calendar } from 'lucide-react';

const StatsSection: React.FC = () => {
  return (
    <section id="tokenomics" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Tokenomics & Distribution</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transparent and fair token distribution designed for long-term sustainability and growth.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Token Distribution Chart */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <PieChart className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">Token Distribution</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-orange-500 rounded"></div>
                  <span className="font-medium text-gray-900">Private Sale</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-gray-900">4,000,000 CNC</span>
                  <p className="text-sm text-gray-600">50%</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <span className="font-medium text-gray-900">Liquidity Pool</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-gray-900">2,000,000 CNC</span>
                  <p className="text-sm text-gray-600">25%</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span className="font-medium text-gray-900">Airdrop/Rewards</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-gray-900">1,000,000 CNC</span>
                  <p className="text-sm text-gray-600">12.5%</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-purple-500 rounded"></div>
                  <span className="font-medium text-gray-900">Team & Development</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-gray-900">1,000,000 CNC</span>
                  <p className="text-sm text-gray-600">12.5%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Vesting Schedule */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Calendar className="w-8 h-8 text-orange-600" />
              <h3 className="text-2xl font-bold text-gray-900">Vesting Schedule</h3>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-900">At Listing</span>
                  <span className="font-bold text-green-600">50%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '50%' }}></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">Immediate unlock upon DEX listing</p>
              </div>
              
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-900">Month 1</span>
                  <span className="font-bold text-orange-600">25%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">Linear vesting after 30 days</p>
              </div>
              
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-900">Month 2</span>
                  <span className="font-bold text-blue-600">25%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">Final vesting after 60 days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <Coins className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-900">8M</h3>
            <p className="text-gray-600 text-sm">Total Supply</p>
          </div>
          
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-900">4M</h3>
            <p className="text-gray-600 text-sm">Private Sale</p>
          </div>
          
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <BarChart3 className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-900">2M</h3>
            <p className="text-gray-600 text-sm">Liquidity</p>
          </div>
          
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <Users className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-900">1M</h3>
            <p className="text-gray-600 text-sm">Airdrop</p>
          </div>
          
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <Calendar className="w-8 h-8 text-red-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-900">30</h3>
            <p className="text-gray-600 text-sm">Sale Days</p>
          </div>
          
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <TrendingUp className="w-8 h-8 text-indigo-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-900">15%</h3>
            <p className="text-gray-600 text-sm">Referral</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;