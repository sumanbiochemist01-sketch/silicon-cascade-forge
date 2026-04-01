import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultSteps = [
  {
    id: 1,
    title: 'Choose Your Bake',
    description: 'Browse our signature cakes, custom creations, or seasonal specials. Tell us what you have in mind.',
    icon: 'Cake',
  },
  {
    id: 2,
    title: 'Call or Message Us',
    description: 'Reach out via phone or WhatsApp to discuss your order, flavour preferences, and design details.',
    icon: 'Phone',
  },
  {
    id: 3,
    title: 'Confirm & Pre-Order',
    description: 'We require orders at least 48 hours in advance. A small advance payment secures your booking.',
    icon: 'ClipboardCheck',
  },
  {
    id: 4,
    title: 'Pick Up or Delivery',
    description: 'Collect fresh from our kitchen in Coimbatore or arrange local delivery on your chosen date.',
    icon: 'PackageCheck',
  },
];

const defaultPhone = '9791828720';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: 'easeOut' },
  }),
};

const illustrationVariant = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: 'easeOut', delay: 0.2 },
  },
};

export default function HowToOrder({ steps = defaultSteps, phoneNumber = defaultPhone }) {
  const PhoneIcon = Icons?.Phone || Icons.HelpCircle;
  const ArrowRight = Icons?.ArrowRight || Icons.HelpCircle;

  return (
    <section
      id="howtoorder"
      className="relative z-30 w-full overflow-hidden py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#fdf6ee] via-[#fcecd9] to-[#f5dcc3]" />
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#EABF9F]/30 blur-3xl" />
        <div className="absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#D1495B]/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={undefined}
        />
      </div>

      <div className="mx-auto max-w-screen-xl px-6 md:px-12 lg:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          custom={0}
          className="mb-14 text-center md:text-left"
        >
          <span className="mb-3 inline-block rounded-full bg-[#EABF9F]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#602F1D] font-inter">
            How It Works
          </span>
          <h2 className="mt-2 font-playfair text-4xl font-bold leading-tight text-[#3a1a0e] md:text-5xl">
            Ordering Is <span className="italic text-[#D1495B]">Simple</span>
          </h2>
          <p className="mt-4 max-w-lg font-inter text-base text-[#7a4a35]/80 md:text-lg">
            Fresh, made-to-order bakes crafted with love. Every order is personal — here is how to get yours.
          </p>
        </motion.div>

        <div className="flex flex-col items-start gap-12 lg:flex-row lg:items-center lg:gap-16">
          <div className="w-full lg:w-1/2">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              custom={1}
              className="rounded-[20px] border border-white/60 bg-white/50 p-8 shadow-xl shadow-[#EABF9F]/30 backdrop-blur-md md:p-10"
            >
              <ol className="space-y-0">
                {steps.map((step, index) => {
                  const IconComponent = Icons?.[step.icon] || Icons.HelpCircle;
                  const isLast = index === steps.length - 1;
                  return (
                    <motion.li
                      key={step.id}
                      custom={index + 2}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      variants={fadeUp}
                      className="relative flex gap-5"
                    >
                      <div className="flex flex-col items-center">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#EABF9F] to-[#D1495B] shadow-md shadow-[#D1495B]/20">
                          <IconComponent className="h-5 w-5 text-white" strokeWidth={1.8} />
                        </div>
                        {!isLast && (
                          <div className="mt-1 h-full w-px bg-gradient-to-b from-[#EABF9F]/60 to-transparent" />
                        )}
                      </div>

                      <div className={`pb-8 pt-1 ${isLast ? 'pb-2' : ''}`}>
                        <div className="mb-0.5 flex items-center gap-2">
                          <span className="font-inter text-xs font-semibold uppercase tracking-widest text-[#D1495B]/70">
                            Step {step.id}
                          </span>
                        </div>
                        <h3 className="font-playfair text-xl font-bold text-[#3a1a0e]">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 font-inter text-sm leading-relaxed text-[#7a4a35]/75">
                          {step.description}
                        </p>
                      </div>
                    </motion.li>
                  );
                })}
              </ol>

              <div className="mt-2 border-t border-[#EABF9F]/40 pt-6">
                <motion.a
                  href={`tel:${phoneNumber}`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#602F1D] to-[#D1495B] px-8 py-4 font-inter text-sm font-semibold tracking-wide text-white shadow-lg shadow-[#D1495B]/25 transition-shadow duration-300 hover:shadow-xl hover:shadow-[#D1495B]/35"
                >
                  <PhoneIcon className="h-4 w-4" strokeWidth={2} />
                  Call to Order
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </motion.a>
                <p className="mt-3 font-inter text-xs text-[#7a4a35]/60">
                  +91 {phoneNumber} &nbsp;·&nbsp; Pre-orders require 48hrs notice
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={illustrationVariant}
            className="flex w-full flex-col items-center justify-center lg:w-1/2"
          >
            <div className="relative w-full max-w-sm md:max-w-md lg:max-w-full">
              <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-[#EABF9F]/30 to-[#D1495B]/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[20px] border border-white/70 bg-white/40 shadow-2xl shadow-[#EABF9F]/40 backdrop-blur-sm">
                <img
                  src="https://images.pexels.com/photos/3983696/pexels-photo-3983696.jpeg"
                  alt="Baker taking a custom cake order over the phone in a warm, artisan kitchen"
                  className="h-[420px] w-full object-cover md:h-[480px]"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/600x480/fcecd9/602F1D?text=The+Browns+%26+Cakie';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3a1a0e]/30 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="rounded-2xl border border-white/50 bg-white/70 px-5 py-4 backdrop-blur-md">
                    <p className="font-playfair text-base font-semibold text-[#3a1a0e]">
                      "Every cake tells a story."
                    </p>
                    <p className="mt-1 font-inter text-xs text-[#7a4a35]/80">
                      The Browns &amp; Cakie — Coimbatore's home-style artisan bakery
                    </p>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                className="absolute -top-5 -right-4 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-lg shadow-[#EABF9F]/40 backdrop-blur-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#EABF9F] to-[#D1495B]">
                    <Icons.Star className="h-4 w-4 text-white" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="font-inter text-xs font-bold text-[#3a1a0e]">Made Fresh</p>
                    <p className="font-inter text-[10px] text-[#7a4a35]/70">Every single order</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-4 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-lg shadow-[#EABF9F]/40 backdrop-blur-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#602F1D] to-[#EABF9F]">
                    <Icons.Clock className="h-4 w-4 text-white" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="font-inter text-xs font-bold text-[#3a1a0e]">48hr Pre-Order</p>
                    <p className="font-inter text-[10px] text-[#7a4a35]/70">Policy applies</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
