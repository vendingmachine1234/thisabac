import React, { useState, useCallback, useEffect } from 'react';
import HomeScreen from './components/HomeScreen';
import CameraView from './components/CameraView';
import ScanningScreen from './components/ScanningScreen';
import ResultsScreen from './components/ResultsScreen';
import { loadModel, analyzeAbacaImage } from './services/geminiService';
import { AbacaResult } from './types';
import SearchView from './components/SearchView';
import GradeDetailView from './components/GradeDetailView';
import { searchableGrades, SearchableGrade } from './data/searchData';

type View = 'home' | 'camera' | 'scanning' | 'results';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [scanResult, setScanResult] = useState<AbacaResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [imageToScan, setImageToScan] = useState<string | null>(null);
  const [isModelLoading, setIsModelLoading] = useState<boolean>(true);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGrade, setSelectedGrade] = useState<SearchableGrade | null>(null);

  useEffect(() => {
    loadModel()
      .then(() => setIsModelLoading(false))
      .catch(e => {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        setError(errorMessage);
        setIsModelLoading(false);
      });
  }, []);

  const handleScan = useCallback(async (imageBase64: string) => {
    if (isModelLoading) {
      setError("Model is still loading, please wait.");
      return;
    }

    setImageToScan(imageBase64);
    setView('scanning');
    setIsScanning(true);
    setError(null);
    try {
      const image = new Image();
      image.src = `data:image/jpeg;base64,${imageBase64}`;
      
      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = (err) => reject(new Error('Failed to load image for analysis.'));
      });

      // Run analysis and a minimum 2-second delay in parallel
      const analysisPromise = analyzeAbacaImage(image);
      const delayPromise = new Promise(resolve => setTimeout(resolve, 2000));

      const [result] = await Promise.all([analysisPromise, delayPromise]);

      setScanResult(result as AbacaResult);
      setView('results');
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Analysis Failed: ${errorMessage}`);
      setView('home'); // Go back home on error
    } finally {
      setIsScanning(false);
    }
  }, [isModelLoading]);

  const handleReset = useCallback(() => {
    setView('camera');
    setScanResult(null);
    setError(null);
    setImageToScan(null); 
  }, []);

  const handleBackToHome = useCallback(() => {
    setView('home');
    setScanResult(null);
    setError(null);
    setImageToScan(null);
  }, []);

  const handleSearchFocus = () => {
    setIsSearching(true);
  };

  const handleSearchClose = () => {
    setIsSearching(false);
    setSearchQuery('');
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleSelectGrade = (gradeId: string) => {
    const grade = searchableGrades.find(g => g.id === gradeId);
    if (grade) {
      setSelectedGrade(grade);
      setIsSearching(false);
      setSearchQuery('');
    }
  };

  const handleOpenCameraFromDetail = () => {
    setSelectedGrade(null);
    setIsSearching(false);
    setSearchQuery('');
    setView('camera');
  };
  
  const handleDetailBack = () => {
    setSelectedGrade(null);
  };

  const renderView = () => {
    const homeScreen = <HomeScreen onOpenCamera={() => setView('camera')} error={error} isLoading={isModelLoading} onSearchFocus={handleSearchFocus} />;
    
    switch (view) {
      case 'camera':
        return <CameraView onImageReady={handleScan} onClose={() => setView('home')} />;
      case 'scanning':
        return imageToScan ? <ScanningScreen imageSrc={imageToScan} /> : homeScreen;
      case 'results':
        return scanResult && imageToScan ? <ResultsScreen result={scanResult} onReset={handleReset} imageSrc={imageToScan} onBackToHome={handleBackToHome} /> : homeScreen;
      case 'home':
      default:
        return homeScreen;
    }
  };

  return (
    <div className="w-screen h-screen bg-gray-900 text-white overflow-hidden">
      <div className="max-w-lg mx-auto h-full relative">
        {renderView()}
        {isSearching && <SearchView query={searchQuery} onQueryChange={handleSearchChange} onClose={handleSearchClose} onSelectGrade={handleSelectGrade} />}
        {selectedGrade && <GradeDetailView grade={selectedGrade} onBack={handleDetailBack} onOpenCamera={handleOpenCameraFromDetail} />}
      </div>
    </div>
  );
};

export default App;