import React, { useState } from 'react';
import { Trophy } from 'lucide-react';

import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, 
  Upload, 
  Rocket, 
  LayoutDashboard, 
  Settings, 
  Menu, 
  Search, 
  User, 
  LogOut,
  X,
  BookOpen
} from 'lucide-react';
import clsx from 'clsx';
import { connectWallet } from '../lib/blockchain';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [wallet, setWallet] = useState<string | null>(null);

  const navItems = [
    { name: 'Home', icon: Home, path: '/home' },
    { name: 'Upload', icon: Upload, path: '/upload' },
    { name: 'Launchpad', icon: Rocket, path: '/launchpad' },
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Achievements', icon: Trophy, path: '/achievements' },

    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  const handleConnect = async () => {
    const address = await connectWallet();
    if (address) setWallet(address);
  };

  const handleLogout = () => {
    // Clear session logic here
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-brand-black text-white flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-64 bg-brand-panel border-r border-gray-800 transition-transform duration-200 lg:translate-x-0 lg:static lg:block",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="h-16 flex items-center px-6 border-b border-gray-800">
          <span className="text-2xl font-bold text-brand-orange">StreamChain</span>
          <button 
            className="ml-auto lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium",
                  isActive 
                    ? "bg-brand-orange text-white" 
                    : "text-brand-gray hover:bg-gray-800 hover:text-white"
                )}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Bottom User Section */}
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-800">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-900/50">
            <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium truncate">Demo User</p>
              <p className="text-xs text-brand-gray truncate">
                {wallet ? `${wallet.slice(0, 6)}...${wallet.slice(-4)}` : 'No Wallet'}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Navbar */}
        <header className="h-16 bg-brand-black/90 backdrop-blur border-b border-gray-800 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 text-white hover:bg-gray-800 rounded-lg"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative hidden sm:block w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search videos..." 
                className="w-full bg-gray-900 border border-gray-700 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all text-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {!wallet ? (
              <button 
                onClick={handleConnect}
                className="hidden sm:flex px-4 py-2 bg-gray-800 hover:bg-gray-700 text-brand-orange border border-brand-orange/30 rounded-lg text-sm font-bold transition-all"
              >
                Connect Wallet
              </button>
            ) : (
              <span className="hidden sm:block text-xs text-green-500 font-mono border border-green-500/20 bg-green-500/10 px-2 py-1 rounded">
                Sepolia Connected
              </span>
            )}
            
            <div className="h-8 w-[1px] bg-gray-800 mx-2" />
            
            <button 
              onClick={handleLogout}
              className="p-2 text-brand-gray hover:text-white hover:bg-gray-800 rounded-lg"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;