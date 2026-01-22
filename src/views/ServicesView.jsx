import React from 'react';
import { Shield, Star, Award } from 'lucide-react';
import { servicios } from '../data/mockData';
import ServiceCard from '../components/services/ServiceCard';

const ServicesView = ({ setCurrentView }) => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4 text-white">Nuestros Servicios</h1>
                    <p className="text-gray-400 text-lg">Precios transparentes y servicios de calidad verificada</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {servicios.map((servicio) => (
                        <ServiceCard
                            key={servicio.id}
                            service={servicio}
                            onClick={() => setCurrentView('booking')}
                            showSelectButton={true}
                        />
                    ))}
                </div>

                <div className="mt-16 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 rounded-xl p-8 border border-gray-700">
                    <h2 className="text-2xl font-bold mb-4 text-white">Incluido en Todos los Servicios</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="flex items-start gap-3">
                            <Shield className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-white mb-1">Lavaderos Verificados</h3>
                                <p className="text-sm text-gray-400">Personal con antecedentes verificados</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Star className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-white mb-1">Sistema de Calificación</h3>
                                <p className="text-sm text-gray-400">Transparencia y mejora continua</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Award className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-white mb-1">Acumula Puntos</h3>
                                <p className="text-sm text-gray-400">Beneficios por cada servicio</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServicesView;
