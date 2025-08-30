import React from 'react';
import { AbacaResult } from '../types';
import BackIcon from './icons/BackIcon';
import ShareIcon from './icons/ShareIcon';
import CameraIcon from './icons/CameraIcon';

interface ResultsScreenProps {
  result: AbacaResult;
  onReset: () => void;
  imageSrc: string;
  onBackToHome: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ result, onReset, imageSrc, onBackToHome }) => {

  const handleShare = async () => {
    const shareData = {
      title: 'Abaca Scan Result',
      text: `I just scanned my abaca fiber!\n\nGrade: ${result.grade}\nConfidence: ${result.confidence}\nEstimated Price: ${result.price} / kg`,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that do not support the Web Share API
      alert('Sharing is not supported on this browser.');
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-gray-900">
      <div className="flex-shrink-0 relative">
        <img
          src={`data:image/jpeg;base64,${imageSrc}`}
          alt="Scanned Abaca Fiber"
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>

        {/* Overlay Buttons */}
        <div className="absolute top-5 left-5 right-5 z-10 flex justify-between items-center">
          <button
            onClick={onBackToHome}
            className="bg-black/50 p-3 rounded-full hover:bg-black/80 transition-colors"
            aria-label="Go back to home"
          >
            <BackIcon className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={handleShare}
            className="bg-black/50 p-3 rounded-full hover:bg-black/80 transition-colors"
            aria-label="Share result"
          >
            <ShareIcon className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-grow overflow-y-auto">
        <main className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
              <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Grade</h2>
              <p className={`mt-1 font-bold text-white ${result.grade.length > 3 ? 'text-lg' : 'text-3xl'}`}>{result.grade}</p>
            </div>
            <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
              <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Confidence</h2>
              <p className={`mt-1 font-bold text-white ${result.confidence.length > 5 ? 'text-xl' : 'text-3xl'}`}>{result.confidence}</p>
            </div>
          </div>


          <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Description</h2>
            <p className="text-gray-300 mt-2 text-base leading-relaxed">{result.description}</p>
          </div>

          <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Estimated Price</h2>
            <p className="text-2xl font-semibold text-white mt-1">{result.price} / kg</p>
          </div>

          <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Common Uses</h2>
            <ul className="list-disc list-inside mt-2 space-y-1">
              {result.uses.map((use, index) => (
                <li key={index} className="text-gray-300">{use}</li>
              ))}
            </ul>
          </div>
        </main>
      </div>

      <footer className="flex-shrink-0 p-6 border-t border-gray-800 bg-gray-900 z-10">
        <div className="flex items-center space-x-4">
            <button
            onClick={onBackToHome}
            className="w-full bg-gray-700 text-white font-bold py-4 rounded-lg hover:bg-gray-600 transition-colors duration-300"
            >
            Done
            </button>
            <button
            onClick={onReset}
            className="w-full bg-green-500 text-white font-bold py-4 rounded-lg hover:bg-green-600 transition-colors duration-300 flex items-center justify-center space-x-2"
            >
            <CameraIcon className="w-6 h-6" />
            <span>Scan Another</span>
            </button>
        </div>
      </footer>
    </div>
  );
};

export default ResultsScreen;