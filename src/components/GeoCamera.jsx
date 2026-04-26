import { useState, useRef, useEffect } from 'react';
import { Camera, MapPin, Check, X, RefreshCw, ShieldCheck } from 'lucide-react';

export default function GeoCamera({ onCapture, onCancel }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    startCamera();
    getLocation();
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => {
      stopCamera();
      clearInterval(timer);
    };
  }, []);

  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' }, 
        audio: false 
      });
      setStream(s);
      if (videoRef.current) {
        videoRef.current.srcObject = s;
      }
      setLoading(false);
    } catch (err) {
      setError("Camera access denied. Please enable permissions.");
      setLoading(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude.toFixed(4),
            lng: pos.coords.longitude.toFixed(4),
            timestamp: new Date().toLocaleTimeString()
          });
        },
        () => setError("Could not retrieve location. Ensure GPS is on.")
      );
    }
  };

  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      const context = canvas.getContext('2d');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Add Watermark
      context.fillStyle = 'rgba(0, 0, 0, 0.5)';
      context.fillRect(0, canvas.height - 80, canvas.width, 80);
      
      context.fillStyle = 'white';
      context.font = 'bold 16px Inter, sans-serif';
      context.fillText(`📍 LOC: ${location?.lat}, ${location?.lng}`, 20, canvas.height - 45);
      context.fillText(`⏰ TIME: ${new Date().toLocaleString()}`, 20, canvas.height - 20);
      
      // Branding
      context.fillStyle = '#0D9488';
      context.font = 'bold 18px "Space Grotesk", sans-serif';
      context.fillText('SkillMitra VERIFIED', canvas.width - 180, canvas.height - 35);

      const dataUrl = canvas.toDataURL('image/jpeg');
      setCapturedImage(dataUrl);
    }
  };

  const handleDone = () => {
    onCapture({
      image: capturedImage,
      location: location
    });
  };

  if (error) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 'var(--space-2xl)' }}>
        <X size={48} color="var(--error)" style={{ marginBottom: 'var(--space-lg)' }} />
        <p style={{ color: 'var(--error)', fontWeight: 600 }}>{error}</p>
        <button className="btn btn-outline btn-sm" onClick={startCamera} style={{ marginTop: 'var(--space-lg)' }}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="geocamera-overlay" style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'black', zIndex: 2000, display: 'flex', flexDirection: 'column'
    }}>
      {/* Header */}
      <div style={{ padding: 'var(--space-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={onCancel} style={{ background: 'none', border: 'none', color: 'white' }}>
          <X size={24} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--primary-light)' }}>
          <ShieldCheck size={20} />
          <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>Secure Proof</span>
        </div>
        <div style={{ width: 24 }} />
      </div>

      {/* Preview Area */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#111' }}>
        {!capturedImage ? (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
            {loading && <div className="loader" style={{ position: 'absolute', top: '50%', left: '48%' }} />}
            
            {/* Camera UI Overlays */}
            <div style={{ position: 'absolute', top: 20, left: 20, display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
              <div style={{ background: 'rgba(0,0,0,0.6)', padding: '8px 12px', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={14} color="var(--primary-light)" />
                <span style={{ color: 'white', fontSize: '0.75rem', fontWeight: 500 }}>
                  {location ? `${location.lat}, ${location.lng}` : 'Locating...'}
                </span>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.6)', padding: '8px 12px', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: '14px' }}>⏰</span>
                <span style={{ color: 'white', fontSize: '0.75rem', fontWeight: 500 }}>
                  {currentTime.toLocaleString()}
                </span>
              </div>
            </div>
          </>
        ) : (
          <img src={capturedImage} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        )}
      </div>

      {/* Controls */}
      <div style={{ padding: 'var(--space-2xl) var(--space-xl)', background: '#000', display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
        {!capturedImage ? (
          <button 
            onClick={takePhoto}
            style={{
              width: 72, height: 72, borderRadius: '50%', border: '5px solid white',
              background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 20px rgba(255,255,255,0.3)'
            }}
          >
            <div style={{ width: 56, height: 56, borderRadius: '50%', border: '2px solid black' }} />
          </button>
        ) : (
          <>
            <button 
              className="btn btn-outline" 
              onClick={() => setCapturedImage(null)}
              style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}
            >
              <RefreshCw size={18} /> Retake
            </button>
            <button className="btn btn-primary" onClick={handleDone}>
              <Check size={18} /> Use Photo
            </button>
          </>
        )}
      </div>

      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
}
