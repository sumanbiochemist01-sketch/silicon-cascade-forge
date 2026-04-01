import React, { Suspense } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';

const ProductCategories = React.lazy(() => import('../components/ProductCategories'));
const HowToOrder = React.lazy(() => import('../components/HowToOrder'));
const ContactLocation = React.lazy(() => import('../components/ContactLocation'));

const NAV_LINKS = [
  { label: 'Home', route: '/#' },
  { label: 'Menu', route: '/#menu' },
  { label: 'Order', route: '/#howtoorder' },
  { label: 'Contact', route: '/#contact' },
];

const FOOTER_LINKS = [
  { label: 'Privacy', href: '/privacy', icon: 'Lock' },
  { label: 'Instagram', href: 'https://instagram.com/thebrownsandcakie', icon: 'Instagram' },
  { label: 'WhatsApp', href: 'https://wa.me/9791828720', icon: 'MessageCircle' },
];

const LOCATIONS = [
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

const SOCIAL_LINKS = [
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

const ORDER_STEPS = [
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

const PRODUCT_CATEGORIES = [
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

const SectionFallback = () => (
  <div className="w-full py-24 flex items-center justify-center">
    <div className="flex items-center gap-3">
      <div className="w-5 h-5 rounded-full border-2 border-[#EABF9F] border-t-[#602F1D] animate-spin" />
      <span className="font-inter text-sm text-[#602F1D]/60 tracking-wide">Loading...</span>
    </div>
  </div>
);

function Home() {
  const handleOrderNowClick = () => {
    const el = document.getElementById('howtoorder');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewMenuClick = () => {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-[#FDECD8] via-[#FDF6EE] to-[#F5E0CC]">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#EABF9F]/20 blur-[120px] -translate-y-1/3 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#D1495B]/8 blur-[100px] translate-y-1/3 -translate-x-1/4" />
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[400px] rounded-full bg-[#EABF9F]/10 blur-[140px] -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          links={NAV_LINKS}
        />

        <main className="flex-1 flex flex-col pt-[72px]">
          <HeroSection
            headline="Baked With Love, Crafted With Care"
            tagline="Premium custom cakes & artisanal bakes, made fresh in Coimbatore — just for you."
            image="https://images.pexels.com/photos/18330310/pexels-photo-18330310.jpeg"
            primaryButton={{ label: 'Order Now', onClick: handleOrderNowClick }}
            secondaryButton={{ label: 'View Menu', onClick: handleViewMenuClick }}
          />

          <div className="w-full max-w-[1440px] mx-auto px-0">
            <Suspense fallback={<SectionFallback />}>
              <ProductCategories categories={PRODUCT_CATEGORIES} />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <HowToOrder
                steps={ORDER_STEPS}
                phoneNumber="9791828720"
              />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <ContactLocation
                locations={LOCATIONS}
                phoneNumber="+91 97918 28720"
                socialLinks={SOCIAL_LINKS}
              />
            </Suspense>
          </div>
        </main>

        <Footer
          links={FOOTER_LINKS}
          copyright={`© ${new Date().getFullYear()} The Browns & Cakie. All rights reserved.`}
        />
      </div>
    </div>
  );
}

export default Home;
