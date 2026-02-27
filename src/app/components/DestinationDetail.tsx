import { useParams, Link } from "react-router";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Calendar,
  Clock,
  TrendingUp,
  Thermometer,
  CheckCircle2,
  Package,
  BookOpen,
  Star
} from "lucide-react";
import { destinations } from "../data/destinations";

export function DestinationDetail() {
  const { id } = useParams();
  const destination = destinations.find((d) => d.id === id);

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Destination Not Found</h1>
          <Link to="/" className="text-amber-400 hover:text-amber-300">
                Return Home
              </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-zinc-950">
      {/* Hero Section */}
      <div className="relative h-[40vh] sm:h-[50vh] md:h-[60vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent z-10" />
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        
        <div className="absolute inset-0 z-20 flex items-end">
          <div className="container mx-auto px-4 pb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                to="/#destinations"
                className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 mb-6 transition-colors"
              >
                <ArrowLeft className="size-5" />
                Back to Destinations
              </Link>
              
              <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold mb-4">
                {destination.name}
                <span className="block text-xl sm:text-3xl md:text-4xl text-amber-400 mt-2">
                  {destination.year}
                </span>
              </h1>
              
              <p className="text-lg sm:text-2xl text-zinc-300 mb-4">{destination.tagline}</p>
              
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-zinc-300">
                  <Calendar className="size-5 text-amber-400" />
                  <span>{destination.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-300">
                  <Clock className="size-5 text-amber-400" />
                  <span>{destination.difficulty}</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-300">
                  <Thermometer className="size-5 text-amber-400" />
                  <span>{destination.climate}</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-300">
                  <Star className="size-5 text-amber-400" />
                  <span>{destination.safetyRating}/10 Safety</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Description */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                <BookOpen className="size-8 text-amber-400" />
                About This Journey
              </h2>
              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                {destination.description}
              </p>
              <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
                <h3 className="font-semibold text-amber-400 mb-3">Historical Context</h3>
                <p className="text-zinc-300 leading-relaxed">{destination.historicalContext}</p>
              </div>
            </motion.section>

            {/* Highlights */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <CheckCircle2 className="size-8 text-amber-400" />
                Journey Highlights
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {destination.highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-zinc-900 border border-zinc-800 rounded-lg hover:border-amber-500/50 transition-colors"
                  >
                    <CheckCircle2 className="size-5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-zinc-300">{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Activities */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold mb-6">Activities & Experiences</h2>
              <div className="flex flex-wrap gap-3">
                {destination.activities.map((activity, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400"
                  >
                    {activity}
                  </span>
                ))}
              </div>
            </motion.section>

            {/* What to Bring */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Package className="size-8 text-amber-400" />
                What to Bring
              </h2>
              <div className="space-y-3">
                {destination.whatToBring.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-zinc-900 border border-zinc-800 rounded-lg"
                  >
                    <div className="size-2 bg-amber-400 rounded-full shrink-0" />
                    <span className="text-zinc-300">{item}</span>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="sticky top-24 p-8 bg-zinc-900 border border-zinc-800 rounded-2xl"
            >
              <div className="text-center mb-6">
                <div className="text-5xl font-bold text-amber-400 mb-2">
                  {destination.price}
                </div>
                <p className="text-zinc-400">per person</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between py-3 border-b border-zinc-800">
                  <span className="text-zinc-400">Duration</span>
                  <span className="font-semibold">{destination.duration}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-zinc-800">
                  <span className="text-zinc-400">Difficulty</span>
                  <span className="font-semibold">{destination.difficulty}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-zinc-800">
                  <span className="text-zinc-400">Climate</span>
                  <span className="font-semibold">{destination.climate}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-zinc-400">Safety Rating</span>
                  <span className="font-semibold flex items-center gap-1">
                    {destination.safetyRating}/10
                    <TrendingUp className="size-4 text-amber-400" />
                  </span>
                </div>
              </div>

              <Link
                to="/booking"
                state={{ destination: destination.id }}
                className="block w-full px-6 py-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl text-center font-semibold hover:from-amber-600 hover:to-amber-700 transition-all hover:scale-105 hover:shadow-xl hover:shadow-amber-500/50 mb-4"
              >
                Book This Journey
              </Link>

              <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                <p className="text-sm text-amber-400 text-center">
                  <strong>Limited Availability:</strong> Only 3 spots remaining for this month
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
