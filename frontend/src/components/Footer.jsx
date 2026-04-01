import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const defaultLinks = [
  { label: 'Privacy', href: '/privacy', icon: 'Lock' },
  { label: 'Instagram', href: 'https://instagram.com/thebrownsandcakie', icon: 'Instagram' },
  { label: 'WhatsApp', href: 'https://wa.me/9791828720', icon: 'MessageCircle' },
];

const defaultCopyright = `© ${new Date().getFullYear()} The Browns & Cakie. All rights reserved.`;

function Footer({ links = defaultLinks, copyright = defaultCopyright }) {
  return (
    <footer className="relative w-full z-10 mt-auto">
      <div className="absolute inset-0 bg-gradient-to-t from-[#602F1D]/10 via-[#EABF9F]/20 to-transparent pointer-events-none" />

      <div className="relative w-full bg-white/30 backdrop-blur-md border-t border-[#EABF9F]/40 shadow-lg">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-6 flex flex-col items-center gap-4">

          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="font-playfair text-base md:text-lg font-semibold tracking-wide text-[#602F1D] select-none"
          >
            The Browns &amp; Cakie
          </motion.span>

          <motion.nav
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center items-center gap-3"
          >
            {links.map((link, index) => {
              const IconComponent = Icons?.[link.icon] || Icons.HelpCircle;
              const isExternal = link.href?.startsWith('http') || link.href?.startsWith('https');

              return (
                <motion.a
                  key={link.label || index}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: 0.15 + index * 0.07, ease: 'easeOut' }}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.97 }}
                  className="
                    inline-flex items-center gap-1.5
                    px-4 py-1.5
                    rounded-full
                    bg-white/50 backdrop-blur-sm
                    border border-[#EABF9F]/50
                    text-[#602F1D] text-xs font-medium font-inter
                    tracking-wide
                    shadow-sm
                    hover:bg-[#EABF9F]/40 hover:border-[#EABF9F]/80 hover:shadow-md
                    focus:outline-none focus:ring-2 focus:ring-[#EABF9F] focus:ring-offset-1
                    transition-colors duration-200
                    select-none
                  "
                >
                  <IconComponent size={13} strokeWidth={2} className="text-[#D1495B] shrink-0" />
                  <span>{link.label}</span>
                </motion.a>
              );
            })}
          </motion.nav>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
            className="text-[#602F1D]/60 text-xs font-inter tracking-wide text-center"
          >
            {copyright}
          </motion.p>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
