import { useState, useRef } from "react";
import { motion } from "motion/react";
import { useLocation, Link } from "react-router";
import { Calendar, Users, Mail, Phone, User, CheckCircle2, Send, XCircle } from "lucide-react";
import { destinations } from "../data/destinations";

interface AvailabilityResult {
  available: boolean;
  spotsLeft: number;
  availableFrom: string;
  availableTo: string;
  pricePerPerson: string;
}

const mockAvailabilityData: Record<string, AvailabilityResult> = {
  "paris-1889": { available: true, spotsLeft: 4, availableFrom: "2026-04-15", availableTo: "2026-04-22", pricePerPerson: "€4,500" },
  "florence-1504": { available: true, spotsLeft: 2, availableFrom: "2026-05-01", availableTo: "2026-05-10", pricePerPerson: "€6,800" },
  "egypt-2500bc": { available: false, spotsLeft: 0, availableFrom: "2026-07-20", availableTo: "2026-08-03", pricePerPerson: "€8,500" },
  "tokyo-1603": { available: true, spotsLeft: 6, availableFrom: "2026-03-28", availableTo: "2026-04-05", pricePerPerson: "€7,200" },
  "rome-44bc": { available: true, spotsLeft: 1, availableFrom: "2026-06-10", availableTo: "2026-06-20", pricePerPerson: "€9,000" },
  "cretaceous": { available: false, spotsLeft: 0, availableFrom: "2026-09-01", availableTo: "2026-09-14", pricePerPerson: "€12,000" },
};

export function Booking() {
  const location = useLocation();
  const preselectedDestination = location.state?.destination || "";
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    destination: preselectedDestination,
    departureDate: "",
    returnDate: "",
    travelers: "1",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: ""
  });

  const [submitted, setSubmitted] = useState(false);

  // Availability checker state
  const [availabilityQuery, setAvailabilityQuery] = useState({
    destination: "",
    startDate: "",
    endDate: ""
  });
  const [availabilityResult, setAvailabilityResult] = useState<AvailabilityResult | null>(null);
  const [checking, setChecking] = useState(false);

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    setChecking(true);
    setAvailabilityResult(null);

    setTimeout(() => {
      const result = mockAvailabilityData[availabilityQuery.destination] || {
        available: true,
        spotsLeft: 3,
        availableFrom: availabilityQuery.startDate,
        availableTo: availabilityQuery.endDate,
        pricePerPerson: "€5,500",
      };
      setAvailabilityResult(result);
      setChecking(false);
    }, 1200);
  };

  const handleBookFromAvailability = () => {
    setFormData((prev) => ({
      ...prev,
      destination: availabilityQuery.destination,
      departureDate: availabilityQuery.startDate,
      returnDate: availabilityQuery.endDate,
    }));
    // Scroll to the booking form
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-16 min-h-screen bg-zinc-950 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full text-center"
        >
          <div className="inline-flex items-center justify-center size-24 bg-amber-500/10 border-4 border-amber-500 rounded-full mb-6">
            <CheckCircle2 className="size-12 text-amber-400" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Booking Request{" "}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              Received!
            </span>
          </h1>
          
          <p className="text-xl text-zinc-300 mb-8 leading-relaxed">
            Thank you for choosing TimeTravel Agency! Our temporal coordinators will review your request and contact you within 24 hours to finalize your journey details.
          </p>
          
          <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl mb-8">
            <h3 className="font-semibold mb-4 text-amber-400">Booking Summary</h3>
            <div className="space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-zinc-400">Destination:</span>
                <span className="font-semibold">
                  {destinations.find(d => d.id === formData.destination)?.name || "Not selected"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Travelers:</span>
                <span className="font-semibold">{formData.travelers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Contact:</span>
                <span className="font-semibold">{formData.email}</span>
              </div>
            </div>
          </div>
          
          <Link
            to="/"
            className="inline-block px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full font-semibold hover:from-amber-600 hover:to-amber-700 transition-all hover:scale-105"
          >
            Return to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-zinc-950 py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Book Your{" "}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              Temporal Journey
            </span>
          </h1>
          <p className="text-xl text-zinc-400">
            Fill out the form below to book your temporal adventure
          </p>
        </motion.div>

        {/* Check Availability Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-2xl font-bold mb-6">
            Check{" "}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              Availability
            </span>
          </h2>

          <form onSubmit={handleCheckAvailability} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2 text-amber-400">Destination</label>
              <select
                value={availabilityQuery.destination}
                onChange={(e) => setAvailabilityQuery({ ...availabilityQuery, destination: e.target.value })}
                required
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100"
              >
                <option value="">Select Destination...</option>
                {destinations.map((dest) => (
                  <option key={dest.id} value={dest.id}>
                    {dest.name} - {dest.year}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-amber-400">Start Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-zinc-400" />
                  <input
                    type="date"
                    value={availabilityQuery.startDate}
                    onChange={(e) => setAvailabilityQuery({ ...availabilityQuery, startDate: e.target.value })}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full pl-12 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-amber-400">End Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-zinc-400" />
                  <input
                    type="date"
                    value={availabilityQuery.endDate}
                    onChange={(e) => setAvailabilityQuery({ ...availabilityQuery, endDate: e.target.value })}
                    required
                    min={availabilityQuery.startDate || new Date().toISOString().split('T')[0]}
                    className="w-full pl-12 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={checking}
              className="w-full px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg font-semibold hover:from-amber-600 hover:to-amber-700 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Send className="size-5" />
              {checking ? "Checking..." : "Check Availability"}
            </button>
          </form>

          {availabilityResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-6 p-4 rounded-xl border ${
                availabilityResult.available
                  ? "bg-emerald-500/10 border-emerald-500/30"
                  : "bg-red-500/10 border-red-500/30"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                {availabilityResult.available ? (
                  <CheckCircle2 className="size-6 text-emerald-400" />
                ) : (
                  <XCircle className="size-6 text-red-400" />
                )}
                <span className={`font-semibold text-lg ${
                  availabilityResult.available ? "text-emerald-400" : "text-red-400"
                }`}>
                  {availabilityResult.available ? "Available!" : "Fully Booked"}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <div>
                  <span className="text-zinc-400">Spots Left:</span>{" "}
                  <span className="font-semibold text-zinc-100">{availabilityResult.spotsLeft}</span>
                </div>
                <div>
                  <span className="text-zinc-400">Price / person:</span>{" "}
                  <span className="font-semibold text-zinc-100">{availabilityResult.pricePerPerson}</span>
                </div>
                <div>
                  <span className="text-zinc-400">{availabilityResult.available ? "From:" : "Next From:"}</span>{" "}
                  <span className="font-semibold text-zinc-100">{availabilityResult.availableFrom}</span>
                </div>
                <div>
                  <span className="text-zinc-400">{availabilityResult.available ? "To:" : "Next To:"}</span>{" "}
                  <span className="font-semibold text-zinc-100">{availabilityResult.availableTo}</span>
                </div>
              </div>
              {availabilityResult.available && (
                <button
                  onClick={handleBookFromAvailability}
                  className="mt-4 px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg font-semibold hover:from-amber-600 hover:to-amber-700 transition-all text-sm"
                >
                  Book Now
                </button>
              )}
            </motion.div>
          )}
        </motion.div>

        <motion.form
          ref={formRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onSubmit={handleSubmit}
          className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 space-y-8"
        >
          {/* Destination Selection */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-amber-400">
              Select Destination *
            </label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-zinc-400" />
              <select
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100"
              >
                <option value="">Choose your destination...</option>
                {destinations.map((dest) => (
                  <option key={dest.id} value={dest.id}>
                    {dest.name} - {dest.year} ({dest.price})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-amber-400">
                Preferred Departure Date *
              </label>
              <input
                type="date"
                name="departureDate"
                value={formData.departureDate}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-amber-400">
                Expected Return Date *
              </label>
              <input
                type="date"
                name="returnDate"
                value={formData.returnDate}
                onChange={handleChange}
                required
                min={formData.departureDate || new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100"
              />
            </div>
          </div>

          {/* Number of Travelers */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-amber-400">
              Number of Travelers *
            </label>
            <div className="relative">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-zinc-400" />
              <select
                name="travelers"
                value={formData.travelers}
                onChange={handleChange}
                required
                className="w-full pl-12 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100"
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Traveler" : "Travelers"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Personal Information */}
          <div className="pt-6 border-t border-zinc-800">
            <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-amber-400">
                  First Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-zinc-400" />
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100"
                    placeholder="John"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-amber-400">
                  Last Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-zinc-400" />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100"
                    placeholder="Doe"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-amber-400">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-zinc-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-amber-400">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-zinc-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-amber-400">
              Special Requests or Questions
            </label>
            <textarea
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-amber-500 text-zinc-100 resize-none"
              placeholder="Any dietary restrictions, accessibility needs, or special requests..."
            />
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              className="w-full px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-amber-500/50"
            >
              Submit Booking Request
            </button>
            <p className="text-sm text-zinc-400 text-center mt-4">
              By submitting this form, you agree to our Terms & Conditions and Privacy Policy
            </p>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
