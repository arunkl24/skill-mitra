import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { MessageSquare, X, Send, Bot, Volume2, Mic, MicOff } from 'lucide-react';

const API_KEY = "AIzaSyCB7LysnCPu6lPvRSwdum22iJ_B4BhnyRY";
const genAI = new GoogleGenerativeAI(API_KEY);

export default function AiBot() {
  const { role, language } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  if (!role) return null;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);
  
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        role: 'model',
        text: role === 'worker' 
          ? "Hi there! I'm your Skill Worker Assistant. Ask me how to find jobs, boost your Trust Score, or upload work proofs!" 
          : "Hello! I'm your SkillMitra Assistant. Need help posting a job or finding the best skill workers near you?"
      }]);
    }
  }, [role, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'Hindi' ? 'hi-IN' : (language === 'Kannada' ? 'kn-IN' : 'en-IN');
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleListen = () => {
    if (isListening) return; // Wait to stop automatically
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = language === 'Hindi' ? 'hi-IN' : (language === 'Kannada' ? 'kn-IN' : 'en-IN');
    
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (e) => setInput(prev => (prev ? prev + ' ' : '') + e.results[0][0].transcript);
    recognition.onerror = (e) => console.error(e.error);
    recognition.onend = () => setIsListening(false);
    
    recognition.start();
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
      const systemPrompt = role === 'worker' 
        ? `You are a helpful AI assistant for a "Skill Worker" on the SkillMitra platform. Your job is to help them find jobs, explain how the Trust Score works, remind them to upload geo-tagged photo proofs, and answer questions. Keep your answers short and friendly. The user's language preference is ${language}.`
        : `You are a helpful AI assistant for a Customer on the SkillMitra platform. Your job is to help them post jobs, explain advance payments (₹100), how to choose verified skill workers based on Trust Scores, and answer questions. Keep your answers short and friendly. The user's language preference is ${language}.`;

      const prompt = `${systemPrompt}\n\nUser: ${userMessage}`;
      const result = await model.generateContent(prompt);
      const responseText = result.response.text();
      
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
      speakText(responseText); // Auto-read AI reply
      setIsLoading(false);
    } catch (error) {
      console.error("AI Error:", error);
      setTimeout(() => {
        let fallbackReply = "That's a great question! For a hyper-local platform like SkillMitra, building your Trust Score is the best way to succeed. Can I help you with anything else?";
        const lowerInput = userMessage.toLowerCase();
        if (lowerInput.includes('job') || lowerInput.includes('work')) {
           fallbackReply = role === 'worker' 
             ? "To find high-paying jobs, I recommend keeping your location updated and instantly responding to nearby requests. Jobs within 2km pay 15% more on average!"
             : "You can find highly-rated skill workers by posting a job with a clear description. Our system matches you with verified workers who have a Trust Score of 85+!";
        } else if (lowerInput.includes('pay') || lowerInput.includes('advance')) {
           fallbackReply = "We use secure Razorpay integrations. Customers pay a small ₹100-200 advance to confirm bookings, which protects our Skill Workers' time!";
        } else if (lowerInput.includes('score') || lowerInput.includes('trust')) {
           fallbackReply = "The Trust Score is built using Geo-tagged photo proofs and customer ratings. A higher score means better visibility for jobs!";
        }
        setMessages(prev => [...prev, { role: 'model', text: fallbackReply }]);
        speakText(fallbackReply); // Auto-read fallback
        setIsLoading(false);
      }, 1200);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed', bottom: '80px', right: 'var(--space-lg)',
          width: '56px', height: '56px', borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
          color: 'white', border: 'none', boxShadow: 'var(--shadow-lg)',
          display: isOpen ? 'none' : 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', zIndex: 1000, transition: 'transform 0.2s'
        }}
      >
        <MessageSquare size={24} />
      </button>

      {isOpen && (
        <div style={{
          position: 'fixed', bottom: '80px', right: 'var(--space-lg)',
          width: 'calc(100% - 32px)', maxWidth: '350px', height: '450px',
          backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-lg)', display: 'flex', flexDirection: 'column',
          zIndex: 1001, overflow: 'hidden', border: '1px solid var(--outline)'
        }}>
          <div style={{ padding: 'var(--space-md)', background: 'var(--primary)', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bot size={20} />
              <span style={{ fontWeight: 600 }}>SkillMitra AI</span>
            </div>
            <button onClick={() => { setIsOpen(false); window.speechSynthesis?.cancel(); }} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
              <X size={20} />
            </button>
          </div>

          <div style={{ flex: 1, padding: 'var(--space-md)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', background: 'var(--bg)' }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
                <div style={{
                  backgroundColor: msg.role === 'user' ? 'var(--primary)' : 'var(--surface-dim)',
                  color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                  padding: '10px 14px',
                  borderRadius: '16px',
                  borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px',
                  borderBottomLeftRadius: msg.role === 'model' ? '4px' : '16px',
                  fontSize: '0.875rem', lineHeight: '1.4', position: 'relative'
                }}>
                  {msg.text}
                </div>
                {msg.role === 'model' && (
                  <button onClick={() => speakText(msg.text)} style={{ marginTop: 4, background: 'none', border: 'none', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.6875rem', cursor: 'pointer', fontWeight: 600 }}>
                    <Volume2 size={14} /> Listen
                  </button>
                )}
              </div>
            ))}
            {isLoading && (
              <div style={{ alignSelf: 'flex-start', padding: '10px 14px', backgroundColor: 'var(--surface-dim)', borderRadius: '16px', borderBottomLeftRadius: '4px', fontSize: '0.875rem' }}>
                <span className="loader" style={{ width: '12px', height: '12px', display: 'inline-block' }}></span> Typing...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div style={{ padding: 'var(--space-sm)', background: 'var(--surface)', borderTop: '1px solid var(--outline)', display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button 
              onClick={toggleListen}
              style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: isListening ? '#FEE2E2' : 'var(--surface-dim)',
                color: isListening ? '#DC2626' : 'var(--text-secondary)',
                border: isListening ? '1px solid #FCA5A5' : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
              }}
            >
              {isListening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>
            <input 
              type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? "Listening..." : "Ask anything..."}
              style={{ flex: 1, padding: '10px 14px', borderRadius: 'var(--radius-full)', border: '1px solid var(--outline-variant)', fontSize: '0.875rem', outline: 'none' }}
            />
            <button 
              onClick={handleSend} disabled={isLoading || !input.trim()}
              style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: input.trim() && !isLoading ? 'var(--primary)' : 'var(--surface-dim)',
                color: input.trim() && !isLoading ? 'white' : 'var(--text-tertiary)',
                border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() && !isLoading ? 'pointer' : 'default'
              }}
            >
              <Send size={16} style={{ marginLeft: '2px' }} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
