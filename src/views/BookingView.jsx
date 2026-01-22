import React, { useState } from 'react';
import { Clock, ChevronRight, Search, CreditCard, Shield, Phone, MapPin, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import InteractiveMap from '../components/map/InteractiveMap';
import Button from '../components/ui/Button';
import ServiceCard from '../components/services/ServiceCard';
import WashProviderCard from '../components/providers/WashProviderCard';
import { servicios, lavaderos } from '../data/mockData';

const BookingView = () => {
    const [step, setStep] = useState(1);
    const [selectedService, setSelectedService] = useState(null);
    const [selectedLavadero, setSelectedLavadero] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const { setCurrentBooking, setPoints, points, setNotifications, notifications } = useApp();

    const filteredLavaderos = lavaderos.filter(l =>
        l.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleCompleteBooking = () => {
        setCurrentBooking({
            service: selectedService,
            lavadero: selectedLavadero,
            date: new Date().toLocaleString()
        });
        setPoints(points + 50);
        setNotifications([...notifications, {
            message: `¡Reserva confirmada en ${selectedLavadero.name}! Has ganado 50 puntos.`,
            time: "Ahora"
        }]);
        setStep(4);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-12 pb-24 md:pb-12">
            <div className="max-w-4xl mx-auto px-4">
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        {[1, 2, 3].map((num) => (
                            <div key={num} className="flex items-center flex-1">
                                <div className="flex flex-col items-center flex-1">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all shadow-lg ${step >= num ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-gray-900 scale-110' : 'bg-gray-700 text-gray-400'
                                        }`}>
                                        {num}
                                    </div>
                                    <div className="mt-3 text-center">
                                        <span className={`text-sm font-medium ${step >= num ? 'text-cyan-400' : 'text-gray-400'}`}>
                                            {num === 1 && 'Seleccionar Servicio'}
                                            {num === 2 && 'Elegir Lavadero'}
                                            {num === 3 && 'Confirmar y Pagar'}
                                        </span>
                                    </div>
                                </div>
                                {num < 3 && (
                                    <div className={`flex-1 h-1 mx-4 transition-all self-start mt-6 ${step > num ? 'bg-gradient-to-r from-cyan-400 to-teal-400' : 'bg-gray-700'}`}></div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {step === 1 && (
                    <div>
                        <h2 className="text-3xl font-bold mb-6 text-white">Paso 1: Selecciona tu Servicio</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {servicios.map((servicio) => (
                                <ServiceCard
                                    key={servicio.id}
                                    service={servicio}
                                    onClick={() => setSelectedService(servicio)}
                                    isSelected={selectedService?.id === servicio.id}
                                    showSelectButton={false}
                                />
                            ))}
                        </div>
                        <div className="mt-8 flex justify-end">
                            <Button
                                onClick={() => setStep(2)}
                                disabled={!selectedService}
                            >
                                Continuar
                                <ChevronRight className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <h2 className="text-3xl font-bold mb-6 text-white">Paso 2: Elige tu Lavadero</h2>

                        <div className="mb-6 relative">
                            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Buscar lavaderos..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-cyan-400"
                            />
                        </div>

                        <InteractiveMap
                            lavaderos={filteredLavaderos}
                            selectedLavadero={selectedLavadero}
                            setSelectedLavadero={setSelectedLavadero}
                        />

                        <div className="space-y-4">
                            {filteredLavaderos.map((lavadero) => (
                                <WashProviderCard
                                    key={lavadero.id}
                                    lavadero={lavadero}
                                    isSelected={selectedLavadero?.id === lavadero.id}
                                    onClick={() => setSelectedLavadero(lavadero)}
                                />
                            ))}
                        </div>

                        <div className="mt-8 flex justify-between">
                            <Button variant="secondary" onClick={() => setStep(1)}>
                                Atrás
                            </Button>
                            <Button
                                onClick={() => setStep(3)}
                                disabled={!selectedLavadero}
                            >
                                Continuar
                                <ChevronRight className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div>
                        <h2 className="text-3xl font-bold mb-6 text-white">Paso 3: Confirmar y Pagar</h2>

                        <div className="bg-gray-800 rounded-xl p-6 mb-6 border border-gray-700">
                            <h3 className="text-xl font-bold mb-4 text-white">Resumen de tu Reserva</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Servicio:</span>
                                    <span className="text-white font-semibold">{selectedService?.name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Lavadero:</span>
                                    <span className="text-white font-semibold">{selectedLavadero?.name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Dirección:</span>
                                    <span className="text-white text-sm">{selectedLavadero?.address}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Duración:</span>
                                    <span className="text-white">{selectedService?.duration}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Distancia:</span>
                                    <span className="text-white">{selectedLavadero?.distance}</span>
                                </div>
                                <div className="border-t border-gray-700 pt-3 mt-3">
                                    <div className="flex justify-between text-lg">
                                        <span className="text-gray-400">Total:</span>
                                        <span className="text-cyan-400 font-bold text-2xl">S/{selectedService?.price}</span>
                                    </div>
                                </div>
                                <div className="bg-cyan-400/10 border border-cyan-400 rounded-lg p-3 flex items-center gap-2">
                                    <Award className="w-5 h-5 text-cyan-400" />
                                    <span className="text-sm text-cyan-400">Ganarás 50 puntos con esta reserva</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                            <h3 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
                                <CreditCard className="w-5 h-5 text-cyan-400" />
                                Método de Pago
                            </h3>
                            <div className="space-y-4">
                                <div className="grid md:grid-cols-3 gap-3">
                                    <button className="bg-gray-700 hover:bg-gray-600 p-4 rounded-lg border-2 border-cyan-400 transition transform hover:scale-105">
                                        <CreditCard className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                                        <span className="text-sm text-white">Tarjeta</span>
                                    </button>
                                    <button className="bg-gray-700 hover:bg-gray-600 p-4 rounded-lg border border-gray-600 transition transform hover:scale-105">
                                        <span className="text-xl font-bold text-white">Yape</span>
                                    </button>
                                    <button className="bg-gray-700 hover:bg-gray-600 p-4 rounded-lg border border-gray-600 transition transform hover:scale-105">
                                        <span className="text-xl font-bold text-white">Plin</span>
                                    </button>
                                </div>

                                <div className="text-xs text-gray-500 flex items-center gap-2 mt-4">
                                    <Shield className="w-4 h-4" />
                                    <span>Pago seguro con encriptación SSL de 256 bits</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between">
                            <Button variant="secondary" onClick={() => setStep(2)}>
                                Atrás
                            </Button>
                            <Button onClick={handleCompleteBooking}>
                                Confirmar Reserva
                                <ChevronRight className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div className="text-center py-12">
                        <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                            <svg className="w-10 h-10 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h2 className="text-4xl font-bold mb-4 text-white">¡Reserva Confirmada!</h2>
                        <p className="text-xl text-gray-400 mb-8">Tu servicio ha sido agendado exitosamente</p>

                        <div className="bg-gray-800 rounded-xl p-8 mb-8 border border-gray-700 max-w-md mx-auto">
                            <div className="space-y-4 text-left">
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Servicio:</span>
                                    <span className="text-white font-semibold">{selectedService?.name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Lavadero:</span>
                                    <span className="text-white font-semibold">{selectedLavadero?.name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Tiempo estimado:</span>
                                    <span className="text-white">{selectedLavadero?.time}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-cyan-400">
                                    <Phone className="w-4 h-4" />
                                    <span>{selectedLavadero?.phone}</span>
                                </div>
                                <div className="bg-gradient-to-r from-yellow-400/20 to-orange-400/20 border border-yellow-400 rounded-lg p-3 flex items-center justify-between">
                                    <span className="text-yellow-400 font-semibold">Puntos ganados:</span>
                                    <span className="text-yellow-400 font-bold text-xl">+50 pts</span>
                                </div>
                            </div>
                        </div>

                        <Button onClick={() => setStep(1)}>
                            Hacer otra Reserva
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingView;
