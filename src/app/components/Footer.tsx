import { Clock, Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      const sectionId = href.substring(2);
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 100);
      } else {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  return (
    <footer className="bg-zinc-900 border-t border-zinc-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Clock className="size-6 text-amber-400" />
              <span className="font-bold bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
                Chronos Luxe
              </span>
            </div>
            <p className="text-sm text-zinc-400">
              Your gateway to the past and future. Experience history like never before with our premium temporal journeys.
            </p>
            <div className="flex gap-4">
              <button type="button" className="text-zinc-400 hover:text-amber-400 transition-colors cursor-default" aria-label="Facebook">
                <Facebook className="size-5" />
              </button>
              <button type="button" className="text-zinc-400 hover:text-amber-400 transition-colors cursor-default" aria-label="Instagram">
                <Instagram className="size-5" />
              </button>
              <button type="button" className="text-zinc-400 hover:text-amber-400 transition-colors cursor-default" aria-label="Twitter">
                <Twitter className="size-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-amber-400">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-zinc-400 hover:text-amber-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <a href="/#destinations" onClick={(e) => scrollToSection(e, "/#destinations")} className="text-zinc-400 hover:text-amber-400 transition-colors">
                  Destinations
                </a>
              </li>
              <li>
                <a href="/#our-story" onClick={(e) => scrollToSection(e, "/#our-story")} className="text-zinc-400 hover:text-amber-400 transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="/#faq" onClick={(e) => scrollToSection(e, "/#faq")} className="text-zinc-400 hover:text-amber-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <Link to="/booking" className="text-zinc-400 hover:text-amber-400 transition-colors">
                  Book Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4 text-amber-400">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button type="button" className="text-zinc-400 hover:text-amber-400 transition-colors cursor-default">
                  Safety Guidelines
                </button>
              </li>
              <li>
                <button type="button" className="text-zinc-400 hover:text-amber-400 transition-colors cursor-default">
                  Travel Insurance
                </button>
              </li>
              <li>
                <button type="button" className="text-zinc-400 hover:text-amber-400 transition-colors cursor-default">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button type="button" className="text-zinc-400 hover:text-amber-400 transition-colors cursor-default">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" className="text-zinc-400 hover:text-amber-400 transition-colors cursor-default">
                  Cancellation Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-amber-400">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-zinc-400">
                <MapPin className="size-4 mt-0.5 shrink-0" />
                <span>123 Temporal Boulevard, Time Square, TS 12345</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400">
                <Phone className="size-4 shrink-0" />
                <span>+1 (555) TIME-123</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400">
                <Mail className="size-4 shrink-0" />
                <span>hello@chronosluxe.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800 text-center text-sm text-zinc-400">
          <p>© 2026 Chronos Luxe · TimeTravel Agency. All rights reserved. Licensed by the Temporal Regulation Authority.</p>
        </div>
      </div>
    </footer>
  );
}