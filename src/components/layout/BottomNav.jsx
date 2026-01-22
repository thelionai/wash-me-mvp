import React from 'react';
import { Home, Calendar, MapPin, User } from 'lucide-react';

const BottomNav = ({ currentView, setCurrentView }) => {
    return (
        <div className="md:hidden flex justify-around border-t border-gray-700 bg-gray-900 py-3 fixed bottom-0 left-0 right-0 z-40">
            <button onClick={() => setCurrentView('home')} className={`flex flex-col items-center gap-1 ${currentView === 'home' ? 'text-cyan-400' : 'text-gray-400'}`}>
                <Home className="w-5 h-5" />
                <span className="text-xs">Inicio</span>
            </button>
            <button onClick={() => setCurrentView('services')} className={`flex flex-col items-center gap-1 ${currentView === 'services' ? 'text-cyan-400' : 'text-gray-400'}`}>
                <Calendar className="w-5 h-5" />
                <span className="text-xs">Servicios</span>
            </button>
            <button onClick={() => setCurrentView('booking')} className={`flex flex-col items-center gap-1 ${currentView === 'booking' ? 'text-cyan-400' : 'text-gray-400'}`}>
                <MapPin className="w-5 h-5" />
                <span className="text-xs">Reservar</span>
            </button>
            <button onClick={() => setCurrentView('profile')} className={`flex flex-col items-center gap-1 ${currentView === 'profile' ? 'text-cyan-400' : 'text-gray-400'}`}>
                <User className="w-5 h-5" />
                <span className="text-xs">Perfil</span>
            </button>
        </div>
    );
};

export default BottomNav;
