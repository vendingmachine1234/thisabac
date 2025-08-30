import React, { useState, useEffect } from 'react';

const messages = [
    "Initializing scanner...",
    "Analyzing fiber texture...",
    "Calibrating color spectrum...",
    "Assessing tensile strength...",
    "Cross-referencing database...",
    "Finalizing analysis..."
];

interface ScanningScreenProps {
  imageSrc: string;
}

const ScanningScreen: React.FC<ScanningScreenProps> = ({ imageSrc }) => {
    const [message, setMessage] = useState(messages[0]);

    useEffect(() => {
        let index = 0;
        const intervalId = setInterval(() => {
            index = (index + 1) % messages.length;
            setMessage(messages[index]);
        }, 2000);

        return () => clearInterval(intervalId);
    }, []);


    return (
        <div className="absolute inset-0 bg-gray-900 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800 to-gray-900 flex flex-col items-center justify-center z-50 text-white overflow-hidden">
            <div className="w-4/5 max-w-sm aspect-square border-2 border-green-500/50 rounded-lg p-2 relative flex items-center justify-center animate-pulse-glow">
                <img src={`data:image/jpeg;base64,${imageSrc}`} alt="Abaca fiber being scanned" className="absolute inset-0 w-full h-full object-cover rounded-lg opacity-30" />
                
                {/* Background Grid */}
                <div className="absolute inset-2 bg-[linear-gradient(to_right,rgba(52,211,153,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(52,211,153,0.1)_1px,transparent_1px)] bg-[size:20px_20px] opacity-50"></div>
                
                <div className="w-full h-full relative overflow-hidden rounded-md">
                   {/* Scanner Line */}
                   <div className="absolute top-0 left-0 w-full h-1 bg-green-400 shadow-[0_0_20px_5px_rgba(52,211,153,0.7)] animate-scan-line"></div>
                </div>

                {/* Corner Brackets */}
                <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-inherit rounded-tl-lg"></div>
                <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-inherit rounded-tr-lg"></div>
                <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-inherit rounded-bl-lg"></div>
                <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-inherit rounded-br-lg"></div>
            </div>
            <p className="mt-8 text-lg font-light tracking-wider animate-pulse">{message}</p>
        </div>
    );
};

export default ScanningScreen;