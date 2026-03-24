/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Plane, 
  Search, 
  CheckCircle2, 
  Factory, 
  Car, 
  Handshake, 
  Phone, 
  MessageSquare, 
  MapPin, 
  Globe,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { useState, useEffect, useRef, ReactNode } from 'react';

const SERVICES = [
  {
    title: "Air & Sea Shipping",
    description: "Reliable shipping services from China to Zimbabwe, South Africa, and Namibia. We handle everything from small parcels to full container loads.",
    icon: <Plane className="w-6 h-6" />,
    details: ["Express Air Freight", "Sea Cargo Containers", "Door-to-Door Delivery"],
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Global Sourcing",
    description: "Sourcing high-quality goods from China directly from manufacturers for worldwide delivery. We find the best suppliers so you don't have to.",
    icon: <Search className="w-6 h-6" />,
    details: ["Manufacturer Direct", "Best Price Guarantee", "Product Research"],
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Quality Inspection",
    description: "Rigorous quality checks to ensure your goods meet international standards before they leave the factory floor.",
    icon: <CheckCircle2 className="w-6 h-6" />,
    details: ["Pre-shipment Inspection", "Factory Audits", "Sample Testing"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Factory Visits",
    description: "We visit factories on your behalf to verify production capacity, quality control systems, and business legitimacy.",
    icon: <Factory className="w-6 h-6" />,
    details: ["On-site Verification", "Production Monitoring", "Video Reports"],
    image: "https://images.unsplash.com/photo-1565034946487-077786996e27?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Airport Pickup",
    description: "Convenient airport pickup and local guidance services for clients visiting Shanghai for business trips.",
    icon: <Car className="w-6 h-6" />,
    details: ["Pudong Airport Pickup", "Hotel Transfers", "Local Guidance"],
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Supplier Negotiations",
    description: "Expert negotiation services to get you the best possible terms, prices, and lead times from Chinese suppliers.",
    icon: <Handshake className="w-6 h-6" />,
    details: ["Price Negotiation", "Contract Review", "Relationship Management"],
    image: "https://images.unsplash.com/photo-1454165833767-0274b06167ff?auto=format&fit=crop&q=80&w=1000"
  }
];

const LOCATIONS = [
  {
    city: "Shanghai, China",
    address: "Room 301, No. 301 Fute South Road, Waigaoqiao Free Trade Zone, Pudong New Area, Shanghai",
    chinese: "上海市浦东新区外高桥保税区富特南路301号",
    phone: "+86 131 2774 8926",
    type: "Headquarters"
  },
  {
    city: "Harare, Zimbabwe",
    address: "Room 30, 2nd Floor, Debmar Mall, Robson Manyika and Angwa Street",
    phone: "+263 77 384 9358",
    type: "Zim Office"
  }
];

function ParallaxSection({ children, className = "", speed = 0.2 }: { children: ReactNode, className?: string, speed?: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, speed * 500]);
  const springY = useSpring(y, { stiffness: 100, damping: 30 });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y: springY }}>
        {children}
      </motion.div>
    </div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] font-sans text-white selection:bg-orange-500/30 selection:text-white">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-orange-600 z-[70] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="w-12 h-12 overflow-hidden rounded-xl bg-white/5 p-1"
            >
              <img 
                src="https://i.postimg.cc/hP2Y9ps0/Resumption-of-express-shipping-between-China-and-Zim.png" 
                alt="Mary Closet Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <span className="font-bold text-2xl tracking-tighter uppercase">Mary Closet</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            {['Services', 'About', 'Locations', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-xs font-bold uppercase tracking-[0.2em] text-white/60 hover:text-orange-500 transition-all"
              >
                {item}
              </a>
            ))}
            <a 
              href="https://wa.me/8613127748926" 
              className="group relative px-6 py-2 overflow-hidden rounded-full bg-white text-black text-xs font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">Get a Quote</span>
              <div className="absolute inset-0 bg-orange-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
          </div>

          <button className="md:hidden text-white p-2" onClick={() => setIsMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-2xl p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="flex items-center gap-4">
                <img 
                  src="https://i.postimg.cc/hP2Y9ps0/Resumption-of-express-shipping-between-China-and-Zim.png" 
                  alt="Mary Closet Logo" 
                  className="w-12 h-12 object-contain rounded-xl"
                  referrerPolicy="no-referrer"
                />
                <span className="font-black text-3xl tracking-tighter text-orange-600 uppercase">Mary Closet</span>
              </div>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-white/5 rounded-full"><X className="w-8 h-8" /></button>
            </div>
            <div className="flex flex-col gap-8 text-4xl font-black tracking-tighter">
              {['Services', 'About', 'Locations', 'Contact'].map((item, idx) => (
                <motion.a 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-orange-600 transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </div>
            <div className="mt-auto pt-10 border-t border-white/10">
              <p className="text-white/40 text-sm uppercase tracking-widest mb-6">Connect with us</p>
              <a href="https://wa.me/8613127748926" className="flex items-center justify-between w-full bg-orange-600 text-white p-6 rounded-2xl font-black text-xl">
                WhatsApp Agent <ArrowRight />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section with Parallax */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.div 
            style={{ 
              scale: useTransform(scrollYProgress, [0, 0.5], [1, 1.2]),
              opacity: useTransform(scrollYProgress, [0, 0.3], [1, 0.5])
            }}
            className="w-full h-full"
          >
            <img 
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000" 
              alt="Logistics background" 
              className="w-full h-full object-cover grayscale opacity-40"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-[#050505]/80 to-[#050505]" />
          
          {/* Decorative Gradients */}
          <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-orange-600/20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-blue-600/10 blur-[120px] rounded-full animate-pulse" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 text-orange-500 text-xs font-black uppercase tracking-[0.3em] mb-8"
            >
              <span className="w-8 h-[1px] bg-orange-500" /> China - Zim Express Shipping
            </motion.span>
            
            <h1 className="text-6xl md:text-[10vw] font-black leading-[0.85] tracking-tighter mb-10">
              <span className="block">MARY</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-700" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}>CLOSET</span>
              <span className="block">LOGISTICS.</span>
            </h1>

            <p className="text-lg md:text-xl text-white/50 mb-12 leading-relaxed max-w-xl font-medium">
              Bridging the gap between Chinese manufacturing and African markets with precision, speed, and absolute reliability.
            </p>

            <div className="flex flex-wrap gap-6">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#services" 
                className="bg-orange-600 text-white px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest flex items-center gap-3 shadow-2xl shadow-orange-600/40"
              >
                Our Services <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a 
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                href="#contact" 
                className="border border-white/10 px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest"
              >
                Contact Us
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Floating Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-black">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </section>

      {/* Services Section - Detailed Alternating Layouts */}
      <section id="services" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-32">
            <h2 className="text-orange-500 text-xs font-black uppercase tracking-[0.4em] mb-6">Expertise</h2>
            <h3 className="text-5xl md:text-8xl font-black tracking-tighter leading-none">
              CORE <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>SOLUTIONS</span>
            </h3>
          </div>

          <div className="space-y-48">
            {SERVICES.map((service, idx) => (
              <div 
                key={service.title}
                className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-32 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Image Side */}
                <div className="w-full lg:w-1/2 relative group">
                  <ParallaxSection speed={idx % 2 === 0 ? 0.05 : -0.05}>
                    <div className="aspect-[16/10] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </ParallaxSection>
                  {/* Decorative Number */}
                  <div className="absolute -top-10 -left-10 text-[120px] font-black text-white/5 select-none pointer-events-none">
                    0{idx + 1}
                  </div>
                </div>

                {/* Text Side */}
                <div className="w-full lg:w-1/2 space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-600/10 rounded-xl flex items-center justify-center text-orange-500">
                      {service.icon}
                    </div>
                    <h4 className="text-3xl md:text-5xl font-black tracking-tighter">{service.title}</h4>
                  </div>
                  
                  <p className="text-xl text-white/50 leading-relaxed font-medium">
                    {service.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-3 p-4 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-orange-500/30 transition-colors group">
                        <ChevronRight className="w-4 h-4 text-orange-500 group-hover:translate-x-1 transition-transform" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/60">{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button 
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-3 text-orange-500 font-black text-xs uppercase tracking-[0.3em] pt-4"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section with Parallax Image */}
      <section id="about" className="py-32 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative group">
              <ParallaxSection speed={-0.1}>
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10">
                  <img 
                    src="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=1000" 
                    alt="Shanghai Port Logistics" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </ParallaxSection>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="absolute -bottom-12 -right-12 bg-orange-600 p-12 rounded-[2rem] shadow-2xl hidden md:block"
              >
                <div className="text-6xl font-black tracking-tighter mb-2">DIRECT</div>
                <div className="text-[10px] font-black uppercase tracking-[0.5em] opacity-60">Sourcing Excellence</div>
              </motion.div>
            </div>
            
            <div className="space-y-12">
              <div>
                <h2 className="text-orange-500 text-xs font-black uppercase tracking-[0.4em] mb-6">Our Story</h2>
                <h3 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-8">
                  MARY <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>CLOSET</span>
                </h3>
                <p className="text-xl text-white/50 leading-relaxed font-medium">
                  Operating from the heart of Shanghai, we provide a seamless bridge for businesses in Africa to access the world's largest manufacturing hub.
                </p>
              </div>

              <div className="grid gap-8">
                {[
                  { title: "Local Presence", desc: "Strategically located in Shanghai's Waigaoqiao Free Trade Zone." },
                  { title: "Expert Sourcing", desc: "Manufacturer-direct relationships ensuring maximum value." },
                  { title: "Specialized Routes", desc: "Optimized logistics for Zimbabwe, South Africa, and Namibia." }
                ].map((item, idx) => (
                  <motion.div 
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-6 p-6 rounded-3xl hover:bg-white/[0.02] transition-colors border border-transparent hover:border-white/5"
                  >
                    <div className="w-12 h-12 bg-orange-600/10 rounded-xl flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h4 className="text-lg font-black tracking-tight mb-2">{item.title}</h4>
                      <p className="text-white/30 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations - Atmospheric Grid */}
      <section id="locations" className="py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-orange-600/5 blur-[150px] rounded-full" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-orange-500 text-xs font-black uppercase tracking-[0.4em] mb-6">Global Network</h2>
            <h3 className="text-5xl md:text-8xl font-black tracking-tighter">OUR <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>OFFICES</span></h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {LOCATIONS.map((loc, idx) => (
              <motion.div 
                key={loc.city}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="group p-1 bg-gradient-to-br from-white/10 to-transparent rounded-[3rem]"
              >
                <div className="bg-[#050505] p-12 rounded-[2.9rem] h-full flex flex-col">
                  <div className="flex justify-between items-start mb-12">
                    <div>
                      <span className="text-orange-500 text-[10px] font-black uppercase tracking-[0.3em] block mb-3">{loc.type}</span>
                      <h4 className="text-4xl font-black tracking-tighter">{loc.city}</h4>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-orange-600 transition-all duration-500">
                      <MapPin className="w-6 h-6" />
                    </div>
                  </div>
                  
                  <p className="text-white/40 text-lg leading-relaxed mb-6 font-medium">{loc.address}</p>
                  {loc.chinese && <p className="text-white/20 font-serif text-sm mb-12 tracking-wide">{loc.chinese}</p>}
                  
                  <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Phone className="w-5 h-5 text-orange-500" />
                      <span className="text-xl font-black tracking-tight">{loc.phone}</span>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Bold & Immersive */}
      <section id="contact" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative bg-orange-600 rounded-[4rem] p-12 md:p-24 overflow-hidden">
            {/* Background Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-black text-black/5 pointer-events-none select-none tracking-tighter">
              CONTACT
            </div>

            <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-8">
                  LET'S <span className="text-black/20">TALK</span> BUSINESS.
                </h2>
                <p className="text-white/80 text-xl mb-12 leading-relaxed font-medium">
                  Ready to optimize your supply chain? Our team is available 24/7 to handle your inquiries.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-6">
                  <motion.a 
                    whileHover={{ scale: 1.05, backgroundColor: '#000' }}
                    href="https://wa.me/8613127748926" 
                    className="bg-black text-white px-10 py-6 rounded-3xl font-black text-lg flex items-center justify-center gap-4 shadow-2xl"
                  >
                    <MessageSquare className="w-6 h-6" /> WhatsApp
                  </motion.a>
                  <motion.a 
                    whileHover={{ scale: 1.05 }}
                    href="tel:+263773849358" 
                    className="bg-white/20 backdrop-blur-md text-white border border-white/20 px-10 py-6 rounded-3xl font-black text-lg flex items-center justify-center gap-4"
                  >
                    <Phone className="w-6 h-6" /> Call Us
                  </motion.a>
                </div>
              </div>

              <div className="bg-black/20 backdrop-blur-2xl border border-white/10 p-10 rounded-[3rem]">
                <h3 className="text-2xl font-black tracking-tight mb-8">Quick Inquiry</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-2">Full Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/30 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-2">Email Address</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/30 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-2">Message</label>
                    <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/30 transition-colors resize-none"></textarea>
                  </div>
                  <button className="w-full bg-white text-orange-600 font-black py-6 rounded-2xl text-lg hover:bg-orange-50 transition-colors shadow-xl">
                    Send Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Minimal & Clean */}
      <footer className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/5 rounded-2xl p-2 flex items-center justify-center">
                <img 
                  src="https://i.postimg.cc/hP2Y9ps0/Resumption-of-express-shipping-between-China-and-Zim.png" 
                  alt="Mary Closet Logo" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-black text-3xl tracking-tighter uppercase">Mary Closet</span>
            </div>
            
            <div className="flex gap-12">
              {['Services', 'About', 'Locations', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-orange-500 transition-colors">{item}</a>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5">
            <div className="text-white/20 text-[10px] font-black uppercase tracking-[0.2em]">
              © 2026 Mary Closet. All rights reserved.
            </div>
            <div className="flex gap-8">
              {['Privacy', 'Terms', 'Cookies'].map((item) => (
                <a key={item} href="#" className="text-white/20 text-[10px] font-black uppercase tracking-[0.2em] hover:text-white transition-colors">{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
