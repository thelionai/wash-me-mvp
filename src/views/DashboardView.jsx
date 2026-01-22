import React from 'react';
import { Activity, CheckCircle, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { dashboardStats, recentActivity } from '../data/mockData';

const DashboardView = () => {
    const { user, points } = useApp();

    if (!user) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex items-center justify-center">
                <div className="text-center">
                    <Activity className="w-20 h-20 text-gray-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold mb-4 text-white">Acceso Requerido</h2>
                    <p className="text-gray-400 mb-8">Inicia sesión para ver tu dashboard</p>
                </div>
            </div>
        );
    }

    // Update points in stats for display
    const currentStats = dashboardStats.map(stat =>
        stat.label === "Puntos Acumulados" ? { ...stat, value: points } : stat
    );

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
                    <p className="text-gray-400">Resumen de tu actividad en WASH ME</p>
                </div>

                <div className="grid md:grid-cols-4 gap-6 mb-8">
                    {currentStats.map((stat, index) => (
                        <div key={index} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-cyan-400 transition">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                                    <stat.icon className="w-6 h-6 text-gray-900" />
                                </div>
                                <span className="text-green-400 text-sm font-semibold">{stat.change}</span>
                            </div>
                            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                            <div className="text-sm text-gray-400">{stat.label}</div>
                        </div>
                    ))}
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <h3 className="text-xl font-bold text-white mb-4">Servicios por Mes</h3>
                        <div className="h-64 flex items-end justify-around gap-2">
                            {[4, 7, 5, 9, 11, 8].map((value, index) => (
                                <div key={index} className="flex-1 flex flex-col items-center">
                                    <div className="w-full bg-gradient-to-t from-cyan-400 to-teal-400 rounded-t-lg transition-all hover:opacity-80"
                                        style={{ height: `${value * 10}%` }}>
                                    </div>
                                    <span className="text-xs text-gray-400 mt-2">{['Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov'][index]}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                        <h3 className="text-xl font-bold text-white mb-4">Puntos Ganados</h3>
                        <div className="h-64 flex items-center justify-center">
                            <div className="relative w-48 h-48">
                                <svg className="transform -rotate-90 w-full h-full">
                                    <circle cx="96" cy="96" r="80" fill="none" stroke="#374151" strokeWidth="16" />
                                    <circle cx="96" cy="96" r="80" fill="none" stroke="url(#gradient)" strokeWidth="16"
                                        strokeDasharray={`${(points / 500) * 502.4} 502.4`} strokeLinecap="round" />
                                    <defs>
                                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#22d3ee" />
                                            <stop offset="100%" stopColor="#14b8a6" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <div className="text-4xl font-bold text-white">{points}</div>
                                    <div className="text-sm text-gray-400">de 500 pts</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-4">Actividad Reciente</h3>
                    <div className="space-y-4">
                        {recentActivity.map((activity) => (
                            <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-lg flex items-center justify-center">
                                        <CheckCircle className="w-6 h-6 text-gray-900" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white">{activity.action}</h4>
                                        <p className="text-sm text-gray-400">{activity.lavadero} • {activity.date}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm mb-1">
                                        {activity.status}
                                    </span>
                                    <div className="flex items-center gap-1 text-yellow-400 text-sm">
                                        <Award className="w-4 h-4" />
                                        <span>+{activity.points} pts</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardView;
