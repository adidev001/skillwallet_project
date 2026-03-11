import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { formatRupee } from '../utils/formatCurrency';
import { 
  FaBars, 
  FaTimes, 
  FaChartLine, 
  FaHome,
  FaStore,
  FaBriefcase,
  FaEye,
  FaHistory,
  FaUserShield,
  FaSignOutAlt,
  FaUser
} from 'react-icons/fa';

const Navbar = () => {
  const { user, logout, isAdmin, userBalance } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  const navLinks = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: FaHome
    },
    {
      path: '/market',
      label: 'Market',
      icon: FaStore
    },
    {
      path: '/portfolio',
      label: 'Portfolio',
      icon: FaBriefcase
    },
    {
      path: '/watchlist',
      label: 'Watchlist',
      icon: FaEye
    },
    {
      path: '/transactions',
      label: 'Transactions',
      icon: FaHistory
    }
  ];

  // Add admin link if user is admin
  if (isAdmin) {
    navLinks.push({
      path: '/admin',
      label: 'Admin',
      icon: FaUserShield
    });
  }

  const NavLink = ({ to, children, icon: Icon, mobile = false }) => {
    const isActive = isActivePath(to);
    const baseClasses = mobile
      ? 'flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors'
      : 'flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors';
    
    const activeClasses = isActive
      ? mobile
        ? 'bg-primary-50 text-primary-700'
        : 'bg-primary-100 text-primary-700'
      : mobile
        ? 'hover:bg-gray-100'
        : 'text-gray-300 hover:text-white hover:bg-slate-800';

    return (
      <Link
        to={to}
        className={`${baseClasses} ${activeClasses}`}
        onClick={closeMobileMenu}
      >
        <Icon className={mobile ? 'w-5 h-5' : 'w-4 h-4'} />
        <span>{children}</span>
      </Link>
    );
  };

  return (
    <nav className="bg-slate-900 text-white shadow-lg fixed top-0 left-0 right-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link
              to="/dashboard"
              className="flex items-center space-x-2 text-xl font-bold hover:text-gray-200 transition-colors"
            >
              <FaChartLine className="text-primary-400" />
              <span>StockSim India</span>
              <span className="text-xs bg-orange-500 px-2 py-1 rounded-full font-normal">🇮🇳</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              {navLinks.map((link) => (
                <NavLink key={link.path} to={link.path} icon={link.icon}>
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* User Info and Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Balance Display */}
            <div className="bg-slate-800 px-3 py-2 rounded-lg">
              <div className="text-xs text-gray-400">Balance</div>
              <div className="text-sm font-semibold text-green-400">
                {formatRupee(userBalance)}
              </div>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-2 text-sm">
              <FaUser className="w-4 h-4 text-gray-400" />
              <span className="text-gray-300">{user?.name}</span>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
            >
              <FaSignOutAlt className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {isMobileMenuOpen ? (
                <FaTimes className="w-6 h-6" />
              ) : (
                <FaBars className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-800">
            {/* User Info */}
            <div className="bg-slate-700 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <FaUser className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium">{user?.name}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">{user?.email}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400">Balance</div>
                  <div className="text-sm font-semibold text-green-400">
                    {formatRupee(userBalance)}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            {navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} icon={link.icon} mobile>
                {link.label}
              </NavLink>
            ))}

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 w-full px-4 py-3 text-left text-red-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
            >
              <FaSignOutAlt className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;