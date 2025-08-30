import React from 'react';
import BottomNavBar from './BottomNavBar';
import SearchIcon from './icons/SearchIcon';

interface HomeScreenProps {
  onOpenCamera: () => void;
  error: string | null;
  isLoading: boolean;
  onSearchFocus: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onOpenCamera, error, isLoading, onSearchFocus }) => {
  return (
    <div className="w-full h-full flex flex-col bg-gray-900">
      
      <main className="flex-grow flex flex-col items-center p-6 text-center pb-32 overflow-y-auto">
        {error && (
          <div className="bg-red-900 border border-red-600 text-red-200 px-4 py-3 rounded-lg relative mb-6 w-full max-w-sm" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full">
                 <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-green-500 mb-6"></div>
                <h2 className="text-2xl font-semibold text-gray-100 animate-pulse">Loading Analysis Model...</h2>
                <p className="text-gray-400 mt-2 max-w-sm">
                    Please wait a moment. This will only happen once.
                </p>
            </div>
        ) : (
            <>
                <div className="w-full max-w-sm mb-8 text-left">
                  <h1 className="text-5xl font-bold text-green-400">Linya</h1>
                  <p className="text-gray-400 mt-1 italic">a mobile guide to your fiber strand</p>
                </div>

                <div className="w-full max-w-sm mb-8">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <SearchIcon className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Search for grades, uses, etc..."
                      className="w-full bg-gray-800 border border-gray-700 rounded-full py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                      aria-label="Search"
                      onFocus={onSearchFocus}
                    />
                  </div>
                </div>

                <img src="https://picsum.photos/seed/abaca/300/200" alt="Abaca Fiber" className="w-full max-w-sm rounded-lg shadow-2xl mb-8 opacity-70" />

                <div className="w-full max-w-sm mt-8">
                  <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-left">
                    <h2 className="text-xl font-semibold text-white mb-5">Snap Tips</h2>
                    <div className="space-y-5">
                      
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-900/50 border border-green-500/30 flex items-center justify-center font-bold text-green-400">1</div>
                        <div>
                          <h3 className="font-semibold text-white">Place under good lighting</h3>
                          <p className="text-gray-400 text-sm mt-1">Ensure the abaca fiber is well-lit for accurate scanning.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-900/50 border border-green-500/30 flex items-center justify-center font-bold text-green-400">2</div>
                        <div>
                          <h3 className="font-semibold text-white">Tap Start Scanning</h3>
                          <p className="text-gray-400 text-sm mt-1">Press the camera button to begin the scanning process.</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-900/50 border border-green-500/30 flex items-center justify-center font-bold text-green-400">3</div>
                        <div>
                          <h3 className="font-semibold text-white">Get instant results</h3>
                          <p className="text-gray-400 text-sm mt-1">Receive grade classification (S2, S3, M1, G) with confidence score.</p>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

            </>
        )}
      </main>

      <BottomNavBar onOpenCamera={onOpenCamera} disabled={isLoading} />
    </div>
  );
};

export default HomeScreen;