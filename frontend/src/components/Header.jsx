import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_LINKS = [
  { label: 'Home', route: '/#' },
  { label: 'Menu', route: '/#menu' },
  { label: 'Order', route: '/#howtoorder' },
  { label: 'Contact', route: '/#contact' },
];

export default function Header({ links = DEFAULT_LINKS, logo = null, onNavClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (link) => {
    setActiveLink(link.label);
    setMenuOpen(false);
    if (onNavClick) onNavClick(link);
  };

  const MenuIcon = Icons?.Menu || Icons.HelpCircle;
  const XIcon = Icons?.X || Icons.HelpCircle;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? 'bg-white/60 backdrop-blur-[20px] shadow-lg border-b border-[#EABF9F]/30'
          : 'bg-white/30 backdrop-blur-[20px] border-b border-white/20'
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-8 py-4 flex items-center justify-between">

        <motion.a
          href="/#"
          onClick={() => handleLinkClick({ label: 'Home', route: '/#' })}
          className="flex flex-col leading-none select-none group"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span
            className="font-playfair text-2xl font-semibold tracking-tight text-[#602F1D] group-hover:text-[#D1495B] transition-colors duration-300"
          >
            The Browns
          </span>
          <span
            className="font-playfair text-sm font-normal tracking-[0.18em] text-[#EABF9F] uppercase"
          >
            & Cakie
          </span>
        </motion.a>

        <nav className="hidden md:flex items-center gap-2">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.route}
              onClick={() => handleLinkClick(link)}
              className={`relative px-5 py-2 text-xs font-bold tracking-[0.15em] uppercase font-inter transition-all duration-300 rounded-full ${
                activeLink === link.label
                  ? 'bg-[#EABF9F]/30 text-[#602F1D]'
                  : 'text-[#602F1D]/70 hover:text-[#602F1D] hover:bg-[#EABF9F]/20'
              }`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: 'easeOut' }}
            >
              {activeLink === link.label && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-[#EABF9F]/25 border border-[#EABF9F]/50"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </motion.a>
          ))}

          <motion.a
            href="/#howtoorder"
            onClick={() => handleLinkClick({ label: 'Order', route: '/#howtoorder' })}
            className="ml-4 px-6 py-2.5 rounded-full bg-[#602F1D] text-white text-xs font-bold tracking-[0.15em] uppercase font-inter hover:bg-[#D1495B] transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-[#D1495B]/20"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease: 'easeOut' }}
          >
            Order Now
          </motion.a>
        </nav>

        <motion.button
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-[#EABF9F]/20 border border-[#EABF9F]/40 text-[#602F1D] hover:bg-[#EABF9F]/40 transition-all duration-200"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <XIcon size={18} strokeWidth={2.5} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <MenuIcon size={18} strokeWidth={2.5} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-white/70 backdrop-blur-[24px] border-t border-[#EABF9F]/30"
          >
            <div className="max-w-screen-xl mx-auto px-8 py-6 flex flex-col gap-2">
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.route}
                  onClick={() => handleLinkClick(link)}
                  className={`px-5 py-3 rounded-2xl text-xs font-bold tracking-[0.15em] uppercase font-inter transition-all duration-200 ${
                    activeLink === link.label
                      ? 'bg-[#EABF9F]/30 text-[#602F1D] border border-[#EABF9F]/50'
                      : 'text-[#602F1D]/70 hover:bg-[#EABF9F]/15 hover:text-[#602F1D]'
                  }`}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.07 }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="/#howtoorder"
                onClick={() => handleLinkClick({ label: 'Order', route: '/#howtoorder' })}
                className="mt-3 px-5 py-3.5 rounded-full bg-[#602F1D] text-white text-xs font-bold tracking-[0.15em] uppercase font-inter text-center hover:bg-[#D1495B] transition-all duration-300 shadow-md"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: links.length * 0.07 }}
              >
                Order Now
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}