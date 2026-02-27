import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Is time travel really safe?",
    answer: "Absolutely. Our temporal technology has been rigorously tested and certified by international safety authorities. Each journey includes certified temporal guides, emergency extraction protocols, and comprehensive insurance coverage. We maintain a perfect safety record with over 500 completed journeys."
  },
  {
    question: "What happens if I change something in the past?",
    answer: "Our chronological containment fields prevent any alterations to the timeline. You'll experience history as an observer in a secure temporal bubble—you can see, hear, and interact within controlled parameters, but cannot alter historical events. Think of it as the ultimate immersive museum experience."
  },
  {
    question: "How long does a journey take in 'real time'?",
    answer: "Here's the fascinating part: regardless of how long you spend in the past (5-8 days typically), you'll return to our present time just moments after you left. Advanced temporal synchronization ensures minimal time displacement in your current timeline."
  },
  {
    question: "What's included in the price?",
    answer: "Everything. Your investment includes temporal transportation, period-appropriate clothing and accessories, expert historical guides, accommodations, meals, safety equipment, comprehensive insurance, and 24/7 support throughout your journey. No hidden fees, no surprises."
  },
  {
    question: "Do I need special training or qualifications?",
    answer: "No special qualifications needed! We provide a comprehensive pre-departure briefing covering safety protocols, historical context, and cultural etiquette. Our difficulty ratings (Easy, Moderate, Advanced) help you choose a journey matching your comfort level."
  },
  {
    question: "Can I bring modern technology with me?",
    answer: "Limited modern technology is permitted for safety and communication purposes, but must remain concealed. We provide specialized temporal-compatible cameras for photography and communication devices for emergencies. Personal devices must be left behind to maintain historical authenticity."
  },
  {
    question: "What if I have medical conditions or dietary restrictions?",
    answer: "We accommodate most medical conditions and dietary needs. Our medical team reviews all health information during booking, and we can provide period-appropriate alternatives for dietary restrictions. Certain conditions may restrict access to more physically demanding destinations."
  },
  {
    question: "How far in advance should I book?",
    answer: "We recommend booking 3-6 months in advance. Temporal coordinates are limited due to chronological regulations, and popular dates (like the Eiffel Tower inauguration) book quickly. Last-minute bookings may be available depending on temporal availability."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-4 bg-zinc-900 scroll-mt-20">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-xl text-zinc-400">
            Everything you need to know about temporal travel
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-zinc-800/50 border border-zinc-700 rounded-xl overflow-hidden hover:border-amber-500/50 transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left group"
              >
                <span className="font-semibold text-lg group-hover:text-amber-400 transition-colors pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`size-5 text-amber-400 shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-5 text-zinc-300 leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}
