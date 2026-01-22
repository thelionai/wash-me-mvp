import React, { useState } from 'react';
import { Navigation, MapPin, Shield, Star, Clock } from 'lucide-react';
import { calles, parques } from '../../data/mockData';

const InteractiveMap = ({ lavaderos, selectedLavadero, setSelectedLavadero }) => {
    const [hoveredLavadero, setHoveredLavadero] = useState(null);

    return (
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Navigation className="w-6 h-6 text-cyan-400" />
                    Mapa de Lima Metropolitana
                </h3>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 bg-yellow-400 rounded"></div>
                        <span className="text-gray-400">Avenidas</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 bg-gray-600 rounded"></div>
                        <span className="text-gray-400">Calles</span>
                    </div>
                    <div className="text-sm text-gray-400">GPS ±5m</div>
                </div>
            </div>

            <div className="relative bg-gray-900 rounded-lg h-[500px] overflow-hidden border-2 border-gray-700 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800"></div>

                <div className="absolute inset-0 opacity-5">
                    <div className="grid grid-cols-10 grid-rows-10 h-full">
                        {[...Array(100)].map((_, i) => (
                            <div key={i} className="border border-gray-500"></div>
                        ))}
                    </div>
                </div>

                {parques.map((parque, index) => (
                    <div
                        key={index}
                        className="absolute bg-green-800/30 border-2 border-green-700/50 rounded-lg"
                        style={{
                            left: `${parque.x}%`,
                            top: `${parque.y}%`,
                            width: `${parque.size}%`,
                            height: `${parque.size}%`,
                            transform: 'translate(-50%, -50%)'
                        }}
                    >
                        <div className="flex items-center justify-center h-full">
                            <span className="text-[8px] text-green-400/70 font-semibold">{parque.name}</span>
                        </div>
                    </div>
                ))}

                {calles.map((calle, index) => {
                    const isVertical = calle.x1 === calle.x2;
                    const isMain = calle.type === "main";

                    return (
                        <div key={index}>
                            <div
                                className={`absolute ${isMain ? 'bg-yellow-400/40' : 'bg-gray-600/40'}`}
                                style={{
                                    left: isVertical ? `${calle.x1}%` : '0',
                                    top: isVertical ? '0' : `${calle.y1}%`,
                                    width: isVertical ? (isMain ? '4px' : '2px') : '100%',
                                    height: isVertical ? '100%' : (isMain ? '4px' : '2px'),
                                    boxShadow: isMain ? '0 0 10px rgba(251, 191, 36, 0.3)' : 'none'
                                }}
                            />
                            {isMain && (
                                <div
                                    className="absolute text-[9px] font-semibold text-yellow-400/80 pointer-events-none"
                                    style={{
                                        left: isVertical ? `${calle.x1 + 2}%` : '5%',
                                        top: isVertical ? '5%' : `${calle.y1 + 1}%`,
                                        transform: isVertical ? 'rotate(-90deg)' : 'none',
                                        transformOrigin: 'left top',
                                        whiteSpace: 'nowrap'
                                    }}
                                >
                                    {calle.name}
                                </div>
                            )}
                        </div>
                    );
                })}

                {[...Array(15)].map((_, i) => {
                    const x = (i * 7 + 5) % 95;
                    const y = (i * 11 + 10) % 90;
                    const width = 3 + (i % 3);
                    const height = 4 + (i % 4);

                    return (
                        <div
                            key={i}
                            className="absolute bg-gray-700/20 border border-gray-600/30"
                            style={{
                                left: `${x}%`,
                                top: `${y}%`,
                                width: `${width}%`,
                                height: `${height}%`
                            }}
                        />
                    );
                })}

                {lavaderos.map((lavadero, index) => {
                    const baseX = 50;
                    const baseY = 50;
                    const radius = 35;
                    const angle = (index / lavaderos.length) * Math.PI * 2;
                    const x = baseX + Math.cos(angle) * radius;
                    const y = baseY + Math.sin(angle) * radius;

                    const isSelected = selectedLavadero?.id === lavadero.id;
                    const isHovered = hoveredLavadero === lavadero.id;

                    return (
                        <div
                            key={lavadero.id}
                            onClick={() => setSelectedLavadero(lavadero)}
                            onMouseEnter={() => setHoveredLavadero(lavadero.id)}
                            onMouseLeave={() => setHoveredLavadero(null)}
                            className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-20"
                            style={{ left: `${x}%`, top: `${y}%` }}
                        >
                            {isSelected && (
                                <div className="absolute inset-0 -m-8 bg-cyan-400/10 rounded-full animate-pulse"></div>
                            )}

                            <div className={`relative ${isSelected || isHovered ? 'scale-125 z-30' : 'z-20'} transition-transform`}>
                                <div className="relative">
                                    <MapPin
                                        className={`w-10 h-10 ${isSelected ? 'text-cyan-400' : 'text-teal-400'} ${isHovered ? 'animate-bounce' : ''} drop-shadow-2xl`}
                                        fill={isSelected ? '#22d3ee' : '#14b8a6'}
                                        strokeWidth={2}
                                    />
                                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-gray-900 font-bold text-xs">
                                        {index + 1}
                                    </div>
                                </div>

                                {isSelected && (
                                    <div className="absolute inset-0 animate-ping">
                                        <MapPin className="w-10 h-10 text-cyan-400 opacity-75" />
                                    </div>
                                )}
                            </div>

                            {(isSelected || isHovered) && (
                                <div className="absolute left-1/2 -translate-x-1/2 -top-32 w-56 bg-gray-900 p-4 rounded-xl shadow-2xl border-2 border-cyan-400 z-50 animate-in">
                                    <div className="flex items-start justify-between mb-2">
                                        <h4 className="font-bold text-white text-sm">{lavadero.name}</h4>
                                        {lavadero.verified && (
                                            <Shield className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-400 mb-2">{lavadero.address}</p>
                                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                        <span className="text-white font-semibold">{lavadero.rating}</span>
                                        <span>({lavadero.reviews} reseñas)</span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            <span>{lavadero.time}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <MapPin className="w-3 h-3" />
                                            <span>{lavadero.distance}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between pt-2 border-t border-gray-700">
                                        <span className="text-xs text-gray-400">Desde</span>
                                        <span className="text-cyan-400 font-bold text-lg">S/{lavadero.price}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}

                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
                    <div className="relative">
                        <div className="absolute -inset-12 border-2 border-blue-400/30 rounded-full"></div>
                        <div className="relative">
                            <div className="w-5 h-5 bg-blue-500 rounded-full border-4 border-white shadow-2xl"></div>
                            <div className="absolute inset-0 w-5 h-5 bg-blue-500 rounded-full animate-ping opacity-75"></div>
                        </div>
                    </div>
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-white bg-blue-500 px-3 py-1 rounded-full whitespace-nowrap font-semibold shadow-lg">
                        📍 Tu ubicación
                    </div>
                </div>

                <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-10">
                    <button className="w-10 h-10 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg transition">
                        +
                    </button>
                    <button className="w-10 h-10 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg transition">
                        −
                    </button>
                </div>

                <div className="absolute top-4 right-4 w-12 h-12 bg-gray-800/90 border-2 border-gray-600 rounded-full flex items-center justify-center shadow-xl">
                    <div className="text-xs font-bold text-red-400">N</div>
                    <div className="absolute w-0.5 h-5 bg-red-400 top-1"></div>
                </div>

                <div className="absolute bottom-4 left-4 bg-gray-900/95 border border-gray-700 rounded-lg p-3 text-xs space-y-1 shadow-xl">
                    <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-teal-400" fill="#14b8a6" />
                        <span className="text-gray-300">Lavaderos disponibles</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
                        <span className="text-gray-300">Tu ubicación actual</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-1 bg-yellow-400/40"></div>
                        <span className="text-gray-300">Avenidas principales</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InteractiveMap;
