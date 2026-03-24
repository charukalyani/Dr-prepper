import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Menu, X, Instagram, Twitter, Facebook, Youtube, ArrowRight, MapPin, Star, Zap, Droplets, Clock } from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "glass py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="#" className="text-3xl font-display text-white tracking-tighter">
            DR <span className="text-accent">PEPPER</span>
          </a>
          <div className="hidden md:flex items-center gap-6 text-sm font-semibold uppercase tracking-widest">
            <a href="#flavors" className="hover:text-accent transition-colors">Flavors</a>
            <a href="#story" className="hover:text-accent transition-colors">Our Story</a>
            <a href="#community" className="hover:text-accent transition-colors">Community</a>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-2 bg-maroon hover:bg-accent text-white px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95">
            <ShoppingCart size={18} />
            BUY NOW
          </button>
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#flavors" className="text-xl font-display" onClick={() => setMobileMenuOpen(false)}>Flavors</a>
            <a href="#story" className="text-xl font-display" onClick={() => setMobileMenuOpen(false)}>Our Story</a>
            <a href="#community" className="text-xl font-display" onClick={() => setMobileMenuOpen(false)}>Community</a>
            <button className="bg-maroon w-full py-3 rounded-full font-bold">BUY NOW</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-maroon/20 rounded-full blur-[120px]" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      </div>

      {/* Floating Bubbles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "110vh", x: `${Math.random() * 100}vw`, opacity: 0 }}
          animate={{ 
            y: "-10vh", 
            opacity: [0, 0.5, 0],
            scale: [0.5, 1, 0.5]
          }}
          transition={{ 
            duration: 5 + Math.random() * 10, 
            repeat: Infinity, 
            delay: Math.random() * 5,
            ease: "linear"
          }}
          className="absolute w-2 h-2 bg-white/20 rounded-full z-10"
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-7xl md:text-9xl leading-[0.85] mb-6">
            ONE OF A <br />
            <span className="text-accent italic">KIND</span> <br />
            TASTE.
          </h1>
          <p className="text-xl text-cream/70 max-w-md mb-8 font-light leading-relaxed">
            23 unique flavors blended into one rebellious masterpiece. Not for everyone. Just for you.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-accent text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(255,62,77,0.4)] transition-all transform hover:-translate-y-1">
              EXPLORE FLAVORS
            </button>
            <button className="border border-white/20 hover:bg-white/10 px-8 py-4 rounded-full font-bold text-lg transition-all">
              OUR STORY
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, type: "spring" }}
          className="relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2070&auto=format&fit=crop" 
            alt="Dr Pepper Can" 
            className="w-full max-w-md mx-auto drop-shadow-[0_35px_35px_rgba(113,31,37,0.4)] rounded-2xl"
            referrerPolicy="no-referrer"
          />
          {/* Liquid Splash Effect Placeholder */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-maroon/40 rounded-full blur-3xl animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
};

const ProductShowcase = () => {
  const products = [
    { name: "Original", color: "bg-maroon", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=500&auto=format&fit=crop" },
    { name: "Cherry", color: "bg-red-900", image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=500&auto=format&fit=crop" },
    { name: "Zero Sugar", color: "bg-zinc-900", image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=500&auto=format&fit=crop" },
    { name: "Cream Soda", color: "bg-orange-900", image: "https://images.unsplash.com/photo-1543253687-c931c8e01820?q=80&w=500&auto=format&fit=crop" },
  ];

  return (
    <section id="flavors" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-5xl md:text-7xl mb-4">THE LINEUP</h2>
            <p className="text-cream/50 max-w-md">Pick your player. Each one crafted with the same rebellious spirit.</p>
          </div>
          <button className="flex items-center gap-2 text-accent font-bold group">
            VIEW ALL FLAVORS <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative glass rounded-3xl p-6 overflow-hidden"
            >
              <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500", product.color)} />
              <div className="relative z-10">
                <div className="aspect-[3/4] mb-6 overflow-hidden rounded-2xl">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-2xl mb-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-cream/40 text-sm">12 FL OZ</span>
                  <button className="bg-white text-black p-2 rounded-full hover:bg-accent hover:text-white transition-colors">
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BrandStory = () => {
  return (
    <section id="story" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-maroon/5 z-0" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop" 
                alt="Vintage Dr Pepper" 
                className="rounded-3xl grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-6 -left-6 glass p-6 rounded-2xl hidden lg:block">
                <p className="text-4xl font-display text-accent">EST. 1885</p>
                <p className="text-xs tracking-widest uppercase opacity-50">Waco, Texas</p>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-5xl md:text-7xl mb-8 leading-tight">
              OLDER THAN <br />
              <span className="text-accent">COCA-COLA.</span>
            </h2>
            <p className="text-xl text-cream/70 mb-8 leading-relaxed">
              Born in a drug store in Waco, Texas, Dr Pepper is the oldest major soft drink in America. We've been doing things differently for over 135 years.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl text-accent mb-2">23</h4>
                <p className="text-sm text-cream/50 uppercase tracking-widest">Secret Flavors</p>
              </div>
              <div>
                <h4 className="text-3xl text-accent mb-2">135+</h4>
                <p className="text-sm text-cream/50 uppercase tracking-widest">Years of Rebellion</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FlavorQuiz = () => {
  const [step, setStep] = useState(0);
  const questions = [
    { q: "How do you like your vibes?", options: ["Classic & Chill", "Bold & Spicy", "Sweet & Smooth"] },
    { q: "What's your energy level?", options: ["Low Key", "Main Character", "Chaos Mode"] },
  ];

  return (
    <section className="py-24 bg-maroon/10">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-5xl mb-4">FIND YOUR FLAVOR</h2>
        <p className="text-cream/50 mb-12 uppercase tracking-widest text-sm">AI-Powered Taste Matcher</p>
        
        <div className="glass p-12 rounded-[40px] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-white/10">
            <motion.div 
              className="h-full bg-accent" 
              initial={{ width: "0%" }}
              animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
            />
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h3 className="text-3xl mb-8">{questions[step].q}</h3>
              <div className="flex flex-col gap-4">
                {questions[step].options.map((opt, i) => (
                  <button 
                    key={i}
                    onClick={() => step < questions.length - 1 ? setStep(step + 1) : setStep(0)}
                    className="w-full py-4 rounded-2xl bg-white/5 hover:bg-accent transition-all text-lg font-semibold border border-white/10"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const posts = [
    "https://images.unsplash.com/photo-1594498257673-9f36b7572d03?q=80&w=500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?q=80&w=500&auto=format&fit=crop",
  ];

  return (
    <section id="community" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-6xl mb-4">#DRPEPPERVIBES</h2>
          <p className="text-cream/50 uppercase tracking-[0.3em]">Join the 23 club</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {posts.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 0.98 }}
              className="aspect-square rounded-2xl overflow-hidden relative group"
            >
              <img src={img} alt="UGC" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-accent/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram size={32} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => {
  return (
    <section className="py-24 bg-zinc-900">
      <div className="max-w-4xl mx-auto px-6 glass p-12 rounded-[50px] text-center">
        <h2 className="text-5xl mb-6">JOIN THE PEPPER SQUAD</h2>
        <p className="text-cream/60 mb-8 text-lg">Get exclusive drops, secret recipes, and 10% off your first order.</p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-accent transition-colors"
          />
          <button className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-accent hover:text-white transition-all">
            SIGN UP
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="text-4xl font-display text-white mb-6 block">DR <span className="text-accent">PEPPER</span></a>
            <p className="text-cream/40 text-sm leading-relaxed mb-6">
              The oldest major soft drink in America. Still one of a kind.
            </p>
            <div className="flex gap-4">
              <Instagram className="text-cream/40 hover:text-accent cursor-pointer" size={20} />
              <Twitter className="text-cream/40 hover:text-accent cursor-pointer" size={20} />
              <Facebook className="text-cream/40 hover:text-accent cursor-pointer" size={20} />
              <Youtube className="text-cream/40 hover:text-accent cursor-pointer" size={20} />
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs">Products</h4>
            <ul className="space-y-4 text-cream/40 text-sm">
              <li className="hover:text-white cursor-pointer">Original</li>
              <li className="hover:text-white cursor-pointer">Cherry</li>
              <li className="hover:text-white cursor-pointer">Zero Sugar</li>
              <li className="hover:text-white cursor-pointer">Cream Soda</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-4 text-cream/40 text-sm">
              <li className="hover:text-white cursor-pointer">Our Story</li>
              <li className="hover:text-white cursor-pointer">Careers</li>
              <li className="hover:text-white cursor-pointer">Sustainability</li>
              <li className="hover:text-white cursor-pointer">Press</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs">Support</h4>
            <ul className="space-y-4 text-cream/40 text-sm">
              <li className="hover:text-white cursor-pointer">Store Locator</li>
              <li className="hover:text-white cursor-pointer">Contact Us</li>
              <li className="hover:text-white cursor-pointer">FAQs</li>
              <li className="hover:text-white cursor-pointer">Accessibility</li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 text-[10px] uppercase tracking-[0.2em] text-cream/20">
          <p>© 2026 DR PEPPER/SEVEN UP, INC. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Use</span>
            <span className="hover:text-white cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <ProductShowcase />
      <BrandStory />
      
      {/* Engagement Section: Video Placeholder */}
      <section className="h-[70vh] relative overflow-hidden flex items-center justify-center bg-black">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2000&auto=format&fit=crop" 
            alt="Video Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="relative z-10 text-center"
        >
          <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-8 cursor-pointer hover:bg-accent transition-colors group">
            <Zap className="text-white group-hover:fill-white" size={40} />
          </div>
          <h2 className="text-6xl md:text-8xl">TASTE THE <br /> UNEXPECTED.</h2>
        </motion.div>
      </section>

      <FlavorQuiz />
      <SocialProof />
      
      {/* Limited Edition Banner */}
      <section className="py-12 bg-accent">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <Clock size={48} className="text-white animate-pulse" />
            <div>
              <h3 className="text-3xl text-black">LIMITED DROP: DARK BERRY</h3>
              <p className="text-black/60 font-bold uppercase tracking-widest text-sm">Only 48 hours remaining</p>
            </div>
          </div>
          <button className="bg-black text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform">
            GRAB IT NOW
          </button>
        </div>
      </section>

      <Newsletter />
      
      {/* Store Locator Section */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl mb-6">WHERE TO BUY</h2>
            <p className="text-cream/50 mb-8">Find your nearest Dr Pepper dealer or order online for instant satisfaction.</p>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-3 glass px-6 py-4 rounded-2xl hover:bg-white/10 transition-all">
                <MapPin size={20} className="text-accent" />
                LOCAL STORES
              </button>
              <button className="flex items-center gap-3 glass px-6 py-4 rounded-2xl hover:bg-white/10 transition-all">
                <ShoppingCart size={20} className="text-accent" />
                AMAZON
              </button>
            </div>
          </div>
          <div className="h-64 glass rounded-3xl flex items-center justify-center border-dashed border-2 border-white/10">
             <p className="text-cream/20 font-display text-2xl">MAP INTEGRATION READY</p>
          </div>
        </div>
      </section>

      <Footer />

      {/* Sticky Bottom CTA for Mobile */}
      <div className="fixed bottom-6 left-6 right-6 z-40 md:hidden">
        <button className="w-full bg-accent text-white py-4 rounded-full font-bold shadow-2xl flex items-center justify-center gap-2">
          <ShoppingCart size={20} />
          BUY DR PEPPER
        </button>
      </div>
    </div>
  );
}
