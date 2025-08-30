import React from 'react';
import HomeIcon from './icons/HomeIcon';
import HistoryIcon from './icons/HistoryIcon';
import CameraIcon from './icons/CameraIcon';

interface BottomNavBarProps {
  onOpenCamera: () => void;
  disabled?: boolean;
}

const BottomNavBar: React.FC<BottomNavBarProps> = ({ onOpenCamera, disabled = false }) => {
  return (
    <footer className="absolute bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 rounded-tl-2xl rounded-tr-2xl">
      <div className="h-24 flex items-center justify-around">
        <button className="flex flex-col items-center text-gray-400 hover:text-green-400 transition-colors">
          <HomeIcon className="w-7 h-7" />
          <span className="text-xs mt-1">Home</span>
        </button>

        <button
          onClick={onOpenCamera}
          disabled={disabled}
          className={`bg-green-500 w-20 h-20 rounded-full flex items-center justify-center -mt-10 border-4 border-gray-900 shadow-lg shadow-green-500/30 transition-all duration-300 transform ${
            disabled
              ? 'cursor-not-allowed bg-gray-600 shadow-none opacity-50'
              : 'hover:bg-green-400'
          }`}
          aria-label="Open Camera"
          aria-disabled={disabled}
        >
          <CameraIcon className="w-10 h-10 text-white" />
        </button>

        <button className="flex flex-col items-center text-gray-400 hover:text-green-400 transition-colors">
          <HistoryIcon className="w-7 h-7" />
          <span className="text-xs mt-1">History</span>
        </button>
      </div>
    </footer>
  );
};

export default BottomNavBar;