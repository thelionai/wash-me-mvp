import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

// Context
import { AppProvider } from './context/AppContext';

// Components
import Header from './components/layout/Header';
import BottomNav from './components/layout/BottomNav';
import ChatWidget from './components/common/ChatWidget';

// Views
import HomeView from './views/HomeView';
import ServicesView from './views/ServicesView';
import BookingView from './views/BookingView';
import DashboardView from './views/DashboardView';
import ProfileView from './views/ProfileView';
import LoginView from './views/LoginView';

// Styles
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-900">
        <Header currentView={currentView} setCurrentView={setCurrentView} />

        {currentView === 'home' && <HomeView setCurrentView={setCurrentView} />}
        {currentView === 'services' && <ServicesView setCurrentView={setCurrentView} />}
        {currentView === 'booking' && <BookingView />}
        {currentView === 'dashboard' && <DashboardView />}
        {currentView === 'profile' && <ProfileView setCurrentView={setCurrentView} />}
        {currentView === 'login' && <LoginView setCurrentView={setCurrentView} />}

        <ChatWidget />
        <BottomNav currentView={currentView} setCurrentView={setCurrentView} />

        <footer className="bg-gray-900 border-t border-gray-800 py-8 pb-20 md:pb-8">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-cyan-400" />
              <span className="text-xl font-bold text-white">WASH ME</span>
            </div>
            <p className="text-gray-400 text-sm">MVP - Lima, Perú</p>
            <p className="text-gray-500 text-xs mt-2">© 2025 WASH ME. Todos los derechos reservados.</p>
          </div>
        </footer>
      </div>
    </AppProvider>
  );
}

export default App;