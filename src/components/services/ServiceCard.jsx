import React from 'react';
import { Clock } from 'lucide-react';
import Button from '../ui/Button';

const ServiceCard = ({ service, onClick, isSelected, showSelectButton = true }) => {
    const IconComponent = service.icon;

    return (
        <div
            onClick={onClick}
            className={`bg-gray-800 p-6 rounded-xl border-2 transition transform hover:scale-105 ${isSelected
                    ? 'border-cyan-400 bg-cyan-400/10 scale-105 cursor-pointer'
                    : 'border-gray-700 hover:border-cyan-400 cursor-pointer'
                }`}
        >
            <div className="mb-4">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center ${service.iconColor}`}>
                    <IconComponent className="w-8 h-8" strokeWidth={2} />
                </div>
            </div>
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white">{service.name}</h3>
                <span className="text-2xl font-bold text-cyan-400">S/{service.price}</span>
            </div>
            <div className="flex items-center gap-2 mb-4 text-gray-400">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{service.duration}</span>
            </div>
            <p className="text-gray-400 text-sm mb-6">{service.description}</p>
            {showSelectButton && (
                <Button onClick={onClick} className="w-full">
                    Seleccionar
                </Button>
            )}
        </div>
    );
};

export default ServiceCard;
