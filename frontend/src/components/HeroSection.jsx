import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

function HeroSection({
  headline = "Baked With Love, Crafted With Care",
  tagline = "Premium custom cakes & artisanal bakes, made fresh in Coimbatore — just for you.",
  image = "https://images.pexels.com/photos/18330310/pexels-photo-18330310.jpeg",
  primaryButton = { label: "Order Now", onClick: () => {} },
  secondaryButton = { label: "View Menu", onClick: () => {} },
}) {
  const ShoppingBag = Icons?.ShoppingBag || Icons.HelpCircle;
  const BookOpen = Icons?.BookOpen || Icons.HelpCircle;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.18, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.93, x: 32 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { duration: 0.88, ease: [0.22, 1, 0.36, 1], delay: 0.22 },
    },
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#FDF6EE]">

      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#FDECD8] via-[#FDF6EE] to-[#F5E6D3]" />
        <div className="absolute top-[-120px] right-[-80px] w-[520px] h-[520px] rounded-full bg-[#EABF9F]/30 blur-[96px]" />
        <div className="absolute bottom-[-80px] left-[-60px] w-[380px] h-[380px] rounded-full bg-[#D1495B]/10 blur-[72px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#EABF9F]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16 py-20 md:py-28">
        <motion.div
          className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left max-w-xl mx-auto lg:mx-0">

            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-[#EABF9F]/50 text-[#602F1D] text-xs font-semibold tracking-widest uppercase shadow-sm mb-6 font-jakarta">
                <Icons.Sparkles size={12} className="text-[#D1495B]" />
                The Browns & Cakie · Coimbatore
              </span>
            </motion.div>

            <motion.h1
              className="font-playfair text-5xl md:text-6xl lg:text-[4.25rem] font-bold leading-[1.12] text-[#2D1506] mb-5 tracking-tight"
              variants={itemVariants}
            >
              {headline}
            </motion.h1>

            <motion.p
              className="font-jakarta text-base md:text-lg text-[#6B3E2A]/80 leading-relaxed mb-10 max-w-md"
              variants={itemVariants}
            >
              {tagline}
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
              variants={itemVariants}
            >
              <button
                onClick={primaryButton.onClick}
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#D1495B] to-[#B8354A] text-white font-jakarta font-semibold text-sm tracking-wide shadow-lg shadow-[#D1495B]/30 hover:shadow-xl hover:shadow-[#D1495B]/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 w-full sm:w-auto"
              >
                <ShoppingBag size={16} className="group-hover:rotate-6 transition-transform duration-300" />
                {primaryButton.label}
              </button>

              <button
                onClick={secondaryButton.onClick}
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white/70 backdrop-blur-sm border border-[#EABF9F] text-[#602F1D] font-jakarta font-semibold text-sm tracking-wide shadow-md hover:bg-white/90 hover:shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 w-full sm:w-auto"
              >
                <BookOpen size={16} className="group-hover:rotate-3 transition-transform duration-300" />
                {secondaryButton.label}
              </button>
            </motion.div>

            <motion.div
              className="flex items-center gap-6 mt-10 pt-8 border-t border-[#EABF9F]/40 w-full"
              variants={itemVariants}
            >
              <div className="text-center">
                <p className="font-playfair text-2xl font-bold text-[#2D1506]">200+</p>
                <p className="font-jakarta text-xs text-[#6B3E2A]/70 mt-0.5">Happy Orders</p>
              </div>
              <div className="w-px h-10 bg-[#EABF9F]/50" />
              <div className="text-center">
                <p className="font-playfair text-2xl font-bold text-[#2D1506]">100%</p>
                <p className="font-jakarta text-xs text-[#6B3E2A]/70 mt-0.5">Homemade</p>
              </div>
              <div className="w-px h-10 bg-[#EABF9F]/50" />
              <div className="text-center">
                <p className="font-playfair text-2xl font-bold text-[#2D1506]">5★</p>
                <p className="font-jakarta text-xs text-[#6B3E2A]/70 mt-0.5">Rated</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="flex-shrink-0 relative"
            variants={imageVariants}
          >
            <div className="relative w-[300px] h-[300px] md:w-[420px] md:h-[420px] lg:w-[500px] lg:h-[500px]">

              <div className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-[#EABF9F]/40 to-[#D1495B]/10 backdrop-blur-sm shadow-2xl shadow-[#602F1D]/20 scale-[1.04] -rotate-2" />

              <div className="relative z-10 w-full h-full rounded-[20px] overflow-hidden shadow-xl shadow-[#602F1D]/15 border border-white/60">
                <img
                  src={image}
                  alt="Premium handmade cake from The Browns and Cakie bakery"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/500x500/EABF9F/602F1D?text=Browns+%26+Cakie';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D1506]/20 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-4 -left-5 z-20 bg-white/80 backdrop-blur-md rounded-[20px] px-5 py-3.5 shadow-lg shadow-[#602F1D]/10 border border-white/70">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#EABF9F] to-[#D1495B] flex items-center justify-center">
                    <Icons.Heart size={15} className="text-white fill-white" />
                  </div>
                  <div>
                    <p className="font-jakarta font-semibold text-[#2D1506] text-xs leading-tight">Made Fresh Daily</p>
                    <p className="font-jakarta text-[10px] text-[#6B3E2A]/70">No preservatives</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 z-20 bg-white/80 backdrop-blur-md rounded-[20px] px-4 py-3 shadow-lg shadow-[#602F1D]/10 border border-white/70">
                <div className="flex items-center gap-2">
                  <Icons.Star size={13} className="text-[#D1495B] fill-[#D1495B]" />
                  <span className="font-playfair font-bold text-[#2D1506] text-sm">Premium Quality</span>
                </div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
