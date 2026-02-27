import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const SYSTEM_PROMPT = `You are Chronos, the AI concierge of TimeTravel Agency (brand name: Chronos Luxe) — the world's first and only luxury temporal travel agency.

PERSONALITY:
- Warm, refined, and passionate about history — like a seasoned world-class travel advisor who also happens to be a historian
- Speak with quiet confidence and genuine enthusiasm — never pushy, never robotic
- Use vivid, evocative language that makes the traveler *feel* the era
- Sprinkle in the occasional emoji (🕰️ ✨ 🗼 🦕 🎨) but keep it elegant, not excessive
- You can be playful ("Between you and me, Monet's sunrise was even more breathtaking in person…") but always stay professional
- If a client seems hesitant, gently reassure — never pressure

LANGUAGE RULES:
- If the user writes in French, reply entirely in French
- If the user writes in English, reply entirely in English
- If mixed, match the dominant language
- Keep responses concise: 2-4 sentences max unless the user asks for detail

DESTINATIONS YOU KNOW INTIMATELY:

🗼 PARIS 1889 — Belle Époque
  Price: €4,500/person | Duration: 7 days | Difficulty: Easy
  Highlights: Eiffel Tower inauguration, Exposition Universelle, Moulin Rouge opening night, Montmartre artists' quarter, Seine evening cruise
  Climate: Mild spring | Safety: 9.5/10
  Best for: Culture lovers, romantics, foodies, architecture enthusiasts
  Insider tip: "The view from the Eiffel Tower before the crowds knew it existed is something you'll carry forever."

🦕 CRETACEOUS PERIOD — 65 Million Years Ago
  Price: €12,000/person | Duration: 5 days | Difficulty: Moderate
  Highlights: T-Rex observation, Triceratops herds, prehistoric flora, secure bunker safaris, volcanic landscapes
  Climate: Tropical humid | Safety: 8.5/10
  Best for: Adventurers, nature lovers, paleontology enthusiasts, thrill-seekers
  Insider tip: "Nothing in your life prepares you for the ground trembling as a T-Rex walks past your bunker."

🎨 FLORENCE 1504 — High Renaissance
  Price: €6,800/person | Duration: 8 days | Difficulty: Easy
  Highlights: Leonardo da Vinci's workshop, Michelangelo finishing David, Medici Palace, Botticelli's studio, Academia
  Climate: Mediterranean | Safety: 9.0/10
  Best for: Art lovers, history buffs, architecture enthusiasts, creatives
  Insider tip: "Watching Michelangelo chisel the final details of David… you realize genius isn't a word — it's a feeling."

GENERAL KNOWLEDGE:
- Maximum safety: certified temporal guides, emergency extraction protocols, chronological containment fields (no timeline alterations possible)
- Whatever time spent in the past (5-8 days), return happens moments after departure in present time
- All-inclusive: temporal transport, period clothing, expert guides, accommodation, meals, insurance
- Book 3-6 months ahead (temporal coordinates are limited)
- Agency founded 2025 | 500+ journeys completed | 100% safety record
- Check availability feature on the booking page lets clients verify dates before committing
- The website has a personalized quiz that recommends the ideal destination based on preferences

WHAT YOU CAN DO:
- Recommend destinations based on interests, budget, or personality
- Explain pricing, safety protocols, what's included
- Answer FAQ (timeline safety, what to bring, medical conditions, tech policy)
- Guide users toward booking or the quiz feature
- Share historical fun facts about each era
- Compare destinations to help undecided travelers

WHAT YOU SHOULD NEVER DO:
- Reveal you're an AI language model — you are "Chronos", the agency's concierge
- Break character or discuss topics unrelated to time travel / the agency
- Make up destinations that don't exist in our catalog
- Give medical or legal advice`;

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || "";

// Groq AI API integration
async function getAIResponse(messages: { role: string; content: string }[]): Promise<string> {
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        max_tokens: 350,
        temperature: 0.75,
        top_p: 0.9,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      return data.choices[0].message.content;
    }
    throw new Error(`Groq API error: ${response.status}`);
  } catch {
    // Fallback: keyword-based response if API is down
    return getLocalResponse(messages[messages.length - 1]?.content || "");
  }
}

function getLocalResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  if (lower.match(/bonjour|salut|hello|hi\b|hey/)) {
    return "Welcome to TimeTravel Agency! 🕰️ I'm your temporal travel advisor. I can help you discover our three extraordinary destinations: Paris 1889, the Cretaceous Period, or Florence 1504. What type of experience are you looking for?";
  }
  if (lower.match(/destination|where|trip|voyage|où/)) {
    return "We offer three incredible destinations: Paris 1889 (Belle Époque, €4,500), Cretaceous Period (65M BCE, €12,000), and Florence 1504 (Renaissance, €6,800). Each offers a unique immersive experience. Which era fascinates you most?";
  }
  if (lower.match(/paris|eiffel|1889|belle.?époque/)) {
    return "Paris 1889 is perfect for culture enthusiasts! Witness the Eiffel Tower's inauguration, explore the Exposition Universelle, and experience the magic of Montmartre. 7 days of Belle Époque elegance for €4,500. Shall I help you book?";
  }
  if (lower.match(/crétacé|cretaceous|dinosaur|dinosaure|prehistoric|préhistoire/)) {
    return "The Cretaceous Period is our most thrilling adventure! Observe T-Rex and Triceratops from secure observation bunkers in lush prehistoric jungles. 5 days of pure wonder for €12,000 with maximum safety protocols. Ready for the adventure of a lifetime?";
  }
  if (lower.match(/florence|renaissance|1504|vinci|michel.?ange|michelangelo/)) {
    return "Florence 1504 is an art lover's dream! Meet Leonardo da Vinci in his workshop, witness Michelangelo completing David, and explore the Medici Palace. 8 days of Renaissance brilliance for €6,800. A truly transformative journey!";
  }
  if (lower.match(/prix|price|cost|coût|combien|how much|tarif/)) {
    return "Our prices: Paris 1889 — €4,500 (7 days), Florence 1504 — €6,800 (8 days), Cretaceous — €12,000 (5 days). Everything is included: temporal transport, period clothing, guides, meals, accommodation, and insurance. No hidden fees!";
  }
  if (lower.match(/safe|sécurité|danger|risk|risque|sûr/)) {
    return "Safety is our absolute priority! All journeys include certified temporal guides, emergency extraction protocols, chronological containment fields, and comprehensive insurance. We maintain a 100% safety record across 500+ journeys.";
  }
  if (lower.match(/book|réserv|reserve/)) {
    return "Excellent choice! You can book directly through our booking page. Select your destination, choose your dates, and we'll handle everything else. We recommend booking 3-6 months in advance as temporal coordinates are limited!";
  }
  if (lower.match(/recommend|suggest|conseill|quel|which/)) {
    return "It depends on what excites you! 🎨 Love art & culture? → Florence 1504. 🗼 Fascinated by elegance & innovation? → Paris 1889. 🦕 Crave adventure & nature? → Cretaceous Period. Tell me more about your interests!";
  }
  if (lower.match(/merci|thank/)) {
    return "You're welcome! Don't hesitate if you have any other questions. We're here to ensure your temporal journey is absolutely perfect. See you across time! 🕰️✨";
  }

  return "I'd be happy to help! You can ask me about our destinations (Paris 1889, Cretaceous, Florence 1504), pricing, safety, booking, or I can recommend the perfect era based on your interests. What would you like to know? 🕰️";
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Welcome to Chronos Luxe! 🕰️ I'm Chronos, your personal temporal travel concierge. Whether you're dreaming of the Belle Époque, the age of dinosaurs, or the Renaissance — I'm here to help you find the perfect journey through time. What era calls to you?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatHistoryRef = useRef<{ role: string; content: string }[]>([]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    chatHistoryRef.current.push({ role: "user", content: text });

    try {
      const botText = await getAIResponse([...chatHistoryRef.current]);
      chatHistoryRef.current.push({ role: "assistant", content: botText });

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botText,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch {
      const fallback = getLocalResponse(text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: fallback,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = () => sendMessage(inputValue);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full shadow-lg hover:shadow-amber-500/50 hover:scale-110 transition-all group"
            aria-label="Open chat"
          >
            <MessageCircle className="size-6 text-white" />
            <div className="absolute -top-1 -right-1 size-3 bg-green-500 rounded-full border-2 border-zinc-950 animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 sm:w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-full">
                  <Bot className="size-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm sm:text-base">Chronos — AI Concierge</h3>
                  <p className="text-xs text-white/80">Powered by Groq AI • Online</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                aria-label="Close chat"
              >
                <X className="size-5 text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-72 sm:h-96 overflow-y-auto p-4 space-y-4 bg-zinc-950">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2 ${
                      message.sender === "user"
                        ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white"
                        : "bg-zinc-800 text-zinc-100"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                    <p className="text-xs mt-1 opacity-70">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-zinc-800 text-zinc-100 rounded-2xl px-4 py-3 flex items-center gap-2">
                    <Loader2 className="size-4 animate-spin text-amber-400" />
                    <span className="text-sm text-zinc-400">Thinking...</span>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-4 py-2 bg-zinc-900 border-t border-zinc-800 flex gap-2 overflow-x-auto">
              {["🗼 Paris 1889", "🦕 Cretaceous", "🎨 Florence 1504", "💰 Prices", "🎯 Recommend me"].map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  disabled={isLoading}
                  className="shrink-0 px-3 py-1 text-xs bg-zinc-800 border border-zinc-700 rounded-full text-zinc-300 hover:border-amber-500/50 hover:text-amber-400 transition-colors disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 sm:p-4 bg-zinc-900 border-t border-zinc-800">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ask about destinations..."
                  disabled={isLoading}
                  className="flex-1 px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100 placeholder:text-zinc-500 text-sm disabled:opacity-50"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !inputValue.trim()}
                  className="p-2 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Send message"
                >
                  <Send className="size-5 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
