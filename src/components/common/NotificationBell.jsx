import React, { useState } from 'react';
import { Bell, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NotificationBell = () => {
    const { notifications } = useApp();
    const [showNotifications, setShowNotifications] = useState(false);

    return (
        <div className="relative">
            <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 hover:bg-gray-800 rounded-lg transition"
            >
                <Bell className="w-6 h-6 text-gray-300" />
                {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center text-white font-bold">
                        {notifications.length}
                    </span>
                )}
            </button>

            {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-gray-800 rounded-lg shadow-2xl border border-gray-700 z-50">
                    <div className="p-4 border-b border-gray-700">
                        <div className="flex items-center justify-between">
                            <h3 className="font-bold text-white">Notificaciones</h3>
                            <button onClick={() => setShowNotifications(false)}>
                                <X className="w-5 h-5 text-gray-400 hover:text-white" />
                            </button>
                        </div>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                            <div className="p-8 text-center text-gray-400">
                                <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                <p>No tienes notificaciones</p>
                            </div>
                        ) : (
                            notifications.map((notif, index) => (
                                <div key={index} className="p-4 border-b border-gray-700 hover:bg-gray-700/50 transition">
                                    <p className="text-white text-sm">{notif.message}</p>
                                    <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificationBell;
