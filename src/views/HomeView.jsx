import React, { useEffect } from 'react';
import { ChevronRight, Clock, Shield, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';

const HomeView = ({ setCurrentView }) => {
    const { setNotifications } = useApp();

    useEffect(() => {
        // Simulate initial welcome notification
        const timer = setTimeout(() => {
            setNotifications(prev => {
                // Avoid duplicate welcome notifications if already exists
                if (prev.some(n => n.message.includes("¡Bienvenido a WASH ME!"))) return prev;
                return [...prev, {
                    message: "¡Bienvenido a WASH ME! Gana 50 puntos en tu primer servicio.",
                    time: "Ahora"
                }];
            });
        }, 2000);

        return () => clearTimeout(timer);
    }, [setNotifications]);

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
            <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-teal-500/20"></div>
                <div className="max-w-7xl mx-auto px-4 py-20 relative">
                    <div className="text-center">
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                            Tu Auto Limpio en
                            <br />
                            Menos de 60 Segundos
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Conectamos conductores con lavaderos verificados en Lima. Reserva, paga y califica todo desde tu smartphone.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button onClick={() => setCurrentView('booking')} size="lg">
                                Reservar Ahora
                                <ChevronRight className="w-5 h-5" />
                            </Button>
                            <Button variant="outline" size="lg" onClick={() => setCurrentView('services')}>
                                Ver Servicios
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-center mb-12 text-white">¿Por qué WASH ME?</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-cyan-400 transition hover:transform hover:scale-105">
                        <Clock className="w-12 h-12 text-cyan-400 mb-4" />
                        <h3 className="text-xl font-bold mb-3 text-white">Ahorra Tiempo</h3>
                        <p className="text-gray-400">Elimina esperas y traslados. Hasta 100% de ahorro en tiempo de espera.</p>
                    </div>
                    <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-cyan-400 transition hover:transform hover:scale-105">
                        <Shield className="w-12 h-12 text-cyan-400 mb-4" />
                        <h3 className="text-xl font-bold mb-3 text-white">Lavaderos Verificados</h3>
                        <p className="text-gray-400">Todos nuestros socios están verificados y cumplen estándares de calidad.</p>
                    </div>
                    <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-cyan-400 transition hover:transform hover:scale-105">
                        <Award className="w-12 h-12 text-cyan-400 mb-4" />
                        <h3 className="text-xl font-bold mb-3 text-white">Programa de Puntos</h3>
                        <p className="text-gray-400">Gana puntos con cada servicio y canjéalos por descuentos y lavados gratis.</p>
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border-y border-gray-700">
                <div className="max-w-7xl mx-auto px-4 py-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold text-cyan-400 mb-2">10-20</div>
                            <div className="text-gray-400">Lavaderos Asociados</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-cyan-400 mb-2">500+</div>
                            <div className="text-gray-400">Servicios Objetivo</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-cyan-400 mb-2">60 seg</div>
                            <div className="text-gray-400">Para Reservar</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-cyan-400 mb-2">4.8★</div>
                            <div className="text-gray-400">Calificación Promedio</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeView;
