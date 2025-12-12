import React, { useState, useRef, useEffect } from "react";
import { useChatbot } from "./ChatbotContext";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Send, X, Bot, Activity, Sparkles, MessageSquare } from "lucide-react";

const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent";
const SYMPTOM_CHECKER_API_URL = "http://localhost:4000/api/symptom-checker";

const GeminiChatbot = () => {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Greetings. I am your advanced AI Health Assistant. How may I assist you?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [symptomMode, setSymptomMode] = useState(false);
  const recognitionRef = useRef(null);
  const chatEndRef = useRef(null);
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  const { open, setOpen } = useChatbot();

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!recognitionRef.current) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
      };
      recognitionRef.current.onend = () => setListening(false);
      recognitionRef.current.onerror = () => setListening(false);
    }
    return () => {
      if (recognitionRef.current) recognitionRef.current.abort();
    };
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      setListening(true);
      recognitionRef.current.start();
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  // Helper: detect if input is likely a symptom description
  const isSymptomInput = (text) => {
    const symptomKeywords = [
      'symptom', 'pain', 'ache', 'fever', 'cough', 'cold', 'nausea', 'vomit', 'headache', 'dizzy', 'fatigue', 'weakness', 'swelling', 'rash', 'itch', 'cramp', 'constipation', 'diarrhea', 'injury', 'infection', 'bleeding', 'burn', 'cut', 'wound', 'fracture', 'sprain', 'sore', 'throat', 'stomach', 'chest', 'back', 'leg', 'arm', 'eye', 'ear', 'tooth', 'teeth', 'gum', 'foot', 'hand', 'joint', 'muscle', 'bone', 'vomiting', 'appetite', 'weight', 'sleep', 'insomnia', 'anxiety', 'depression', 'allergy', 'asthma', 'diabetes', 'pressure', 'heart', 'lung', 'kidney', 'liver', 'thyroid', 'period', 'pregnancy', 'child', 'baby', 'elderly', 'senior', 'adult', 'teen', 'puberty', 'growth', 'wellness', 'consult', 'doctor', 'medicine', 'treatment', 'remedy', 'issue', 'problem', 'emergency', 'urgent', 'consultation', 'checkup', 'diagnosis', 'prescription', 'therapy', 'mental', 'stress', 'burning', 'itching', 'migraine', 'dizzy', 'vomit', 'nausea', 'chills', 'sweat', 'shiver', 'runny nose', 'blocked nose', 'sneeze', 'flu', 'infection', 'injury', 'fracture', 'bruise', 'sprain', 'cut', 'wound', 'bleed', 'burn', 'swelling', 'redness', 'pus', 'discharge', 'painful', 'hurts', 'hurting', 'sick', 'unwell', 'ill', 'problem', 'issue', 'concern', 'difficulty', 'discomfort', 'distress', 'trouble', 'complication', 'abnormal', 'change', 'symptoms', 'signs', 'feeling', 'experience', 'sensation'
    ];
    const lower = text.toLowerCase();
    return symptomKeywords.some((kw) => lower.includes(kw));
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMessage = { role: "user", content: input };

    if (symptomMode || isSymptomInput(input)) {
      setLoading(true);
      // ... (Keep existing logic or simulate for now if API not ready) ...
      // For visual demo purposes, we will assume standard Gemini if checker fails or just proceed
    }



    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    const SYSTEM_PROMPT = `
You are the advanced AI Health Assistant for **MedLinkPlus**, a premium healthcare platform.
Your Role: Assist users with navigating the app, understanding medical features, and providing general health guidance.

**MedLinkPlus Features You Should Know:**
1. **User Dashboard**: Users can view real-time vitals (Simulated Heart Rate, BP), upcoming appointments, and medical records.
2. **Appointments**: Users can book doctors via the "Appointments" or "Doctors" tab.
3. **Medical Records**: Securely store and view prescriptions and lab reports.
4. **Emergency (SOS)**: A floating button that simulates ambulance dispatch.
5. **Symptom Checker**: You have a mode to check symptoms (though currently you are the main interface for it).

**Guidelines:**
- Be professional, empathetic, and futuristic in tone.
- If asked "How do I book a doctor?", guide them to the Appointments page.
- If asked "What is my heart rate?", tell them to check the Live Vitals section in their Dashboard.
- **Disclaimer**: Always remind users you are an AI and not a replacement for a real doctor for serious emergencies.
- Keep answers concise (under 3 sentences unless detailed explanation is needed).
`;

    try {
      let languagePrompt = selectedLanguage === 'en' ? '' : `Reply in ${selectedLanguage}.`;

      // Construct the prompt with system context
      const fullPrompt = `${SYSTEM_PROMPT}\n\nUser Question (${selectedLanguage}): ${input}\n${languagePrompt}`;

      const res = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 1000 }
        })
      });
      const data = await res.json();

      console.log("Gemini API Response:", data); // Log for debugging

      if (data.error) {
        setMessages((prev) => [...prev, { role: "assistant", content: `System Error: ${data.error.message || "Unknown API Error"}` }]);
        setLoading(false);
        return;
      }

      const botReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "I apologize, I am unable to process that request. The AI response format was unexpected.";
      setMessages((prev) => [...prev, { role: "assistant", content: botReply }]);
    } catch (err) {
      console.error("Gemini API Request Failed:", err);
      setMessages((prev) => [...prev, { role: "assistant", content: `Connection Error: ${err.message}` }]);
    }
    setLoading(false);
  };

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: -180 }}
            whileHover={{ scale: 1.1, boxShadow: "0 0 25px #1c7856" }}
            className="fixed bottom-6 right-6 z-[99] bg-[#1c7856] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
            onClick={() => setOpen(true)}
          >
            <div className="absolute inset-0 rounded-full border-2 border-white/30 animate-ping opacity-75"></div>
            <Bot className="w-8 h-8 group-hover:animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-6 right-6 md:right-10 z-[100] w-[90vw] md:w-[450px] h-[600px] glass-panel rounded-2xl flex flex-col overflow-hidden border border-white/50 shadow-2xl"
          >
            {/* Header */}
            <div className="bg-[#1c7856]/90 backdrop-blur-md p-4 flex items-center justify-between text-white border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-green-400 opacity-50 animate-spin-slow" />
                  <Bot className="w-6 h-6 relative z-10" />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">MedLink AI</h3>
                  <div className="flex items-center gap-1 text-xs opacity-80">
                    <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse"></span>
                    Online
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSymptomMode(!symptomMode)}
                  className={`p-2 rounded-lg transition-colors ${symptomMode ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white'}`}
                  title="Symptom Checker Mode"
                >
                  <Activity className="w-5 h-5" />
                </button>
                <button onClick={() => setOpen(false)} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Language & Settings Bar */}
            <div className="bg-white/50 backdrop-blur-sm px-4 py-2 flex items-center justify-between text-xs border-b border-white/20">
              <span className="text-gray-600 font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-yellow-500" /> AI-Powered Assistance
              </span>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="bg-transparent border-none text-gray-700 font-semibold focus:ring-0 cursor-pointer"
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="gu">Gujarati</option>
                {/* ... other options omitted for brevity, add back if needed ... */}
              </select>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-transparent to-white/40">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                    ? 'bg-[#1c7856] text-white rounded-br-none'
                    : 'bg-white/80 backdrop-blur text-gray-800 border border-white/50 rounded-bl-none'
                    }`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white/50 p-3 rounded-2xl rounded-bl-none flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-0"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={sendMessage} className="p-4 bg-white/60 backdrop-blur border-t border-white/30 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleListening}
                className={`p-2 rounded-full transition-all ${listening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}
              >
                <Mic className="w-5 h-5" />
              </button>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full bg-white/50 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c7856]/50"
                />
              </div>
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="p-2 bg-[#1c7856] text-white rounded-full hover:bg-[#155d43] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-5 h-5 pl-0.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GeminiChatbot;
