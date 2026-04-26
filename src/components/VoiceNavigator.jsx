import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function VoiceNavigator() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const navigate = useNavigate();
  const { role, isLoggedIn } = useApp();
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Initialize Web Speech API
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setTranscript('Listening...');
      };

      recognition.onresult = (event) => {
        const command = event.results[0][0].transcript.toLowerCase();
        setTranscript(`Heard: "${command}"`);
        handleVoiceCommand(command);
        
        // Clear the popup after 3 seconds
        setTimeout(() => setTranscript(''), 3000);
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setTranscript('Error listening');
        setIsListening(false);
        setTimeout(() => setTranscript(''), 2000);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      console.warn("Speech Recognition API not supported in this browser.");
    }
  }, [role]);

  const handleVoiceCommand = (command) => {
    if (command.includes('home')) {
      navigate(role === 'customer' ? '/customer' : '/worker');
    } else if (command.includes('job') || command.includes('work')) {
      navigate(role === 'customer' ? '/my-jobs' : '/jobs');
    } else if (command.includes('learn') || command.includes('education') || command.includes('training')) {
      navigate('/learn');
    } else if (command.includes('profile') || command.includes('account')) {
      navigate('/profile');
    } else {
      setTranscript(`Command not recognized: "${command}"`);
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Your browser does not support Voice Commands. Try using Google Chrome.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error(e);
      }
    }
  };

  if (!isLoggedIn || !role) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '90px', // Above bottom nav
      left: '20px',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }}>
      {/* Transcript Tooltip */}
      {transcript && (
        <div style={{
          background: 'var(--surface)',
          padding: '8px 12px',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-md)',
          fontSize: '0.8125rem',
          fontWeight: 500,
          color: 'var(--text-primary)',
          border: '1px solid var(--outline-variant)',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          {transcript}
        </div>
      )}

      {/* Floating Mic Button */}
      <button 
        onClick={toggleListening}
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: isListening ? '#f44336' : 'var(--primary)',
          color: 'white',
          border: 'none',
          boxShadow: isListening ? '0 0 15px rgba(244,67,54,0.6)' : 'var(--shadow-lg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
      >
        {isListening ? <Mic size={24} /> : <MicOff size={24} />}
      </button>
    </div>
  );
}
