import { Link, useLocation, useNavigate } from "react-router";
import { Clock, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { href: "/#destinations", label: "Destinations" },
    { href: "/#quiz", label: "Quiz" },
    { href: "/#our-story", label: "Our Story" },
    { href: "/#faq", label: "FAQ" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      const sectionId = href.substring(2);

      // Close mobile menu first, then scroll after animation completes
      setMobileMenuOpen(false);

      if (location.pathname !== "/") {
        navigate("/");
        // Wait for route change + render before scrolling
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 400);
      } else {
        // Wait for menu close animation, then scroll
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 300);
      }
    }
  };

  const isActive = (href: string) => {
    if (href.startsWith("/#")) {
      return location.pathname === "/" && location.hash === href.substring(1);
    }
    return location.pathname === href;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/40 backdrop-blur-xl border-b border-zinc-800/50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => {
              if (location.pathname !== "/") {
                navigate("/");
                setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="relative">
              <Clock className="size-8 text-amber-400 group-hover:rotate-12 transition-transform duration-300" />
              <div className="absolute inset-0 bg-amber-400/20 blur-xl group-hover:bg-amber-400/30 transition-colors" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
              Chronos Luxe
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`relative px-4 py-2 transition-colors ${
                  isActive(link.href)
                    ? "text-amber-400"
                    : "text-zinc-300 hover:text-amber-400"
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
            <Link
              to="/booking"
              className="px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full hover:from-amber-600 hover:to-amber-700 transition-all hover:scale-105 hover:shadow-lg hover:shadow-amber-500/50"
            >
              Book Journey
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-300 hover:text-amber-400 transition-colors"
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="pt-4 pb-2 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={`px-4 py-3 rounded-lg transition-colors ${
                      isActive(link.href)
                        ? "bg-amber-500/10 text-amber-400"
                        : "text-zinc-300 hover:bg-zinc-800"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <Link
                  to="/booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 px-4 py-3 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg text-center hover:from-amber-600 hover:to-amber-700 transition-all"
                >
                  Book Journey
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}