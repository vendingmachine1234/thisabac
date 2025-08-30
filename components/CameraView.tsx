import React, { useRef, useEffect, useCallback, useState } from 'react';
import CloseIcon from './icons/CloseIcon';
import UploadIcon from './icons/UploadIcon';
import CaptureIcon from './icons/CaptureIcon';
import QuestionMarkIcon from './icons/QuestionMarkIcon';
import HelpView from './HelpView';

interface CameraViewProps {
  onImageReady: (base64Image: string) => void;
  onClose: () => void;
}

const CameraView: React.FC<CameraViewProps> = ({ onImageReady, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState<boolean>(false);

  useEffect(() => {
    let mediaStream: MediaStream;

    const startCamera = async () => {
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
        setStream(mediaStream);
      } catch (err) {
        console.error("Error accessing camera:", err);
        setCameraError("Could not access the camera. Please check permissions.");
      }
    };

    startCamera();

    return () => {
      if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onImageReady(dataUrl.split(',')[1]);
      }
    }
  }, [onImageReady]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        onImageReady(dataUrl.split(',')[1]);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="absolute inset-0 bg-black flex flex-col">
      <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
      
      {cameraError && (
        <div className="absolute inset-0 bg-gray-900 flex flex-col items-center justify-center p-4">
            <p className="text-red-400 text-center">{cameraError}</p>
            <button onClick={onClose} className="mt-4 bg-green-500 text-white px-4 py-2 rounded-lg">Go Back</button>
        </div>
      )}

      {/* Top Controls */}
      <div className="absolute top-5 left-5 right-5 flex justify-between items-center">
        <button onClick={onClose} className="bg-black/50 p-3 rounded-full hover:bg-black/80 transition-colors" aria-label="Close camera">
          <CloseIcon className="w-6 h-6 text-white" />
        </button>
        <button onClick={() => setShowHelp(true)} className="bg-black/50 p-3 rounded-full hover:bg-black/80 transition-colors" aria-label="Show help">
          <QuestionMarkIcon className="w-6 h-6 text-white" />
        </button>
      </div>
      <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-center">
        <button onClick={handleUploadClick} className="absolute left-8 bg-white/20 p-3 rounded-full hover:bg-white/40 transition-colors" aria-label="Upload image">
          <UploadIcon className="w-6 h-6 text-white" />
        </button>

        <button onClick={handleCapture} className="w-20 h-20 rounded-full border-4 border-white bg-transparent flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Capture image">
          <CaptureIcon className="w-16 h-16 text-white" />
        </button>
      </div>
      <canvas ref={canvasRef} className="hidden" />
      {showHelp && <HelpView onClose={() => setShowHelp(false)} />}
    </div>
  );
};

export default CameraView;