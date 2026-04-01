import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultLocations = [
  {
    id: 1,
    area: 'RS Puram',
    address: '12, Avinashi Road, RS Puram, Coimbatore – 641002',
  },
  {
    id: 2,
    area: 'Saibaba Colony',
    address: '7, 4th Street, Saibaba Colony, Coimbatore – 641011',
  },
];

const defaultPhoneNumber = '+91 97918 28720';

const defaultSocialLinks = [
  {
    id: 'instagram',
    label: 'Instagram',
    icon: 'Instagram',
    href: 'https://instagram.com/thebrownsandcakie',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: 'MessageCircle',
    href: 'https://wa.me/9791828720',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: 'easeOut' },
  }),
};

const MapIllustration = () => (
  <div className="relative w-full h-full min-h-64 rounded-[20px] overflow-hidden bg-amber-50">
    <svg
      viewBox="0 0 480 320"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="480" height="320" fill="#FDF6EE" />
      <rect x="0" y="140" width="480" height="8" fill="#EDD9C0" rx="2" />
      <rect x="0" y="200" width="480" height="6" fill="#EDD9C0" rx="2" />
      <rect x="0" y="255" width="480" height="5" fill="#EDD9C0" rx="2" />
      <rect x="80" y="0" width="6" height="320" fill="#EDD9C0" rx="2" />
      <rect x="200" y="0" width="5" height="320" fill="#EDD9C0" rx="2" />
      <rect x="340" y="0" width="6" height="320" fill="#EDD9C0" rx="2" />
      <rect x="420" y="0" width="4" height="320" fill="#EDD9C0" rx="2" />
      <rect x="32" y="60" width="40" height="28" rx="4" fill="#EABF9F" opacity="0.7" />
      <rect x="90" y="48" width="55" height="36" rx="4" fill="#EABF9F" opacity="0.5" />
      <rect x="155" y="68" width="38" height="24" rx="4" fill="#EABF9F" opacity="0.6" />
      <rect x="210" y="50" width="50" height="40" rx="4" fill="#EABF9F" opacity="0.45" />
      <rect x="270" y="62" width="42" height="30" rx="4" fill="#EABF9F" opacity="0.55" />
      <rect x="355" y="44" width="60" height="48" rx="4" fill="#EABF9F" opacity="0.5" />
      <rect x="30" y="160" width="44" height="26" rx="4" fill="#EABF9F" opacity="0.6" />
      <rect x="100" y="158" width="52" height="30" rx="4" fill="#EABF9F" opacity="0.45" />
      <rect x="215" y="155" width="60" height="34" rx="4" fill="#EABF9F" opacity="0.55" />
      <rect x="350" y="160" width="48" height="28" rx="4" fill="#EABF9F" opacity="0.5" />
      <rect x="28" y="220" width="36" height="22" rx="4" fill="#EABF9F" opacity="0.5" />
      <rect x="92" y="215" width="48" height="28" rx="4" fill="#EABF9F" opacity="0.4" />
      <rect x="212" y="218" width="55" height="26" rx="4" fill="#EABF9F" opacity="0.5" />
      <rect x="348" y="216" width="44" height="30" rx="4" fill="#EABF9F" opacity="0.45" />
      <circle cx="160" cy="148" r="10" fill="#D1495B" />
      <polygon points="160,130 153,148 167,148" fill="#D1495B" />
      <circle cx="160" cy="130" r="6" fill="#fff" />
      <circle cx="320" cy="198" r="10" fill="#602F1D" />
      <polygon points="320,180 313,198 327,198" fill="#602F1D" />
      <circle cx="320" cy="180" r="6" fill="#fff" />
      <text x="170" y="136" fontFamily="Georgia, serif" fontSize="11" fill="#602F1D" fontWeight="600">RS Puram</text>
      <text x="330" y="186" fontFamily="Georgia, serif" fontSize="11" fill="#602F1D" fontWeight="600">Saibaba Colony</text>
      <text x="190" y="310" fontFamily="Georgia, serif" fontSize="10" fill="#EABF9F" opacity="0.8">Coimbatore</text>
    </svg>
    <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm rounded-[12px] px-3 py-2 flex items-center gap-2 shadow-sm">
      <div className="w-2 h-2 rounded-full bg-[#D1495B]" />
      <span className="text-xs font-inter text-[#602F1D] font-medium">RS Puram</span>
    </div>
    <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-[12px] px-3 py-2 flex items-center gap-2 shadow-sm">
      <div className="w-2 h-2 rounded-full bg-[#602F1D]" />
      <span className="text-xs font-inter text-[#602F1D] font-medium">Saibaba Colony</span>
    </div>
  </div>
);

export default function ContactLocation({
  locations = defaultLocations,
  phoneNumber = defaultPhoneNumber,
  socialLinks = defaultSocialLinks,
}) {
  return (
    <section
      id="contact"
      className="relative w-full py-20 md:py-28 overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{}}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50" />
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#EABF9F]/20 blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#D1495B]/10 blur-3xl translate-x-1/3 translate-y-1/3" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{}}
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="#602F1D" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUp}
          custom={0}
          className="mb-12 md:mb-16"
        >
          <p className="font-inter text-xs uppercase tracking-[0.18em] text-[#D1495B] font-semibold mb-3">
            Find Us
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-[#602F1D] leading-tight">
            Visit Our Bakery
          </h2>
          <div className="mt-4 w-12 h-[3px] rounded-full bg-[#EABF9F]" />
        </motion.div>

        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
            custom={1}
            className="w-full md:w-1/2 z-10"
          >
            <div className="bg-white/60 backdrop-blur-md border border-white/80 rounded-[20px] p-8 lg:p-10 shadow-lg">
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-8 h-8 rounded-[10px] bg-[#EABF9F]/30 flex items-center justify-center">
                    <Icons.MapPin className="w-4 h-4 text-[#602F1D]" strokeWidth={2} />
                  </div>
                  <h3 className="font-playfair text-lg font-semibold text-[#602F1D]">
                    Our Locations
                  </h3>
                </div>
                <div className="space-y-5">
                  {locations.map((loc, i) => (
                    <motion.div
                      key={loc.id}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={fadeUp}
                      custom={i + 2}
                      className="flex items-start gap-4 group"
                    >
                      <div className="mt-1 w-6 h-6 rounded-full bg-[#D1495B]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D1495B]/20 transition-colors duration-300">
                        <Icons.MapPin className="w-3 h-3 text-[#D1495B]" strokeWidth={2.5} />
                      </div>
                      <div>
                        <p className="font-inter text-sm font-bold text-[#602F1D] tracking-wide">
                          {loc.area}
                        </p>
                        <p className="font-inter text-sm text-[#602F1D]/70 leading-relaxed mt-0.5">
                          {loc.address}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#EABF9F]/40 pt-7 mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-[10px] bg-[#EABF9F]/30 flex items-center justify-center">
                    <Icons.Phone className="w-4 h-4 text-[#602F1D]" strokeWidth={2} />
                  </div>
                  <h3 className="font-playfair text-lg font-semibold text-[#602F1D]">
                    Call Us
                  </h3>
                </div>
                <a
                  href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-3 group"
                >
                  <span className="font-inter text-xl font-bold text-[#602F1D] group-hover:text-[#D1495B] transition-colors duration-300 tracking-wide">
                    {phoneNumber}
                  </span>
                  <Icons.ArrowUpRight
                    className="w-4 h-4 text-[#D1495B] opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 translate-x-1 group-hover:translate-y-0 group-hover:translate-x-0"
                    strokeWidth={2.5}
                  />
                </a>
                <p className="font-inter text-xs text-[#602F1D]/50 mt-1">
                  Mon – Sat, 9 AM to 8 PM
                </p>
              </div>

              <div className="border-t border-[#EABF9F]/40 pt-7">
                <p className="font-inter text-xs uppercase tracking-[0.14em] text-[#602F1D]/50 font-semibold mb-4">
                  Follow us
                </p>
                <div className="flex items-center gap-3">
                  {socialLinks.map((link) => {
                    const IconComponent = Icons?.[link.icon] || Icons.HelpCircle;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] bg-[#602F1D] text-amber-50 font-inter text-sm font-medium hover:bg-[#D1495B] transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
                      >
                        <IconComponent className="w-4 h-4" strokeWidth={2} />
                        <span>{link.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
            custom={2}
            className="w-full md:w-1/2 z-10"
          >
            <div className="bg-white/40 backdrop-blur-sm border border-white/70 rounded-[20px] p-3 shadow-lg h-full min-h-80">
              <MapIllustration />
            </div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={4}
              className="mt-5 bg-white/60 backdrop-blur-md border border-white/80 rounded-[20px] px-6 py-5 shadow-sm flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-[12px] bg-[#EABF9F]/40 flex items-center justify-center flex-shrink-0">
                <Icons.Clock className="w-5 h-5 text-[#602F1D]" strokeWidth={1.8} />
              </div>
              <div>
                <p className="font-inter text-sm font-bold text-[#602F1D]">
                  Opening Hours
                </p>
                <p className="font-inter text-xs text-[#602F1D]/65 mt-0.5">
                  Monday – Saturday: 9:00 AM – 8:00 PM
                </p>
                <p className="font-inter text-xs text-[#602F1D]/65">
                  Sunday: 10:00 AM – 6:00 PM
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
