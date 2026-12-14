import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getUrlForPage, handleSpaClick } from "../routes";

const navLinks = [
  { label: "Home", key: "home" },
  { label: "Case Studies", key: "works" },
  { label: "Softwares", key: "softwares" },
  { label: "Clients", key: "clients" },
  { label: "Careers", key: "careers" },
  { label: "Contact", key: "contact" },
];

export default function Navbar({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (key) => {
    setPage(key);
    setMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#eaeaea]"
    >
      <div className="rush-container">
        <div className="flex h-20 sm:h-[88px] items-center justify-between">

          {/* Brand Logo */}
          <a
            href={getUrlForPage("home")}
            onClick={(e) => handleSpaClick(e, "home", setPage, () => setMenuOpen(false))}
            className="flex items-center gap-3 text-left group cursor-pointer"
            aria-label="Go to home"
          >
            <img
              src="/logo.png"
              alt="Rise With Media Official Logo"
              fetchPriority="high"
              className="h-11 w-11 sm:h-13 sm:w-13 md:h-14 md:w-14 object-contain group-hover:scale-105 transition-transform shrink-0"
            />
            <div className="flex flex-col justify-center">
              <span className="block text-lg sm:text-2xl font-bold tracking-tight text-[#000000] font-['Outfit'] leading-none">
                Rise With <span className="text-[#12b7d4]">Media</span>
              </span>
              <span className="block text-[12px] sm:text-xs font-medium text-[#444444] font-['Manrope'] tracking-normal leading-none mt-1 select-none">
                Plan . Create . Grow
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = page === link.key;
              return (
                <a
                  key={link.key}
                  href={getUrlForPage(link.key)}
                  onClick={(e) => handleSpaClick(e, link.key, setPage, () => setMenuOpen(false))}
                  className={`text-sm transition-colors cursor-pointer relative py-2 ${isActive ? "text-[#12b7d4] font-black" : "text-[#555555] hover:text-[#12b7d4] font-bold"
                    }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#12b7d4]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={getUrlForPage("contact")}
              onClick={(e) => handleSpaClick(e, "contact", setPage, () => setMenuOpen(false))}
              className="btn-rush-black cursor-pointer text-xs sm:text-sm tracking-normal px-7 py-3 font-['Outfit'] font-semibold hover:bg-[#12b7d4] hover:text-white transition-all shadow-xs"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex h-11 w-11 sm:h-12 sm:w-12 flex-col items-center justify-center gap-1.5 rounded-xl border border-[#eaeaea] bg-white text-[#000000] cursor-pointer hover:border-[#12b7d4] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-5 bg-current transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""
                }`}
            />
            <span
              className={`block h-0.5 w-5 bg-current transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""
                }`}
            />
            <span
              className={`block h-0.5 w-5 bg-current transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="border-b border-[#eaeaea] bg-white px-6 py-6 md:hidden shadow-lg"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.key}
                  href={getUrlForPage(link.key)}
                  onClick={(e) => handleSpaClick(e, link.key, setPage, () => setMenuOpen(false))}
                  className={`text-left py-3 text-base font-semibold tracking-normal font-['Outfit'] border-b border-[#f5f5f5] transition-colors ${page === link.key ? "text-[#12b7d4] pl-3 border-l-2 border-l-[#12b7d4] bg-[#e6f9fc]/50" : "text-[#555555] hover:text-[#12b7d4]"
                    }`}
                >
                  {link.label}
                </a>
              ))}

              <div className="pt-4 flex flex-col gap-2.5">
                <a
                  href={getUrlForPage("contact")}
                  onClick={(e) => handleSpaClick(e, "contact", setPage, () => setMenuOpen(false))}
                  className="btn-rush-black w-full text-center py-3.5 text-xs sm:text-sm font-['Outfit'] font-semibold hover:bg-[#12b7d4]"
                >
                  Contact Us
                </a>
                <a
                  href="https://wa.me/919345254648"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-rush-cyan w-full text-center py-3.5 text-xs sm:text-sm font-['Outfit'] font-semibold"
                >
                  WhatsApp Quick Chat
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}