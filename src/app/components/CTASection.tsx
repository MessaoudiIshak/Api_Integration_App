import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { Link } from "react-router";

export function CTASection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-zinc-900 to-zinc-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 size-96 bg-amber-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 size-96 bg-amber-600/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full mb-6">
            <Sparkles className="size-4 text-amber-400" />
            <span className="text-amber-400 text-sm font-semibold">LIMITED TIME OFFER</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to Make{" "}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              History?
            </span>
          </h2>

          <p className="text-xl text-zinc-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Don't let time pass you by. Book your temporal journey today and experience the adventure of multiple lifetimes. Our expert guides are ready to take you anywhere in time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/booking"
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full font-semibold hover:from-amber-600 hover:to-amber-700 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/50 text-lg"
            >
              Book Your Journey Now
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-1">500+</div>
              <div className="text-sm text-zinc-400">Successful Journeys</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-1">98%</div>
              <div className="text-sm text-zinc-400">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-1">15+</div>
              <div className="text-sm text-zinc-400">Temporal Destinations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-1">24/7</div>
              <div className="text-sm text-zinc-400">Support Available</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
