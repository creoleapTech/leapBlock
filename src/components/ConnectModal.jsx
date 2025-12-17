import React, { useState, useEffect } from 'react';
import { X, RefreshCw, Link2, AlertCircle } from 'lucide-react';

const ConnectModal = ({ isOpen, onClose, isConnected, onConnect, onDisconnect }) => {
    const [scanning, setScanning] = useState(false);
    const [ports, setPorts] = useState([]);
    const [selectedPort, setSelectedPort] = useState(null);

    useEffect(() => {
        if (isOpen) {
            scanPorts();
        }
    }, [isOpen]);

    const scanPorts = () => {
        setScanning(true);
        setPorts([]);
        setTimeout(() => {
            setPorts(['COM3', 'COM4']);
            setScanning(false);
        }, 1500);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
            <div className="bg-white w-[500px] rounded-xl flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="h-12 bg-[#4C1F7A] flex items-center justify-between px-4 shrink-0">
                    <h2 className="text-white font-bold text-sm">Connect to Hardware</h2>
                    <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-4">

                    {/* Status */}
                    <div className={`p-3 rounded border flex items-center gap-3 ${isConnected ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-50 border-gray-200 text-gray-600'}`}>
                        <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                        <span className="font-medium text-sm">{isConnected ? 'Connected' : 'Not Connected'}</span>
                        {isConnected && <button onClick={onDisconnect} className="ml-auto text-xs underline hover:text-green-800">Disconnect</button>}
                    </div>

                    {!isConnected && (
                        <>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-bold text-gray-700">Available Ports</span>
                                <button onClick={scanPorts} disabled={scanning} className="p-1 hover:bg-gray-100 rounded text-gray-500">
                                    <RefreshCw size={16} className={scanning ? 'animate-spin' : ''} />
                                </button>
                            </div>

                            <div className="border border-gray-200 rounded h-40 overflow-y-auto p-1">
                                {scanning ? (
                                    <div className="h-full flex items-center justify-center text-xs text-gray-400">Scanning...</div>
                                ) : ports.length > 0 ? (
                                    ports.map(port => (
                                        <div
                                            key={port}
                                            onClick={() => setSelectedPort(port)}
                                            className={`px-3 py-2 rounded cursor-pointer text-sm flex items-center gap-2 ${selectedPort === port ? 'bg-[#4C1F7A]/10 text-[#4C1F7A] font-bold' : 'hover:bg-gray-50 text-gray-600'}`}
                                        >
                                            <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                                            {port}
                                        </div>
                                    ))
                                ) : (
                                    <div className="h-full flex items-center justify-center flex-col gap-2 text-gray-400">
                                        <AlertCircle size={24} />
                                        <span className="text-xs">No devices found</span>
                                    </div>
                                )}
                            </div>

                            <button
                                disabled={!selectedPort}
                                onClick={() => onConnect(selectedPort)}
                                className="w-full py-2 bg-[#4C1F7A] text-white rounded font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#4C1F7A]/90 transition-colors flex items-center justify-center gap-2"
                            >
                                <Link2 size={16} />
                                Connect
                            </button>
                        </>
                    )}
                </div>

            </div>
        </div>
    );
};

export default ConnectModal;
