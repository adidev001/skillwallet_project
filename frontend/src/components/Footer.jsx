import { FaChartLine, FaGithub, FaHeart } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-400 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-3">
              <FaChartLine className="text-blue-400" />
              <span>StockSim India</span>
              <span className="text-xs bg-orange-500 px-2 py-0.5 rounded-full font-normal">🇮🇳</span>
            </div>
            <p className="text-sm leading-relaxed">
              A virtual stock trading simulation platform for the Indian market. 
              Practice trading with ₹10,00,000 virtual money — zero risk, real learning.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/dashboard" className="hover:text-white transition">Dashboard</a></li>
              <li><a href="/market" className="hover:text-white transition">Market</a></li>
              <li><a href="/portfolio" className="hover:text-white transition">Portfolio</a></li>
              <li><a href="/watchlist" className="hover:text-white transition">Watchlist</a></li>
              <li><a href="/transactions" className="hover:text-white transition">Transactions</a></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-semibold mb-3">Disclaimer</h4>
            <p className="text-sm leading-relaxed">
              This is a simulation platform for educational purposes only. 
              No real money is involved. Stock prices are simulated and do not 
              reflect actual market conditions.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            © {new Date().getFullYear()} StockSim India. All rights reserved.
          </p>
          <p className="text-sm flex items-center gap-1">
            Made with <FaHeart className="text-red-500" /> for learning
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
