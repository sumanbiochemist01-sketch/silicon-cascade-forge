import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const categories = [
  {
    id: 'custom-cakes',
    icon: 'Cake',
    title: 'Custom Cakes',
    description: 'Bespoke cakes crafted for every milestone and celebration.',
    gradient: 'from-[#EABF9F] to-[#d9a07a]',
    items: ['Birthday Cakes', 'Wedding Tiers', 'Anniversary', 'Fondant Art', 'Photo Cakes'],
  },
  {
    id: 'artisan-bakes',
    icon: 'Coffee',
    title: 'Artisan Bakes',
    description: 'Small-batch baked goods made with love and premium ingredients.',
    gradient: 'from-[#c9845c] to-[#a0522d]',
    items: ['Brownies', 'Cookies', 'Muffins', 'Banana Bread', 'Loaf Cakes'],
  },
  {
    id: 'celebration-boxes',
    icon: 'Gift',
    title: 'Celebration Boxes',
    description: 'Curated gift boxes filled with our finest artisanal treats.',
    gradient: 'from-[#D1495B] to-[#a83245]',
    items: ['Festive Hampers', 'Gifting Boxes', 'Corporate Sets', 'Dessert Boxes'],
  },
  {
    id: 'seasonal-specials',
    icon: 'Sparkles',
    title: 'Seasonal Specials',
    description: 'Limited edition flavours inspired by festivals and seasons.',
    gradient: 'from-[#602F1D] to-[#3d1c0e]',
    items: ['Diwali Edition', 'Christmas Logs', 'Eid Specials', 'Pongal Treats'],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function ProductCategories({ categories: propCategories }) {
  const data = propCategories && propCategories.length > 0 ? propCategories : categories;

  return (
    <section
      id="menu"
      aria-label="Product Categories"
      className="relative w-full py-20 md:py-28 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#fdf6ee] via-[#f9ede0] to-[#f2dcc8] -z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-[#EABF9F]/20 blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#D1495B]/10 blur-2xl -z-10" />

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 md:mb-18"
        >
          <p className="font-inter text-[#602F1D] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Our Menu
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#2c1810] leading-tight max-w-xl">
            Crafted with Heart,
            <br />
            <span className="text-[#D1495B]">Baked with Love</span>
          </h2>
          <p className="font-inter text-[#7a4a35] text-base md:text-lg mt-4 max-w-lg leading-relaxed">
            Explore our signature collections — from custom celebration cakes to artisanal everyday bakes, all made fresh in Coimbatore.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {data.map((category) => {
            const IconComponent = Icons?.[category.icon] || Icons.HelpCircle;
            return (
              <motion.div
                key={category.id}
                variants={cardVariants}
                whileHover={{ scale: 1.025, transition: { duration: 0.25, ease: 'easeOut' } }}
                aria-label={`Category: ${category.title}`}
                role="region"
                className="group relative rounded-[20px] overflow-hidden shadow-lg focus-within:ring-2 focus-within:ring-[#D1495B] focus-within:ring-offset-2 cursor-default"
              >
                <div className="absolute inset-0 backdrop-blur-md bg-white/40 border border-white/60 rounded-[20px] z-0" />

                <div className="relative z-10 p-8 md:p-10 flex flex-col gap-6">
                  <div className="flex items-start gap-5">
                    <div
                      className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-md`}
                    >
                      <IconComponent className="w-7 h-7 text-white" strokeWidth={1.75} />
                    </div>

                    <div className="flex flex-col gap-1 pt-1">
                      <h3 className="font-playfair text-2xl md:text-3xl font-bold text-[#2c1810] leading-snug">
                        {category.title}
                      </h3>
                      <p className="font-inter text-[#7a4a35] text-sm md:text-base leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(category.items || []).map((item) => (
                      <span
                        key={item}
                        className="font-inter text-xs font-medium px-3 py-1.5 rounded-full bg-white/70 border border-[#EABF9F]/60 text-[#602F1D] shadow-sm tracking-wide"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${category.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default ProductCategories;
