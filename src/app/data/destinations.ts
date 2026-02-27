export interface Destination {
  id: string;
  name: string;
  year: string;
  era: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  price: string;
  duration: string;
  difficulty: string;
  climate: string;
  activities: string[];
  safetyRating: number;
  whatToBring: string[];
  historicalContext: string;
}

export const destinations: Destination[] = [
  {
    id: "paris-1889",
    name: "Paris",
    year: "1889",
    era: "Belle Époque",
    tagline: "Witness the Birth of an Icon",
    description: "Experience the grandeur of the 1889 World's Fair and witness the unveiling of the Eiffel Tower. Walk through the streets of Belle Époque Paris, where art, culture, and innovation converge in the City of Light.",
    highlights: [
      "Attend the 1889 Exposition Universelle",
      "See the Eiffel Tower on its inauguration day",
      "Meet famous artists at Moulin Rouge",
      "Experience authentic Belle Époque culture",
      "Explore the streets of historic Montmartre"
    ],
    image: "https://images.unsplash.com/photo-1632749696219-4c3ba70af799?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlaWZmZWwlMjB0b3dlciUyMDE4ODklMjB2aW50YWdlfGVufDF8fHx8MTc3MjIwMzMxMXww&ixlib=rb-4.1.0&q=80&w=1080",
    price: "€4,500",
    duration: "7 days",
    difficulty: "Easy",
    climate: "Mild Spring",
    activities: ["Cultural Tours", "Fine Dining", "Art Exhibitions", "Historical Events"],
    safetyRating: 9.5,
    whatToBring: [
      "Period-appropriate clothing (provided)",
      "Camera with time-approved film",
      "Translation device",
      "Personal medication",
      "Comfortable walking shoes"
    ],
    historicalContext: "The 1889 Exposition Universelle celebrated the centennial of the French Revolution and showcased France's industrial prowess. The Eiffel Tower, initially controversial, became the defining symbol of modern Paris."
  },
  {
    id: "cretaceous",
    name: "Cretaceous Period",
    year: "65 Million BCE",
    era: "Mesozoic Era",
    tagline: "Walk Among Giants",
    description: "Journey to the Late Cretaceous period and witness dinosaurs in their natural habitat. Experience Earth as it was 65 million years ago, with lush prehistoric jungles and the most magnificent creatures to ever walk our planet.",
    highlights: [
      "Observe T-Rex in the wild from secure viewing stations",
      "Witness Triceratops herds migrating",
      "Study prehistoric flora and fauna",
      "Experience the Late Cretaceous climate",
      "Secure underground observation bunkers"
    ],
    image: "https://images.unsplash.com/photo-1761549148556-a2cf3307f8b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5vc2F1ciUyMGp1bmdsZSUyMHByZWhpc3RvcmljfGVufDF8fHx8MTc3MjIwMzMxMXww&ixlib=rb-4.1.0&q=80&w=1080",
    price: "€12,000",
    duration: "5 days",
    difficulty: "Moderate",
    climate: "Tropical Humid",
    activities: ["Wildlife Observation", "Paleontology Tours", "Nature Photography", "Scientific Research"],
    safetyRating: 8.5,
    whatToBring: [
      "Heavy-duty protective suit (provided)",
      "Climate-controlled breathing apparatus",
      "Emergency beacon",
      "High-resolution camera equipment",
      "Scientific observation kit"
    ],
    historicalContext: "The Late Cretaceous was the final chapter of the Age of Dinosaurs, ending with a mass extinction event. This period saw some of the most iconic dinosaurs including T-Rex, Triceratops, and Velociraptors at their evolutionary peak."
  },
  {
    id: "florence-1504",
    name: "Florence",
    year: "1504",
    era: "High Renaissance",
    tagline: "Enter the Artistic Revolution",
    description: "Step into the heart of the Renaissance and experience Florence at its cultural zenith. Meet the masters of art and science, witness the creation of timeless masterpieces, and immerse yourself in the intellectual awakening that shaped modern civilization.",
    highlights: [
      "Attend Leonardo da Vinci's workshop",
      "Witness Michelangelo completing David",
      "Visit the Medici Palace during their reign",
      "Experience Renaissance art creation firsthand",
      "Attend lectures at the Academia"
    ],
    image: "https://images.unsplash.com/photo-1725987196215-e34d6f88ccd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yZW5jZSUyMHJlbmFpc3NhbmNlJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3MjIwMzMxMnww&ixlib=rb-4.1.0&q=80&w=1080",
    price: "€6,800",
    duration: "8 days",
    difficulty: "Easy",
    climate: "Mediterranean",
    activities: ["Art Tours", "Historical Meetings", "Cultural Immersion", "Architecture Tours"],
    safetyRating: 9.0,
    whatToBring: [
      "Renaissance attire (provided)",
      "Art supplies for workshops",
      "Language translation device",
      "Sketch pad and materials",
      "Period-appropriate currency"
    ],
    historicalContext: "Florence in 1504 was the epicenter of the High Renaissance. The city-state, under Medici patronage, attracted the greatest minds in art, science, and philosophy. This year saw Michelangelo complete his masterpiece 'David' and Leonardo da Vinci paint the Mona Lisa."
  }
];
