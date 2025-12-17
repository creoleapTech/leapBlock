import React from 'react';
import { X } from 'lucide-react';

const extensions = [
    { id: 'evive', name: 'Evive', description: 'Control Evive with Pictoblox', color: '#FF6680' },
    { id: 'quarky', name: 'Quarky', description: 'Make AI & Robotics fun', color: '#4C97FF' },
    { id: 'arduino', name: 'Arduino', description: 'Program Arduino boards', color: '#00979C' },
    { id: 'esp32', name: 'ESP32', description: 'Wi-Fi & Bluetooth SoC', color: '#E7352C' },
    { id: 'microbit', name: 'Micro:bit', description: 'Connect Micro:bit', color: '#00C853' },
    { id: 'music', name: 'Music', description: 'Play instruments and drums', color: '#CF63CF' },
    { id: 'pen', name: 'Pen', description: 'Draw with your sprites', color: '#0FBD8C' },
    { id: 'video', name: 'Video Sensing', description: 'Sense motion with camera', color: '#4C97FF' },
    { id: 'tts', name: 'Text to Speech', description: 'Make your projects talk', color: '#9966FF' },
    { id: 'translate', name: 'Translate', description: 'Translate text', color: '#2CC3D5' },
];

const ExtensionsModal = ({ isOpen, onClose, onSelect }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-10 backdrop-blur-sm">
            <div className="bg-white w-full h-full rounded-xl flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="h-14 bg-[#4C1F7A] flex items-center justify-between px-6 shrink-0">
                    <h2 className="text-white font-bold text-lg">Choose an Extension</h2>
                    <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Grid */}
                <div className="flex-1 overflow-y-auto p-6 bg-[#F9F9F9]">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {extensions.map(ext => (
                            <div
                                key={ext.id}
                                onClick={() => onSelect(ext)}
                                className="bg-white rounded-lg border border-gray-200 p-4 cursor-pointer hover:shadow-lg hover:border-[#4C1F7A] transition-all group flex flex-col h-48"
                            >
                                <div
                                    className="flex-1 rounded mb-3 flex items-center justify-center text-white text-4xl font-bold shadow-inner"
                                    style={{ backgroundColor: ext.color }}
                                >
                                    {ext.name[0]}
                                </div>
                                <h3 className="font-bold text-sm text-gray-800 group-hover:text-[#4C1F7A]">{ext.name}</h3>
                                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{ext.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ExtensionsModal;
