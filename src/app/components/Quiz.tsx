import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, RotateCcw } from "lucide-react";
import { Link } from "react-router";
import { destinations } from "../data/destinations";

interface QuizQuestion {
  question: string;
  options: { label: string; scores: Record<string, number> }[];
}

const quizQuestions: QuizQuestion[] = [
  {
    question: "What type of experience are you looking for?",
    options: [
      { label: "Cultural and artistic", scores: { "florence-1504": 3, "paris-1889": 2, cretaceous: 0 } },
      { label: "Adventure and nature", scores: { "florence-1504": 0, "paris-1889": 1, cretaceous: 3 } },
      { label: "Elegance and refinement", scores: { "florence-1504": 1, "paris-1889": 3, cretaceous: 0 } },
    ],
  },
  {
    question: "Which historical period fascinates you?",
    options: [
      { label: "Modern history (19th–20th century)", scores: { "florence-1504": 0, "paris-1889": 3, cretaceous: 0 } },
      { label: "Ancient times and origins", scores: { "florence-1504": 0, "paris-1889": 0, cretaceous: 3 } },
      { label: "Renaissance and classicism", scores: { "florence-1504": 3, "paris-1889": 1, cretaceous: 0 } },
    ],
  },
  {
    question: "You prefer:",
    options: [
      { label: "Urban excitement", scores: { "florence-1504": 1, "paris-1889": 3, cretaceous: 0 } },
      { label: "Wild nature", scores: { "florence-1504": 0, "paris-1889": 0, cretaceous: 3 } },
      { label: "Art and architecture", scores: { "florence-1504": 3, "paris-1889": 2, cretaceous: 0 } },
    ],
  },
  {
    question: "Your ideal activity:",
    options: [
      { label: "Visit monuments and exhibitions", scores: { "florence-1504": 1, "paris-1889": 3, cretaceous: 0 } },
      { label: "Observe wildlife", scores: { "florence-1504": 0, "paris-1889": 0, cretaceous: 3 } },
      { label: "Explore museums and workshops", scores: { "florence-1504": 3, "paris-1889": 1, cretaceous: 0 } },
    ],
  },
];

const recommendationTexts: Record<string, string> = {
  "paris-1889":
    "Your love of elegance, culture, and urban excitement makes Paris 1889 your perfect match! You'll be enchanted by the Belle Époque's grandeur, the Eiffel Tower's inauguration, and the vibrant artistic life of Montmartre. This is where sophistication meets history.",
  "florence-1504":
    "Your passion for art, creativity, and Renaissance culture leads you straight to Florence 1504! Imagine meeting Leonardo da Vinci, watching Michelangelo complete David, and immersing yourself in the intellectual awakening that shaped civilization. This journey was made for you.",
  cretaceous:
    "Your adventurous spirit and love of nature call you to the Cretaceous Period! 65 million years ago, Earth was a lush paradise of extraordinary creatures. From secure observation bunkers, you'll witness T-Rex and Triceratops in their natural habitat — the ultimate adventure.",
};

export function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({
    "paris-1889": 0,
    "florence-1504": 0,
    cretaceous: 0,
  });
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleAnswer = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    const option = quizQuestions[currentQuestion].options[optionIndex];

    const newScores = { ...scores };
    for (const [key, value] of Object.entries(option.scores)) {
      newScores[key] = (newScores[key] || 0) + value;
    }
    setScores(newScores);

    setTimeout(() => {
      setSelectedOption(null);
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResult(true);
      }
    }, 400);
  };

  const getRecommendedDestination = () => {
    let maxScore = 0;
    let recommended = "paris-1889";
    for (const [key, value] of Object.entries(scores)) {
      if (value > maxScore) {
        maxScore = value;
        recommended = key;
      }
    }
    return recommended;
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScores({ "paris-1889": 0, "florence-1504": 0, cretaceous: 0 });
    setShowResult(false);
    setSelectedOption(null);
  };

  const recommendedId = getRecommendedDestination();
  const recommendedDest = destinations.find((d) => d.id === recommendedId);

  return (
    <section id="quiz" className="py-24 px-4 bg-zinc-950 scroll-mt-20">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full mb-6">
            <Sparkles className="size-4 text-amber-400" />
            <span className="text-amber-400 text-sm font-semibold">PERSONALIZED RECOMMENDATION</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your Perfect{" "}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              Era
            </span>
          </h2>
          <p className="text-xl text-zinc-400">
            Answer 4 quick questions and we'll recommend the ideal destination for you
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key={`question-${currentQuestion}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8"
            >
              {/* Progress */}
              <div className="flex gap-2 mb-8">
                {quizQuestions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                      i <= currentQuestion ? "bg-amber-500" : "bg-zinc-700"
                    }`}
                  />
                ))}
              </div>

              <p className="text-sm text-amber-400 font-semibold mb-2">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold mb-8">
                {quizQuestions[currentQuestion].question}
              </h3>

              <div className="space-y-4">
                {quizQuestions[currentQuestion].options.map((option, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(index)}
                    className={`w-full text-left px-6 py-4 rounded-xl border transition-all duration-300 ${
                      selectedOption === index
                        ? "bg-amber-500/20 border-amber-500 text-amber-400"
                        : "bg-zinc-800/50 border-zinc-700 hover:border-amber-500/50 hover:bg-zinc-800"
                    }`}
                  >
                    <span className="text-lg font-medium">{option.label}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden"
            >
              {/* Hero image */}
              {recommendedDest && (
                <div className="relative h-48 sm:h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/60 to-transparent z-10" />
                  <img
                    src={recommendedDest.image}
                    alt={recommendedDest.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute bottom-4 left-6 z-20">
                    <p className="text-amber-400 text-sm font-semibold">YOUR PERFECT MATCH</p>
                  </div>
                </div>
              )}

              <div className="p-6 sm:p-8">
                <h3 className="text-3xl sm:text-4xl font-bold mb-2">
                  {recommendedDest?.name}{" "}
                  <span className="text-amber-400">{recommendedDest?.year}</span>
                </h3>
                <p className="text-lg text-zinc-400 mb-6">{recommendedDest?.era}</p>

                <p className="text-zinc-300 leading-relaxed mb-8">
                  {recommendationTexts[recommendedId]}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  <div className="text-center p-3 bg-zinc-800/50 rounded-xl">
                    <div className="text-lg font-bold text-amber-400">{recommendedDest?.price}</div>
                    <div className="text-xs text-zinc-400">per person</div>
                  </div>
                  <div className="text-center p-3 bg-zinc-800/50 rounded-xl">
                    <div className="text-lg font-bold text-amber-400">{recommendedDest?.duration}</div>
                    <div className="text-xs text-zinc-400">duration</div>
                  </div>
                  <div className="text-center p-3 bg-zinc-800/50 rounded-xl">
                    <div className="text-lg font-bold text-amber-400">{recommendedDest?.difficulty}</div>
                    <div className="text-xs text-zinc-400">difficulty</div>
                  </div>
                  <div className="text-center p-3 bg-zinc-800/50 rounded-xl">
                    <div className="text-lg font-bold text-amber-400">{recommendedDest?.safetyRating}/10</div>
                    <div className="text-xs text-zinc-400">safety</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to={`/destination/${recommendedId}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transition-all hover:scale-105 hover:shadow-xl hover:shadow-amber-500/50"
                  >
                    Explore This Destination
                    <ArrowRight className="size-5" />
                  </Link>
                  <button
                    onClick={resetQuiz}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-zinc-800 border border-zinc-700 rounded-xl font-semibold hover:bg-zinc-700 transition-colors"
                  >
                    <RotateCcw className="size-5" />
                    Retake Quiz
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
