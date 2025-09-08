import React, { useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Home from './pages/Home';
import Search from './pages/Search';
import Dashboard from './pages/Dashboard';
import AuthModal from './components/Auth/AuthModal';
import { SearchFilters } from './types';
import { useThemeStore } from './store/useThemeStore';
import { useUserStore } from './store/useUserStore';

const queryClient = new QueryClient();

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  const { isDark } = useThemeStore();
  const { isAuthenticated } = useUserStore();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleSearch = (filters: SearchFilters) => {
    setSearchQuery(filters.query);
    setActiveSection('search');
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'home':
        return <Home onSearch={handleSearch} setActiveSection={setActiveSection} />;
      case 'search':
        return <Search initialQuery={searchQuery} />;
      case 'dashboard':
        return isAuthenticated ? <Dashboard /> : <Home onSearch={handleSearch} setActiveSection={setActiveSection} />;
      case 'favorites':
      case 'reading':
      case 'downloads':
        return isAuthenticated ? <Dashboard /> : <Home onSearch={handleSearch} setActiveSection={setActiveSection} />;
      default:
        return <Home onSearch={handleSearch} setActiveSection={setActiveSection} />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />
        
        <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
          <Header />
          
          <main className="flex-1 overflow-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                {renderActiveSection()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      </div>
    </QueryClientProvider>
  );
}

export default App;
