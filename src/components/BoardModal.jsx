import React from 'react';
import { X } from 'lucide-react';

const boards = [
    { id: 'evive', name: 'evive', image: 'https://pictoblox.ai/wp-content/uploads/2020/05/evive-1.png' },
    { id: 'arduino-uno', name: 'Arduino Uno', image: 'https://pictoblox.ai/wp-content/uploads/2020/05/Arduino-Uno.png' },
    { id: 'arduino-mega', name: 'Arduino Mega', image: 'https://pictoblox.ai/wp-content/uploads/2020/05/Arduino-Mega.png' },
    { id: 'arduino-nano', name: 'Arduino Nano', image: 'https://pictoblox.ai/wp-content/uploads/2020/05/Arduino-Nano.png' },
    { id: 'esp32', name: 'ESP32', image: 'https://pictoblox.ai/wp-content/uploads/2020/05/ESP32.png' },
    { id: 'microbit', name: 'micro:bit', image: 'https://pictoblox.ai/wp-content/uploads/2020/05/microbit.png' },
    { id: 'quarky', name: 'Quarky', image: 'https://pictoblox.ai/wp-content/uploads/2021/06/Quarky.png' },
];

const BoardModal = ({ isOpen, onClose, onSelect, selectedBoard }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-10 backdrop-blur-sm">
            <div className="bg-white w-[800px] h-[600px] rounded-xl flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="h-14 bg-[#4C1F7A] flex items-center justify-between px-6 shrink-0">
                    <h2 className="text-white font-bold text-lg">Select Board</h2>
                    <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Grid */}
                <div className="flex-1 overflow-y-auto p-6 bg-[#F9F9F9]">
                    <div className="grid grid-cols-3 gap-4">
                        {boards.map(board => (
                            <div
                                key={board.id}
                                onClick={() => onSelect(board)}
                                className={`bg-white rounded-lg border-2 p-4 cursor-pointer hover:shadow-lg transition-all group flex flex-col items-center gap-4 ${selectedBoard?.id === board.id ? 'border-[#4C1F7A] bg-[#F3E5F5]' : 'border-transparent hover:border-gray-200'}`}
                            >
                                <div className="w-32 h-32 flex items-center justify-center bg-gray-50 rounded-full">
                                    {/* Placeholder for image if external images fail to load */}
                                    <div className="text-4xl font-bold text-gray-300">{board.name[0]}</div>
                                </div>
                                <h3 className="font-bold text-sm text-gray-800 group-hover:text-[#4C1F7A]">{board.name}</h3>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BoardModal;
