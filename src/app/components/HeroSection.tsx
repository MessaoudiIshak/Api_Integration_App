import { useState, useEffect, useMemo } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router";

export function HeroSection() {
  const [dimensions, setDimensions] = useState({ w: 1200, h: 800 });

  useEffect(() => {
    setDimensions({ w: window.innerWidth, h: window.innerHeight });
    const handleResize = () => setDimensions({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const particles = useMemo(
    () =>
      [...Array(20)].map(() => ({
        x1: Math.random(),
        y1: Math.random(),
        x2: Math.random(),
        y2: Math.random(),
        dur: Math.random() * 10 + 10,
      })),
    []
  );

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 via-zinc-950/80 to-zinc-950 z-10" />
        <img
          src="https://images.unsplash.com/photo-1737999634102-1e491d01526b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB0aW1lJTIwdHJhdmVsJTIwcG9ydGFsfGVufDF8fHx8MTc3MjIwMzMxMnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Time Travel Portal"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating Particles Effect */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute size-1 bg-amber-400/30 rounded-full"
            initial={{
              x: p.x1 * dimensions.w,
              y: p.y1 * dimensions.h,
            }}
            animate={{
              y: [null, p.y2 * dimensions.h],
              x: [null, p.x2 * dimensions.w],
            }}
            transition={{
              duration: p.dur,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block mb-6 px-6 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full"
          >
            <span className="text-amber-400 text-sm font-semibold tracking-wide">
              THE FUTURE OF TRAVEL IS IN THE PAST
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          >
            <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
              Rewrite Your History.
            </span>
            <br />
            <span className="text-zinc-100">
              Elegance Across Eras.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-zinc-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Experience history's most iconic moments with unparalleled luxury. 
            This isn't just travel—it's a curated journey through time itself.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              to="/booking"
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full font-semibold hover:from-amber-600 hover:to-amber-700 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/50 text-lg min-w-[200px] text-center"
            >
              Book Your Journey
            </Link>
            <a
              href="#destinations"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("destinations");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="px-8 py-4 bg-zinc-800/50 backdrop-blur border border-zinc-700 rounded-full font-semibold hover:bg-zinc-800 transition-all hover:scale-105 text-lg min-w-[200px] text-center"
            >
              Explore Eras
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-zinc-400"
          >
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown className="size-6" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}