import { Shield, Clock, Award, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Shield,
    title: "Maximum Safety",
    description: "Certified temporal guides and emergency extraction protocols ensure your complete safety throughout your journey."
  },
  {
    icon: Clock,
    title: "Precision Timing",
    description: "Advanced chronological technology guarantees arrival at the exact historical moment you desire."
  },
  {
    icon: Award,
    title: "Luxury Experience",
    description: "First-class accommodations and period-authentic amenities make your temporal journey unforgettable."
  },
  {
    icon: Sparkles,
    title: "Authentic Immersion",
    description: "Period-appropriate attire, language support, and cultural briefings for total historical immersion."
  }
];

export function FeaturesSection() {
  return (
    <section className="py-24 px-4 bg-zinc-900">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Why Choose{" "}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              TimeTravel Agency
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-400 max-w-2xl mx-auto"
          >
            We're not just a travel agency—we're your gateway to experiencing history firsthand
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-6 bg-zinc-800/50 border border-zinc-700 rounded-2xl hover:bg-zinc-800 hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10"
            >
              <div className="mb-4 inline-block p-3 bg-amber-500/10 rounded-xl group-hover:bg-amber-500/20 transition-colors">
                <feature.icon className="size-8 text-amber-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-amber-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
