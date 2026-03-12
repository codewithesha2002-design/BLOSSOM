import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Orbit, ArrowUpRight, Play, ChevronDown, CheckCircle2, Shield, Activity, Zap, Radio, Users, Cpu, Maximize, Rocket, Infinity, Menu, X } from 'lucide-react';

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Barlow:wght@300;400;500;600&display=swap');
  
  html { scroll-behavior: smooth; }

  @layer components {
    .liquid-glass {
      background: rgba(255, 255, 255, 0.015);
      background-blend-mode: luminosity;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: none;
      box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 4px 24px rgba(0, 0, 0, 0.2);
      position: relative;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .liquid-glass::before {
      content: ''; position: absolute; inset: 0; border-radius: inherit; padding: 1px;
      background: linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.05) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.05) 80%, rgba(255,255,255,0.2) 100%);
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none;
    }
    .liquid-glass-strong {
      background: rgba(255, 255, 255, 0.02);
      background-blend-mode: luminosity;
      backdrop-filter: blur(50px);
      -webkit-backdrop-filter: blur(50px);
      border: none;
      box-shadow: 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.2);
      position: relative; overflow: hidden;
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .liquid-glass-strong::before {
      content: ''; position: absolute; inset: 0; border-radius: inherit; padding: 1.2px;
      background: linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.15) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.4) 100%);
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none;
    }
  }
`;

const customEase = [0.16, 1, 0.3, 1];

const BlurText = ({ text, className = "" }) => {
  const words = text.split(" ");
  
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: "tween", ease: customEase, duration: 0.8 },
    },
    hidden: { opacity: 0, y: 40, filter: 'blur(12px)' },
  };

  return (
    <motion.div
      style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={className}
    >
      {words.map((word, index) => (
        <motion.span variants={child} key={index} style={{ marginRight: "0.25em", display: "inline-block" }}>
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

const FadeUp = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay, ease: customEase }}
    className={className}
  >
    {children}
  </motion.div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { name: "Home", href: "#home" },
    { name: "Voyages", href: "#voyages" },
    { name: "Worlds", href: "#worlds" },
    { name: "Innovation", href: "#innovation" },
    { name: "Launch", href: "#launch" },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: customEase, delay: 0.2 }}
        className="fixed top-6 left-0 right-0 z-50 px-6 lg:px-12 flex items-center justify-between"
      >
        <div className="flex items-center">
          <a href="#home" className="liquid-glass w-12 h-12 rounded-full flex items-center justify-center hover:scale-105 transition-transform">
            <Orbit className="w-5 h-5 text-white" />
          </a>
        </div>
        
        <div className="hidden md:flex liquid-glass rounded-full px-8 py-3 items-center space-x-8 font-body text-sm tracking-wide text-white/80">
          {links.map(link => (
            <a key={link.name} href={link.href} className="hover:text-white transition-colors">
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:flex bg-white text-[#02040A] font-body text-sm font-medium px-6 py-3 rounded-full items-center gap-2 hover:bg-white/90 transition-colors">
            Claim a Spot
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button 
            className="md:hidden liquid-glass w-12 h-12 rounded-full flex items-center justify-center z-50 relative"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.4, ease: customEase }}
            className="fixed inset-0 z-40 bg-[#02040A]/95 backdrop-blur-xl flex flex-col items-center justify-center px-6"
          >
            <div className="flex flex-col items-center gap-8 font-heading italic text-4xl mt-10">
              {links.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.5, ease: customEase }}
                  className="hover:text-white/70 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + links.length * 0.1, duration: 0.5, ease: customEase }}
                className="bg-white text-[#02040A] font-body text-sm font-medium px-8 py-4 rounded-full flex items-center gap-2 hover:bg-white/90 transition-colors mt-4 not-italic"
              >
                Claim a Spot
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const scale = useTransform(scrollY, [0, 1000], [1, 1.1]);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'video';
    link.href = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260306_115329_5e00c9c5-4d69-49b7-94c3-9c31c60bb644.mp4';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  return (
    <section id="home" className="relative h-[100vh] flex items-center justify-center overflow-hidden">
      <motion.div style={{ y, opacity, scale }} className="absolute inset-0 z-0">
        <video 
          autoPlay muted loop playsInline
          className="w-full h-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260306_115329_5e00c9c5-4d69-49b7-94c3-9c31c60bb644.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#02040A]/30 via-transparent to-[#02040A] pointer-events-none" />
      </motion.div>

      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto pt-20">
        <FadeUp delay={0.2}>
          <div className="liquid-glass rounded-full px-4 py-1.5 mb-8 flex items-center gap-2 font-body text-xs tracking-[0.2em] uppercase text-white/80">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="mt-[2px]">New</span>
          </div>
        </FadeUp>
        
        <h1 className="font-heading italic text-6xl md:text-8xl lg:text-9xl text-balance tracking-tight mb-6">
          <BlurText text="Venture Past Our Sky Across the Universe" />
        </h1>
        
        <FadeUp delay={0.4}>
          <p className="font-body text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-12">
            Embark on the ultimate journey. We offer unparalleled access to the cosmos, bridging the gap between human curiosity and the vast expanse of space.
          </p>
        </FadeUp>

        <FadeUp delay={0.5} className="flex flex-col sm:flex-row items-center gap-6">
          <button className="liquid-glass-strong rounded-full px-8 py-4 font-body font-medium flex items-center gap-2 hover:scale-105 transition-transform duration-300">
            Plan Your Voyage <ArrowUpRight className="w-4 h-4 ml-2" />
          </button>
          <button className="group flex items-center gap-4 font-body text-white/80 hover:text-white transition-colors">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/50 transition-colors">
              <Play className="w-4 h-4 ml-1" />
            </div>
            Watch Video
          </button>
        </FadeUp>
      </div>
    </section>
  );
};

const Mission = () => (
  <section className="relative py-32 flex flex-col items-center justify-center overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
    <FadeUp>
      <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-white/30 to-transparent mb-12" />
    </FadeUp>
    <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
      <h2 className="font-heading italic  text-4xl md:text-5xl lg:text-7xl text-balance tracking-tight leading-tight">
        <BlurText text="We are not just building ships. We are engineering the next great chapter of human history." />
      </h2>
    </div>
  </section>
);

const Specs = () => {
  const stats = [
    { icon: <Zap className="w-5 h-5" />, label: "Speed", value: "0.4c" },
    { icon: <Shield className="w-5 h-5" />, label: "Integrity", value: "Class IX" },
    { icon: <Users className="w-5 h-5" />, label: "Capacity", value: "1,200" },
    { icon: <Activity className="w-5 h-5" />, label: "Life Support", value: "Redundant" },
    { icon: <CheckCircle2 className="w-5 h-5" />, label: "Shielding", value: "Quantum" },
    { icon: <Radio className="w-5 h-5" />, label: "Comms", value: "FTL Relay" },
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        <FadeUp className="relative h-[650px] rounded-[2.5rem] liquid-glass p-4 group overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop" 
            alt="Space Vessel" 
            className="w-full h-full object-cover rounded-[2rem] group-hover:scale-105 transition-transform duration-1000 ease-out"
          />
          <div className="absolute bottom-12 left-12 right-12 z-10">
            <h3 className="font-heading italic text-5xl mb-2">Odyssey Class</h3>
            <p className="font-body text-white/70 uppercase tracking-[0.2em] text-sm">The Apex Voyager</p>
          </div>
        </FadeUp>
        <div>
          <FadeUp><h2 className="font-heading italic text-5xl md:text-6xl mb-12">Unrivaled Engineering</h2></FadeUp>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className="liquid-glass rounded-3xl p-6 flex flex-col gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60">{stat.icon}</div>
                  <div>
                    <p className="font-body text-white/50 text-sm uppercase tracking-wider mb-1 mt-1">{stat.label}</p>
                    <p className="font-body text-2xl font-medium">{stat.value}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const items = [
    { icon: <Cpu />, title: "Quantum Computing Core", desc: "Process navigation calculations instantaneously across multiple dimensions." },
    { icon: <Maximize />, title: "Hyper-Drive Engines", desc: "Traverse massive distances by folding space-time seamlessly." },
    { icon: <Shield />, title: "Deflector Arrays", desc: "Advanced energy shields protecting against cosmic debris and radiation." },
    { icon: <Activity />, title: "Biosphere Regeneration", desc: "Self-sustaining ecosystems supporting multi-generational voyages." },
    { icon: <Rocket />, title: "Atmospheric Entry", desc: "Seamless descent protocols for any planetary composition." },
    { icon: <Infinity />, title: "Endless Power", desc: "Zero-point energy extraction for infinite operational capability." },
  ];

  return (
    <section id="innovation" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
      <FadeUp className="text-center mb-20 relative z-10">
        <h2 className="font-heading italic text-5xl md:text-7xl">Engineering the Impossible</h2>
      </FadeUp>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {items.map((item, i) => (
          <FadeUp key={i} delay={i * 0.1}>
            <div className="liquid-glass-strong rounded-3xl p-2 h-full hover:-translate-y-1 transition-transform duration-500">
              <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-8 h-full flex flex-col gap-6">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50">{item.icon}</div>
                <div>
                  <h3 className="font-body text-xl font-medium mb-3">{item.title}</h3>
                  <p className="font-body text-white/60 leading-relaxed text-sm">{item.desc}</p>
                </div>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
};

const Timeline = () => {
  const steps = [
    { title: "Atmospheric Ascent", desc: "Break free from Earth's gravity with minimal g-force impact." },
    { title: "Orbital Transfer", desc: "Synchronize with our gateway station for final preparations." },
    { title: "Deep Space Cruise", desc: "Engage primary drives and enter the slumber state." },
    { title: "Destination Arrival", desc: "Awaken to a new horizon and begin atmospheric entry." },
  ];

  return (
    <section id="voyages" className="py-32 px-6 md:px-12 max-w-5xl mx-auto">
      <FadeUp className="text-center mb-24">
        <h2 className="font-heading italic text-5xl md:text-7xl">The Journey</h2>
      </FadeUp>
      <div className="relative">
        <div className="absolute left-[24px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-x-1/2" />
        <div className="flex flex-col gap-24">
          {steps.map((step, i) => (
             <div key={i} className={`relative flex items-center md:justify-between flex-col md:flex-row ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="hidden md:block w-1/2" />
              <div className="absolute left-[24px] md:left-1/2 w-3 h-3 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] -translate-x-1/2 z-10" />
              <FadeUp delay={0.2} className="w-full md:w-5/12 pl-16 md:pl-0">
                <div className="liquid-glass p-8 rounded-3xl">
                  <span className="font-body text-white/40 text-sm tracking-[0.2em] uppercase mb-4 block mt-1">Phase 0{i + 1}</span>
                  <h3 className="font-body text-2xl font-medium mb-3">{step.title}</h3>
                  <p className="font-body text-white/60 leading-relaxed text-sm">{step.desc}</p>
                </div>
              </FadeUp>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Destinations = () => {
  const places = [
    { name: "Mars Colony Alpha", type: "Planetary Settlement", span: true, img: "/mars_alpha.png" },
    { name: "Lunar Gateway", type: "Orbital Station", span: false, img: "/lunar_gateway.png" },
    { name: "Titan Resort", type: "Atmospheric Habitat", span: false, img: "/titan_resort.png" },
    { name: "Europa Depths", type: "Sub-glacial Outpost", span: true, img: "/europa_depths.png" },
  ];

  return (
    <section id="worlds" className="py-32 px-6 md:px-12 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <FadeUp><h2 className="font-heading italic text-5xl md:text-7xl">Worlds Await</h2></FadeUp>
        <FadeUp delay={0.2}>
          <button className="font-body text-white/50 hover:text-white flex items-center gap-2 transition-colors uppercase tracking-[0.2em] text-xs">
            View All Destinations <ArrowUpRight className="w-3 h-3" />
          </button>
        </FadeUp>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {places.map((place, i) => (
          <FadeUp key={i} delay={i * 0.1} className={`relative rounded-[2rem] overflow-hidden group h-[500px] ${place.span ? 'md:col-span-2' : ''}`}>
            <motion.img 
              src={place.img} 
              alt={place.name} 
              animate={{ 
                scale: [1.02, 1.05, 1.02],
                rotate: [0, 0.5, 0]
              }}
              transition={{ 
                duration: 20 + i * 2, 
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut" 
              }}
              whileHover={{ scale: 1.1, rotate: 1, transition: { duration: 1.5, ease: "easeOut" } }}
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#02040A]/90 via-[#02040A]/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-10 left-10 flex flex-col gap-2">
              <span className="font-body text-white/60 tracking-[0.2em] uppercase text-xs inline-block mt-1">{place.type}</span>
              <h3 className="font-heading italic text-4xl">{place.name}</h3>
            </div>
            <button className="absolute bottom-10 right-10 w-12 h-12 rounded-full liquid-glass flex items-center justify-center opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </FadeUp>
        ))}
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    { q: "What physical requirements are necessary for travel?", a: "Our proprietary dampening fields negate 98% of launch forces. Passengers only need to pass a standard commercial flight physical." },
    { q: "How long is the journey to Mars?", a: "Using our Hyper-Drive Engines, transit time has been reduced from 7 months to just under 72 hours." },
    { q: "What happens in case of an emergency?", a: "Every vessel is equipped with redundant life support, automated distress beacons, and modular escape pods capable of sustaining life for 6 months." },
    { q: "Can I bring my family?", a: "Yes, our Odyssey Class vessels feature multi-room suites designed for families of up to four, with dedicated recreational zones onboard." },
  ];

  return (
    <section className="py-32 px-6 md:px-12 max-w-4xl mx-auto">
      <FadeUp className="text-center mb-16">
        <h2 className="font-heading italic text-5xl md:text-6xl">Common Inquiries</h2>
      </FadeUp>
      <div className="flex flex-col gap-4">
        {faqs.map((faq, i) => (
          <div key={i}>
            <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full liquid-glass rounded-3xl p-6 text-left">
              <div className="flex justify-between items-center z-10 relative">
                <span className="font-body text-lg font-medium">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-white/50 transition-transform duration-500 ease-[0.16,1,0.3,1] ${openIndex === i ? 'rotate-180' : ''}`} />
              </div>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: customEase }}
                    className="overflow-hidden relative z-10"
                  >
                    <p className="pt-4 font-body text-white/60 leading-relaxed text-sm">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => (
  <footer id="launch" className="border-t border-white/10 pt-20 pb-10 px-6 md:px-12 max-w-[1400px] mx-auto mt-20 relative z-10">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
      <div className="md:col-span-5 flex flex-col gap-8">
        <Orbit className="w-8 h-8 text-white" />
        <h2 className="font-heading italic text-4xl md:text-5xl text-balance">The universe <br/> is calling.</h2>
        <div className="flex relative liquid-glass rounded-full overflow-hidden p-1 max-w-md mt-4">
          <input type="email" placeholder="Enter your email" className="bg-transparent border-none outline-none px-6 font-body text-sm w-full text-white placeholder-white/50" />
          <button className="bg-white text-[#02040A] rounded-full px-6 py-3 font-body text-sm font-medium hover:bg-white/90 transition-colors">Subscribe</button>
        </div>
      </div>
      <div className="md:col-span-2 md:col-start-8">
        <h4 className="font-body text-xs uppercase tracking-[0.2em] text-white/40 mb-6">Missions</h4>
        <div className="flex flex-col gap-4 font-body text-white/70 text-sm">
          <a href="#" className="hover:text-white transition-colors">Lunar Base</a>
          <a href="#" className="hover:text-white transition-colors">Mars Alpha</a>
          <a href="#" className="hover:text-white transition-colors">Europa Depths</a>
          <a href="#" className="hover:text-white transition-colors">Titan Resort</a>
        </div>
      </div>
      <div className="md:col-span-2">
        <h4 className="font-body text-xs uppercase tracking-[0.2em] text-white/40 mb-6">Company</h4>
        <div className="flex flex-col gap-4 font-body text-white/70 text-sm">
          <a href="#" className="hover:text-white transition-colors">About Us</a>
          <a href="#" className="hover:text-white transition-colors">Careers</a>
          <a href="#" className="hover:text-white transition-colors">Press</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </div>
    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
      <p className="font-body text-xs text-white/40">© 2026 Space Travel Inc. All rights reserved.</p>
      <div className="flex items-center gap-8 text-xs text-white/40 font-body">
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
      </div>
      <div className="flex items-center gap-4">
        <span className="font-body text-xs uppercase tracking-[0.2em] text-white/40">Partners:</span>
        <span className="font-heading italic text-xl text-white/60">Aeon</span>
        <span className="font-heading italic text-xl text-white/60">Vela</span>
        <span className="font-heading italic text-xl text-white/60">Zeno</span>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#02040A] selection:bg-white/30 selection:text-white antialiased text-white">
      <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Specs />
        <Features />
        <Timeline />
        <Destinations />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
