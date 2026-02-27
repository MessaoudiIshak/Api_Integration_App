import { motion } from "motion/react";
import { ArrowRight, Calendar, Clock, TrendingUp } from "lucide-react";
import { Link } from "react-router";
import { destinations } from "../data/destinations";

export function DestinationsGallery() {
  return (
    <section id="destinations" className="py-24 px-4 bg-zinc-950 scroll-mt-20">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Choose Your{" "}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              Era
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-400 max-w-2xl mx-auto"
          >
            Three extraordinary epochs await your arrival
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/20"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent z-10" />
                <img
                  src={destination.image}
                  alt={destination.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-amber-500/90 backdrop-blur rounded-full text-sm font-semibold">
                  {destination.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 relative">
                <div className="mb-3">
                  <h3 className="text-2xl font-bold mb-1 group-hover:text-amber-400 transition-colors">
                    {destination.name}
                  </h3>
                  <p className="text-amber-400 font-semibold">{destination.year}</p>
                  <p className="text-sm text-zinc-400">{destination.era}</p>
                </div>

                <p className="text-zinc-300 mb-6 line-clamp-2">
                  {destination.tagline}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  <div className="flex items-center gap-1 text-xs text-zinc-400">
                    <Calendar className="size-3" />
                    <span>{destination.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-zinc-400">
                    <Clock className="size-3" />
                    <span>{destination.difficulty}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-zinc-400">
                    <TrendingUp className="size-3" />
                    <span>{destination.safetyRating}/10 Safety</span>
                  </div>
                </div>

                <Link
                  to={`/destination/${destination.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg font-semibold hover:from-amber-600 hover:to-amber-700 transition-all group-hover:shadow-lg group-hover:shadow-amber-500/50"
                >
                  Discover
                  <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}