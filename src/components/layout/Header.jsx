import React from 'react';
import { Sparkles, Award, User, Home, Calendar, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import NotificationBell from '../common/NotificationBell';
import Button from '../ui/Button';

const Header = ({ currentView, setCurrentView }) => {
    const { user, points } = useApp();

    return (
        <header className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700 sticky top-0 z-50 shadow-xl">
            <div className="max-w-7xl mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView('home')}>
                        <Sparkles className="w-8 h-8 text-cyan-400" />
                        <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                            WASH ME
                        </span>
                    </div>

                    <nav className="hidden md:flex gap-6">
                        <button onClick={() => setCurrentView('home')} className={`${currentView === 'home' ? 'text-cyan-400' : 'text-gray-300'} hover:text-cyan-400 transition`}>
                            Inicio
                        </button>
                        <button onClick={() => setCurrentView('services')} className={`${currentView === 'services' ? 'text-cyan-400' : 'text-gray-300'} hover:text-cyan-400 transition`}>
                            Servicios
                        </button>
                        <button onClick={() => setCurrentView('booking')} className={`${currentView === 'booking' ? 'text-cyan-400' : 'text-gray-300'} hover:text-cyan-400 transition`}>
                            Reservar
                        </button>
                        {user && (
                            <button onClick={() => setCurrentView('dashboard')} className={`${currentView === 'dashboard' ? 'text-cyan-400' : 'text-gray-300'} hover:text-cyan-400 transition`}>
                                Dashboard
                            </button>
                        )}
                    </nav>

                    <div className="flex items-center gap-4">
                        <NotificationBell />
                        {user ? (
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 px-3 py-1 rounded-full">
                                    <Award className="w-4 h-4 text-gray-900" />
                                    <span className="text-sm font-bold text-gray-900">{points} pts</span>
                                </div>
                                <button onClick={() => setCurrentView('profile')} className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg hover:bg-gray-700 transition">
                                    <User className="w-4 h-4 text-cyan-400" />
                                    <span className="text-sm text-white">{user}</span>
                                </button>
                            </div>
                        ) : (
                            <Button onClick={() => setCurrentView('login')} variant="outline" size="sm">
                                Ingresar
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
