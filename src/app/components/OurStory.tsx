import { motion } from "motion/react";
import { Sparkles, Award, Shield, Crown } from "lucide-react";

export function OurStory() {
  return (
    <section id="our-story" className="py-24 px-4 bg-zinc-950 scroll-mt-20">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content - Left on Desktop */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full mb-6">
              <Crown className="size-4 text-amber-400" />
              <span className="text-amber-400 text-sm font-semibold">SINCE 2025</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              This Isn't{" "}
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                Science Fiction.
              </span>
              <br />
              It's Luxury Redefined.
            </h2>

            <p className="text-lg text-zinc-300 mb-6 leading-relaxed">
              At <strong className="text-amber-400">Chronos Luxe</strong>, we don't offer mere vacations—we craft 
              extraordinary temporal experiences reserved for the discerning few. Our pioneering chronological 
              technology allows you to step into history's most magnificent moments with absolute safety and 
              unparalleled sophistication.
            </p>

            <p className="text-lg text-zinc-300 mb-8 leading-relaxed">
              This is not a science experiment. This is the pinnacle of luxury travel, where every detail is 
              meticulously curated, from period-authentic accommodations to expert historical guides who ensure 
              your journey transcends time itself.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <Sparkles className="size-8 text-amber-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-amber-400 mb-1">500+</div>
                <div className="text-sm text-zinc-400">Journeys Completed</div>
              </div>
              <div className="text-center p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <Award className="size-8 text-amber-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-amber-400 mb-1">15+</div>
                <div className="text-sm text-zinc-400">Temporal Destinations</div>
              </div>
              <div className="text-center p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <Shield className="size-8 text-amber-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-amber-400 mb-1">100%</div>
                <div className="text-sm text-zinc-400">Safety Record</div>
              </div>
            </div>
          </motion.div>

          {/* Image - Right on Desktop */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="relative rounded-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
              <img
                src="https://images.unsplash.com/photo-1614779622523-9b240f06df96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjbG9ja3dvcmslMjBtZWNoYW5pc20lMjBnb2xkfGVufDF8fHx8MTc3MjIwMzk3NHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Luxury Clockwork Mechanism"
                loading="lazy"
                className="w-full h-[350px] sm:h-[450px] lg:h-[600px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-6 right-6 z-20 px-4 py-2 bg-amber-500/90 backdrop-blur rounded-full">
                <span className="text-sm font-semibold">Est. 2025</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
