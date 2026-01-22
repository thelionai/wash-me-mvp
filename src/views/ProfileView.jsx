import React from 'react';
import { User, Award, Calendar, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';
import { profileReservas } from '../data/mockData';

const ProfileView = ({ setCurrentView }) => {
    const { user, setUser, points } = useApp();

    if (!user) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex items-center justify-center">
                <div className="text-center">
                    <User className="w-20 h-20 text-gray-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold mb-4 text-white">Inicia Sesión</h2>
                    <p className="text-gray-400 mb-8">Accede a tu perfil y programa de puntos</p>
                    <Button onClick={() => setCurrentView('login')}>
                        Ingresar
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-12">
            <div className="max-w-4xl mx-auto px-4">
                <div className="bg-gradient-to-r from-cyan-500/20 to-teal-500/20 rounded-xl p-8 mb-8 border border-gray-700">
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full flex items-center justify-center">
                            <User className="w-10 h-10 text-gray-900" />
                        </div>
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold text-white mb-2">{user}</h1>
                            <p className="text-gray-400">Miembro desde Octubre 2025</p>
                        </div>
                        <Button variant="secondary" onClick={() => setUser(null)}>
                            Cerrar Sesión
                        </Button>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl p-8 mb-8 shadow-xl">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-900 font-semibold mb-2">Tus Puntos WASH ME</p>
                            <div className="flex items-center gap-3">
                                <Award className="w-8 h-8 text-gray-900" />
                                <span className="text-5xl font-bold text-gray-900">{points}</span>
                                <span className="text-xl text-gray-900">puntos</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-900 mb-2">Próxima recompensa</p>
                            <p className="text-2xl font-bold text-gray-900">200 pts</p>
                            <p className="text-xs text-gray-800">Lavado gratis</p>
                        </div>
                    </div>
                    <div className="mt-6 bg-gray-900/20 rounded-full h-3">
                        <div
                            className="bg-gray-900 rounded-full h-3 transition-all duration-500"
                            style={{ width: `${(points / 200) * 100}%` }}
                        ></div>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                        <Award className="w-8 h-8 text-cyan-400 mb-3" />
                        <h3 className="font-bold text-white mb-2">Nivel Actual</h3>
                        <p className="text-2xl font-bold text-cyan-400">Bronce</p>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                        <Calendar className="w-8 h-8 text-cyan-400 mb-3" />
                        <h3 className="font-bold text-white mb-2">Servicios</h3>
                        <p className="text-2xl font-bold text-cyan-400">{profileReservas.length}</p>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                        <Star className="w-8 h-8 text-cyan-400 mb-3" />
                        <h3 className="font-bold text-white mb-2">Ahorro Total</h3>
                        <p className="text-2xl font-bold text-cyan-400">S/ 15</p>
                    </div>
                </div>

                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                    <h2 className="text-2xl font-bold mb-6 text-white">Mis Servicios</h2>
                    <div className="space-y-4">
                        {profileReservas.map((reserva) => (
                            <div key={reserva.id} className="bg-gray-700 p-4 rounded-lg flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-white mb-1">{reserva.servicio}</h3>
                                    <p className="text-sm text-gray-400">{reserva.lavadero} • {reserva.fecha}</p>
                                </div>
                                <div className="text-right">
                                    <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm mb-2">
                                        {reserva.estado}
                                    </span>
                                    <div className="flex items-center gap-1 text-yellow-400 text-sm">
                                        <Award className="w-4 h-4" />
                                        <span>+{reserva.puntos} pts</span>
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

export default ProfileView;
