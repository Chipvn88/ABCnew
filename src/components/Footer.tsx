import React from 'react';
import { Twitter, Send, Globe, MessageCircle, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <div>
                <h1 className="text-white text-xl font-bold">CNC Token</h1>
                <p className="text-gray-400 text-xs">BNB Chain</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Revolutionary token project on BNB Chain with fair distribution, 
              transparent tokenomics, and immediate rewards system.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <MapPin size={16} />
              <span>Decentralized • Global</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#sale" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">Token Sale</a></li>
              <li><a href="#tokenomics" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">Tokenomics</a></li>
              <li><a href="#referral" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">Referral Program</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">Whitepaper</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">Audit Report</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">Risk Disclaimer</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">Cookie Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">Compliance</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Connect With Us</h3>
            <div className="space-y-3">
              <a 
                href="https://twitter.com/cnctoken" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-400 hover:text-blue-400 transition-colors group"
              >
                <div className="w-8 h-8 bg-gray-800 group-hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                  <Twitter size={16} />
                </div>
                <span className="text-sm">@cnctoken</span>
              </a>
              
              <a 
                href="https://t.me/cnctoken" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-400 hover:text-blue-400 transition-colors group"
              >
                <div className="w-8 h-8 bg-gray-800 group-hover:bg-blue-500 rounded-lg flex items-center justify-center transition-colors">
                  <Send size={16} />
                </div>
                <span className="text-sm">Telegram</span>
              </a>
              
              <a 
                href="https://cnctoken.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-400 hover:text-orange-400 transition-colors group"
              >
                <div className="w-8 h-8 bg-gray-800 group-hover:bg-orange-600 rounded-lg flex items-center justify-center transition-colors">
                  <Globe size={16} />
                </div>
                <span className="text-sm">Official Website</span>
              </a>
              
              <a 
                href="https://discord.gg/cnctoken" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-400 hover:text-indigo-400 transition-colors group"
              >
                <div className="w-8 h-8 bg-gray-800 group-hover:bg-indigo-600 rounded-lg flex items-center justify-center transition-colors">
                  <MessageCircle size={16} />
                </div>
                <span className="text-sm">Discord</span>
              </a>
              
              <a 
                href="mailto:support@cnctoken.com"
                className="flex items-center space-x-3 text-gray-400 hover:text-green-400 transition-colors group"
              >
                <div className="w-8 h-8 bg-gray-800 group-hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors">
                  <Mail size={16} />
                </div>
                <span className="text-sm">support@cnctoken.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-12">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © 2025 CNC Token. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Built on BNB Chain • Powered by Innovation
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-400 text-xs">Network: Online</span>
              </div>
              <div className="text-gray-400 text-xs">
                Contract: Verified ✓
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-xs text-center leading-relaxed">
            <strong>Disclaimer:</strong> Cryptocurrency investments carry significant risk. 
            Past performance does not guarantee future results. Please conduct your own research 
            and consult with financial advisors before making any investment decisions. 
            CNC Token is not available to residents of restricted jurisdictions.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;