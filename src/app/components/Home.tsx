import { HeroSection } from "./HeroSection";
import { OurStory } from "./OurStory";
import { DestinationsGallery } from "./DestinationsGallery";
import { FeaturesSection } from "./FeaturesSection";
import { FAQ } from "./FAQ";
import { CTASection } from "./CTASection";
import { Quiz } from "./Quiz";

export function Home() {
  return (
    <div className="pt-16">
      <HeroSection />
      <OurStory />
      <FeaturesSection />
      <DestinationsGallery />
      <Quiz />
      <FAQ />
      <CTASection />
    </div>
  );
}