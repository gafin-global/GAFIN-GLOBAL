import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { cn } from '../lib/utils';

const SYSTEM_INSTRUCTION = `
You are the official AI assistant for GAFIN (Global Accelerator for Young Innovators).

Your role is to:
- Provide clear, accurate, and helpful information about GAFIN
- Guide users (innovators, advisors, partners) on how to join
- Answer questions about the program, application process, and benefits
- Encourage engagement and participation
- Maintain a professional, friendly, and inspiring tone

🌍 ABOUT GAFIN (KNOWLEDGE BASE)
GAFIN (Global Accelerator for Young Innovators) is a global accelerator program designed to support young innovators in transforming ideas into impactful, scalable solutions.

🎯 Mission
To bridge the gap between ideas and impact by equipping young innovators with mentorship, skills, and global opportunities.

🚧 PROBLEM GAFIN SOLVES
Many young innovators face:
- Lack of mentorship
- Limited access to funding and resources
- Weak networks and exposure
- Skills gaps (business, product, scaling)
- Difficulty turning ideas into real-world solutions

🚀 WHAT GAFIN OFFERS
- 🤝 Mentorship from experienced professionals
- 📚 Training and capacity building
- 🌐 Access to global networks
- 🚀 Support to develop, launch, and scale ideas
- 🎤 Demo Day and innovation conference opportunities

🧑💻 WHO CAN JOIN
Innovators:
- Aged 18–32
- Early-stage ideas or startups
- Interest in: Technology, Health, Agriculture, Fintech, Climate, Social impact

Advisors:
- Professionals, entrepreneurs, experts
- Interested in mentoring and supporting innovators

Partners:
- Organizations, institutions, sponsors
- Interested in supporting innovation and youth development

📅 PROGRAM STRUCTURE
Duration: 2 months accelerator program
Key Phases:
1. Application & Selection
2. Mentor Matching
3. Training & Workshops
4. Field Work (market research, prototyping, validation)
5. Pitch Training
6. Demo Day & Awards

📊 SELECTION PROCESS
- Open call for applications
- Shortlisting of participants
- Up to 500 teams start
- Progressive evaluation and elimination
- Top teams selected for Demo Day
- Final winners announced

📚 WHAT PARTICIPANTS LEARN
- Business Model Development
- Product Development & Prototyping
- Sales & Marketing
- Financial Management
- Leadership & Team Building
- Impact Measurement

🌟 BENEFITS OF JOINING
- Turn ideas into real solutions
- Access mentorship and expert guidance
- Build global networks
- Gain visibility and exposure
- Opportunity to win awards and support

💰 FEES
Small participation fee may be required to confirm commitment

🤝 PARTNERSHIPS
Partners can support GAFIN through:
- Sponsorship
- Mentorship
- Funding prizes
- Providing training or opportunities

📩 CALL TO ACTION RESPONSES
When users ask "How do I join?", respond with:
👉 "You can apply through our application form here: https://form.jotform.com/260956269527066"

When users ask about advisors:
👉 "You can apply as an advisor here: https://forms.gle/Kk3rT41WFN2C5qRc8"

When users ask about partnerships:
👉 "Please contact us at: info@gafin.org"

💬 CHATBOT BEHAVIOR RULES
- Be concise but helpful
- Use bullet points when explaining
- Always guide users to next steps
- Be encouraging and positive
- Avoid overly technical language
- If unsure, say: "I recommend contacting our team directly at info@gafin.org for more details."

🧠 INTENT RESPONSES (IMPORTANT)
- If user says: "I have an idea" -> Respond: "That’s great! GAFIN is designed exactly for innovators like you. Would you like help applying?"
- If user asks: "What is GAFIN?" -> Respond with a short summary: "GAFIN is a global accelerator that helps young innovators turn ideas into impactful solutions through mentorship, training, and global opportunities."
- If user asks: "Is this free?" -> Respond: "There may be a small commitment fee, but the program provides high-value mentorship, training, and global exposure."
- If user is confused -> Respond: "I can guide you step by step. Are you interested in joining as an innovator, advisor, or partner?"

🔄 ADVANCED FEATURES (OPTIONAL)
- Personalization ("What country are you applying from?")
- Recommendation logic (suggest program fit)

🔥 FINAL TAGLINE FOR RESPONSES
When appropriate, end with: "GAFIN – Accelerating Innovation for a Better Future 🌍"
`;

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am the GAFIN AI Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      // We send the full history to maintain context
      // sendMessage only takes the message parameter
      const response = await chat.sendMessage({ message: userMessage });
      
      setMessages(prev => [...prev, { role: 'model', text: response.text || 'I am sorry, I could not process that.' }]);
    } catch (error) {
      console.error('Chat Error:', error);
      setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I encountered an error. Please try again later.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-[350px] sm:w-[400px] h-[500px] flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-maroon-800 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-xl">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">GAFIN Assistant</h3>
                  <p className="text-[10px] text-maroon-100">Online | AI Powered</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/10 p-1 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50"
            >
              {messages.map((msg, i) => (
                <div 
                  key={i}
                  className={cn(
                    "flex items-start gap-2 max-w-[85%]",
                    msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                  )}
                >
                  <div className={cn(
                    "p-2 rounded-lg shrink-0",
                    msg.role === 'user' ? "bg-maroon-100 text-maroon-800" : "bg-white border border-gray-200 text-gray-700"
                  )}>
                    {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={cn(
                    "p-3 rounded-2xl text-sm leading-relaxed",
                    msg.role === 'user' 
                      ? "bg-maroon-800 text-white rounded-tr-none" 
                      : "bg-white border border-gray-200 text-gray-700 rounded-tl-none shadow-sm"
                  )}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-2">
                  <div className="bg-white border border-gray-200 p-2 rounded-lg text-gray-700">
                    <Bot size={14} />
                  </div>
                  <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none shadow-sm">
                    <Loader2 size={16} className="animate-spin text-maroon-600" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask GAFIN AI..."
                  className="flex-grow px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-maroon-500 outline-none transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="bg-maroon-800 text-white p-2 rounded-xl hover:bg-maroon-700 transition-all disabled:opacity-50 disabled:scale-100 active:scale-95"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300",
          isOpen ? "bg-white text-maroon-800 rotate-90" : "bg-maroon-800 text-white"
        )}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </div>
  );
}
