import React from 'react';
import { Shield, Star, MapPin, Clock, Phone } from 'lucide-react';

const WashProviderCard = ({ lavadero, isSelected, onClick }) => {
    return (
        <div
            onClick={onClick}
            className={`bg-gray-800 p-6 rounded-xl cursor-pointer border-2 transition transform hover:scale-105 ${isSelected
                    ? 'border-cyan-400 bg-cyan-400/10 scale-105'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
        >
            <div className="flex justify-between items-start">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-white">{lavadero.name}</h3>
                        {lavadero.verified && (
                            <Shield className="w-5 h-5 text-cyan-400" />
                        )}
                    </div>
                    <p className="text-sm text-gray-400 mb-2">{lavadero.address}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                        <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            <span className="font-semibold text-white">{lavadero.rating}</span>
                            <span>({lavadero.reviews} reseñas)</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{lavadero.distance}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{lavadero.time}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                        <a href={`tel:${lavadero.phone}`} className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300">
                            <Phone className="w-4 h-4" />
                            {lavadero.phone}
                        </a>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-2xl font-bold text-cyan-400">S/{lavadero.price}</div>
                    <div className="text-xs text-gray-400">desde</div>
                </div>
            </div>
        </div>
    );
};

export default WashProviderCard;
