import React from 'react';
import { SearchableGrade } from '../data/searchData';
import BackIcon from './icons/BackIcon';
import CameraIcon from './icons/CameraIcon';

interface GradeDetailViewProps {
  grade: SearchableGrade;
  onBack: () => void;
  onOpenCamera: () => void;
}

const GradeDetailView: React.FC<GradeDetailViewProps> = ({ grade, onBack, onOpenCamera }) => {
  return (
    <div className="absolute inset-0 bg-gray-900 z-60 flex flex-col animate-fade-in">
        <style>{`
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fade-in {
            animation: fade-in 0.3s ease-in-out;
          }
        `}</style>
      <div className="flex-shrink-0 relative">
        <img
          src={grade.imageUrl}
          alt={grade.name}
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
        
        {/* Icons */}
        <div className="absolute top-5 left-5">
            <button onClick={onBack} className="bg-black/50 p-3 rounded-full hover:bg-black/80 transition-colors" aria-label="Go back">
                <BackIcon className="w-6 h-6 text-white" />
            </button>
        </div>
        <div className="absolute top-5 right-5">
            <button onClick={onOpenCamera} className="bg-black/50 p-3 rounded-full hover:bg-black/80 transition-colors" aria-label="Open Camera">
                <CameraIcon className="w-6 h-6 text-white" />
            </button>
        </div>

        <div className="absolute bottom-0 left-0 p-6">
            <h1 className="text-4xl font-bold text-white">{grade.name}</h1>
        </div>
      </div>
      
      <main className="flex-grow overflow-y-auto p-6 space-y-6">
        <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Description</h2>
            <p className="text-gray-300 mt-2 text-base leading-relaxed">{grade.description}</p>
        </div>

        <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Estimated Price</h2>
            <p className="text-2xl font-semibold text-white mt-1">{grade.price} / kg</p>
        </div>

        <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Common Uses</h2>
            <ul className="list-disc list-inside mt-2 space-y-1">
            {grade.uses.map((use, index) => (
                <li key={index} className="text-gray-300">{use}</li>
            ))}
            </ul>
        </div>
      </main>
    </div>
  );
};

export default GradeDetailView;
