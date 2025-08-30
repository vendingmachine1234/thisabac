import React, { useMemo, useRef, useEffect } from 'react';
import { searchableGrades } from '../data/searchData';
import SearchIcon from './icons/SearchIcon';

interface SearchViewProps {
  query: string;
  onQueryChange: (query: string) => void;
  onClose: () => void;
  onSelectGrade: (gradeId: string) => void;
}

const SearchView: React.FC<SearchViewProps> = ({ query, onQueryChange, onClose, onSelectGrade }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  
  const filteredGrades = useMemo(() => {
    const lowercasedQuery = query.toLowerCase().trim();
    if (!lowercasedQuery) {
      return [];
    }
    return searchableGrades.filter(grade =>
      grade.name.toLowerCase().includes(lowercasedQuery) ||
      grade.id.toLowerCase().includes(lowercasedQuery)
    );
  }, [query]);

  const renderContent = () => {
    if (!query.trim()) {
      return (
        <div className="flex-grow flex flex-col items-center justify-center text-center p-8 text-gray-500">
          <div className="bg-gray-800 p-8 rounded-full mb-6">
            <SearchIcon className="w-20 h-20 text-gray-600" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-200">Abaca Finder</h2>
          <p className="mt-2 text-gray-400 max-w-sm">
            Start typing to find information about different abaca grades.
          </p>
        </div>
      );
    }

    if (filteredGrades.length > 0) {
      return (
        <div className="grid grid-cols-2 gap-4 p-4">
          {filteredGrades.map((grade) => (
            <button 
                key={grade.id} 
                onClick={() => onSelectGrade(grade.id)}
                className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 group transform transition-transform active:scale-95 text-left focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <img src={grade.imageUrl} alt={grade.name} className="w-full h-32 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-white group-hover:text-green-400 transition-colors">{grade.name}</h3>
              </div>
            </button>
          ))}
        </div>
      );
    }

    return (
      <div className="flex-grow flex flex-col items-center justify-center text-center p-8">
        <p className="text-gray-400">No results found for "{query}"</p>
      </div>
    );
  };

  return (
    <div className="absolute inset-0 bg-gray-900 z-50 flex flex-col">
      <header className="flex-shrink-0 p-4 border-b border-gray-800 flex items-center space-x-4">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <SearchIcon className="w-5 h-5 text-gray-400" />
          </div>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search for grades..."
            className="w-full bg-gray-800 border border-gray-700 rounded-full py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
            aria-label="Search"
          />
        </div>
        <button
          onClick={onClose}
          className="text-green-400 font-medium hover:text-green-300 transition-colors"
        >
          Cancel
        </button>
      </header>

      <main className="flex-grow overflow-y-auto flex flex-col">
        {renderContent()}
      </main>
    </div>
  );
};

export default SearchView;