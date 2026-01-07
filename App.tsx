
import React, { useState, useEffect } from 'react';
import { SERVICES, BLOGS, WELL_WISHERS } from './constants';
import { Service } from './types';
import Modal from './components/Modal';
import SectionHeading from './components/SectionHeading';

const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [donationAmount, setDonationAmount] = useState('1101');
  const [currentView, setCurrentView] = useState<'home' | 'services'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, [currentView]);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const PARTNERS = [
    "Unesco India", "Tata Trusts", "Reliance Foundation", "Bill & Melinda Gates", 
    "Azim Premji Foundation", "Varanasi Heritage Society", "Ganga Rejuvenation Board",
    "Rural Empowerment Council", "Digital India Initiative", "Arogya Bharat",
    "Ayush Ministry", "Kashi Vidya Peeth"
  ];

  const JOURNEY_STEPS = [
    {
      year: '2015',
      title: 'The Seed of Seva',
      desc: 'Foundation laid in the holy city of Varanasi with a single vision: to bridge the gap between ancient compassion and modern necessity.',
      image: 'https://images.unsplash.com/photo-1524491989242-af57bb242c4c?q=80&w=1000&auto=format&fit=crop',
      icon: '🌱'
    },
    {
      year: '2017',
      title: 'Gyan Peeth Launch',
      desc: 'Opened our first 10 alternative learning centers, bringing education to the doorstep of those traditionally left behind.',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000&auto=format&fit=crop',
      icon: '📜'
    },
    {
      year: '2019',
      title: 'Arogya Shala Network',
      desc: 'Expansion into holistic healthcare units, integrating modern diagnostics with traditional Ayurvedic healing principles.',
      image: 'https://images.unsplash.com/photo-1581056323606-193439050d5a?q=80&w=1000&auto=format&fit=crop',
      icon: '🏺'
    },
    {
      year: '2021',
      title: 'Annapurna Initiative',
      desc: 'Responding to the global crisis, we launched 50 community kitchens to ensure no soul in our reach goes to sleep hungry.',
      image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1000&auto=format&fit=crop',
      icon: '🍲'
    },
    {
      year: '2024 & Beyond',
      title: 'Kushal Bharat Vision',
      desc: 'Focusing on digital empowerment and reviving traditional rural livelihoods to create a truly self-reliant community.',
      image: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1000&auto=format&fit=crop',
      icon: '🌿'
    }
  ];

  const HomeView = () => (
    <>
      <header className="relative min-h-[85vh] md:min-h-[90vh] flex items-center pt-24 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[#f9f3e9]/20">
          <img 
            src="https://images.unsplash.com/photo-1532375810709-75b1da00537c?q=80&w=2076&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-20 filter grayscale-[50%] brightness-[1.1]"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FDF5E6]/50 to-[#FDF5E6]/90"></div>
        </div>
        
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8 md:gap-12 items-center relative z-10">
          <div className="animate-fade-in text-center md:text-left">
            <div className="inline-block bg-ochre/10 text-terracotta px-4 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest mb-4 md:mb-6 border border-ochre/20">
              Est. 2015 • Seva Paramo Dharma
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif-display leading-tight text-burnt-umber mb-4 md:mb-6">
              Restoring <span className="text-terracotta italic">Dignity</span> <br className="hidden sm:block" /> Through Service.
            </h1>
            <p className="text-lg md:text-xl text-burnt-umber/70 leading-relaxed mb-8 md:mb-10 font-light max-w-lg font-accent mx-auto md:mx-0">
              In the ancient tradition of selfless service, we bring light to the dark corners of neglect. Join us in our quest to empower the unheard.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
              <button 
                onClick={() => scrollTo('donate')}
                className="bg-terracotta text-[#FDF5E6] px-8 md:px-10 py-4 rounded-full text-base md:text-lg font-medium shadow-2xl hover:bg-opacity-90 transition-all border border-ochre/30 font-accent tracking-wide"
              >
                Become a Patron
              </button>
              <button 
                onClick={() => setCurrentView('services')}
                className="bg-[#FDF5E6]/60 backdrop-blur-sm text-burnt-umber px-8 md:px-10 py-4 rounded-full text-base md:text-lg font-medium border border-ochre/30 shadow-sm hover:bg-[#FDF5E6] transition-all font-accent tracking-wide"
              >
                Explore Projects
              </button>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="relative p-4">
              <div className="absolute inset-0 border-2 border-ochre/30 rounded-[3rem] -rotate-3 opacity-30"></div>
              <div className="rounded-[3rem] overflow-hidden shadow-2xl relative z-10 border border-ochre/10 bg-white/10 backdrop-blur-sm">
                <img src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1470&auto=format&fit=crop" alt="Impact" className="w-full h-[550px] object-cover" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="about" className="py-20 md:py-32 bg-transparent relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-mandala-faint"></div>
        <div className="container mx-auto px-6">
          <SectionHeading 
            title="Our Sacred Journey" 
            subtitle="Tracing the path from a humble spark to a beacon of community empowerment."
          />
          
          <div className="relative mt-16 md:mt-24">
            <div className="roadmap-line"></div>
            <div className="space-y-20 md:space-y-32">
              {JOURNEY_STEPS.map((step, index) => (
                <div key={index} className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                  <div className="absolute left-[30px] md:left-1/2 -translate-x-1/2 w-10 h-10 md:w-12 md:h-12 bg-parchment border-4 border-ochre rounded-full z-20 flex items-center justify-center text-lg md:text-xl shadow-lg">
                    {step.icon}
                  </div>
                  
                  <div className="w-full md:w-1/2 pl-16 md:px-16 text-left">
                    <div className={`glass-card p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-ochre/20 relative group hover:scale-[1.02] transition-transform duration-500 shadow-xl ${index % 2 === 0 ? 'md:mr-10' : 'md:ml-10'}`}>
                      <div className="absolute top-0 left-6 md:left-10 -translate-y-1/2 bg-terracotta text-white px-4 md:px-6 py-1 md:py-1.5 rounded-full text-[10px] md:text-sm font-bold font-accent shadow-lg tracking-widest uppercase">
                        {step.year}
                      </div>
                      <h3 className={`text-2xl md:text-3xl font-serif-display text-burnt-umber mb-2 md:mb-4 mt-2 md:mt-4 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                        {step.title}
                      </h3>
                      <p className={`text-burnt-umber/70 font-accent italic leading-relaxed text-base md:text-lg ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                  
                  <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-6 mt-8 md:mt-0">
                    <div className="relative p-2">
                       <div className={`absolute inset-0 border-2 border-ochre/30 rounded-[2rem] md:rounded-[3rem] ${index % 2 === 0 ? 'rotate-3' : '-rotate-3'} opacity-20`}></div>
                       <div className="rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl relative z-10 aspect-[16/10]">
                          <img 
                            src={step.image} 
                            alt={step.title} 
                            className="w-full h-full object-cover grayscale-[30%]" 
                          />
                       </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 md:py-32 relative overflow-hidden bg-[#fbf8f2]/30">
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading 
            title="Sectors of Seva" 
            subtitle="Explore our specialized institutions built on pillars of ancient Indian values."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            {SERVICES.slice(0, 4).map((svc) => (
              <div 
                key={svc.id}
                className="bg-[#FDF5E6]/30 backdrop-blur-md p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-ochre/20 hover:border-terracotta/40 transition-all group cursor-pointer shadow-sm hover:shadow-2xl duration-500"
                onClick={() => setSelectedService(svc)}
              >
                <div className="flex flex-row items-center space-x-6 md:space-x-8">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FDF5E6]/50 rounded-2xl flex items-center justify-center text-3xl md:text-4xl shadow-inner border border-ochre/10 group-hover:scale-110 transition-transform flex-shrink-0">
                    {svc.icon}
                  </div>
                  <div>
                    <h3 className="text-xl md:text-3xl font-serif-display text-burnt-umber mb-1 md:mb-2 group-hover:text-terracotta transition-colors">{svc.title}</h3>
                    <p className="text-burnt-umber/60 font-accent italic text-sm md:text-base line-clamp-2">{svc.shortDesc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12 md:mt-16">
            <button 
              onClick={() => setCurrentView('services')}
              className="group inline-flex items-center space-x-3 text-terracotta font-bold uppercase tracking-[0.3em] text-[10px] md:text-sm hover:text-ochre transition-colors"
            >
              <span>View All Projects</span>
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </button>
          </div>
        </div>
      </section>

      <section id="donate" className="py-20 md:py-32 relative overflow-hidden bg-wood-teak">
        <div className="absolute inset-0 wood-vignette pointer-events-none"></div>
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-jaali"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16 md:mb-24">
              <div className="lg:col-span-7 text-[#FDF5E6] text-center lg:text-left">
                <div className="inline-block bg-ochre/20 text-ochre px-6 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] mb-6 md:mb-8 border border-ochre/40 shadow-lg">Daanam Shrestham</div>
                <h2 className="text-4xl md:text-6xl lg:text-8xl font-serif-display mb-6 md:mb-10 text-ochre leading-[1.1]">Your Act of <br/><span className="italic text-terracotta font-serif-display tracking-tight underline decoration-ochre/20 underline-offset-8">Sacred Sacrifice.</span></h2>
                <p className="text-lg md:text-2xl text-[#FDF5E6]/90 font-light leading-relaxed mb-12 md:mb-16 font-accent max-w-2xl border-l-0 lg:border-l-4 border-ochre/30 pl-0 lg:pl-8 mx-auto lg:mx-0">In the Vedic tradition, 'Daan' is not merely an act of giving, but a ritual of liberation—releasing what we have to foster what we can become.</p>
              </div>
              <div className="lg:col-span-5 relative w-full max-w-lg mx-auto lg:max-w-none">
                <div className="glass-card ornate-inner-border p-8 md:p-14 rounded-[3rem] md:rounded-[4rem] border-2 border-white/20 shadow-2xl bg-jaali">
                  <div className="text-center mb-8 md:mb-12">
                    <h3 className="text-3xl md:text-5xl font-serif-display text-terracotta">Sankalp</h3>
                  </div>
                  <div className="grid grid-cols-3 gap-3 md:gap-5 mb-8 md:mb-12">
                    {['501', '1101', '5001'].map((amt) => (
                      <button 
                        key={amt} 
                        onClick={() => setDonationAmount(amt)}
                        className={`py-4 md:py-6 border rounded-[1.5rem] md:rounded-[2.5rem] transition-all duration-500 ${donationAmount === amt ? 'bg-terracotta border-terracotta text-white shadow-xl -translate-y-1' : 'bg-white/60 border-ochre/20 text-burnt-umber'}`}
                      >
                        <span className="block text-xl md:text-2xl font-bold font-serif-display">₹{amt}</span>
                      </button>
                    ))}
                  </div>
                  <button className="w-full bg-terracotta text-[#FDF5E6] py-6 md:py-8 rounded-[1.5rem] md:rounded-[2.5rem] font-bold shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center uppercase tracking-widest text-sm md:text-base">Confirm Offering 🕯️</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="blogs" className="py-20 md:py-32 bg-transparent">
        <div className="container mx-auto px-6">
          <SectionHeading title="Chronicles of Change" subtitle="Deeply-rooted stories and wisdom from the field." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mt-12 md:mt-16">
            {BLOGS.map((blog) => (
              <div key={blog.id} className="bg-[#FDF5E6]/60 border border-ochre/20 rounded-[2rem] md:rounded-[3rem] overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col">
                <div className="aspect-[16/10] overflow-hidden"><img src={blog.imageUrl} className="w-full h-full object-cover" alt={blog.title} /></div>
                <div className="p-6 md:p-10 flex-1 flex flex-col">
                  <h3 className="text-xl md:text-2xl font-serif-display text-burnt-umber mb-4">{blog.title}</h3>
                  <p className="text-burnt-umber/60 font-accent italic mb-8 text-sm md:text-base">"{blog.excerpt}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  const ServicesPageView = () => (
    <div className="pb-20 md:pb-40 animate-fade-in">
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center pt-24 md:pt-32 overflow-hidden bg-parchment">
        <div className="absolute inset-0 opacity-[0.03] bg-mandala-faint pointer-events-none scale-150 animate-spin-slow"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-parchment/80"></div>
        
        <div className="absolute right-0 top-0 w-1/2 h-full -z-10 opacity-10 hidden lg:block">
           <img 
              src="https://images.unsplash.com/photo-1518391846015-55a9cc003b25?q=80&w=2070&auto=format&fit=crop" 
              className="w-full h-full object-cover mask-gradient-left" 
              alt="Ancient Architecture"
            />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center lg:text-left">
          <div className="max-w-5xl">
            <button 
              onClick={() => setCurrentView('home')}
              className="group flex items-center space-x-3 text-terracotta font-bold uppercase tracking-[0.3em] text-[10px] mb-8 md:mb-12 hover:text-ochre transition-all justify-center lg:justify-start"
            >
              <div className="w-8 h-8 rounded-full border border-terracotta/20 flex items-center justify-center group-hover:-translate-x-1 transition-transform">←</div>
              <span>Return to Heritage</span>
            </button>
            
            <div className="inline-block bg-terracotta/5 text-terracotta px-4 md:px-6 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] mb-6 md:mb-8 border border-terracotta/10">
              Sankalp Se Siddhi
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif-display text-burnt-umber mb-6 md:mb-10 leading-[1] tracking-tighter">
              The Mandala <br/>
              <span className="text-terracotta italic drop-shadow-sm">of Service.</span>
            </h1>
            
            <div className="flex flex-col lg:flex-row lg:items-center gap-8 md:gap-16">
              <p className="text-lg md:text-2xl text-burnt-umber/60 font-accent italic leading-relaxed max-w-xl border-l-0 lg:border-l-4 border-ochre/20 pl-0 lg:pl-8 mx-auto lg:mx-0">
                Every project at Vikshu Foundation is a sacred vow. We address the multi-faceted needs of the human soul through the lenses of ancient wisdom and modern necessity.
              </p>
              
              <div className="flex -space-x-3 md:-space-x-4 justify-center">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 md:border-4 border-parchment bg-ochre/20 flex items-center justify-center shadow-xl overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-full h-full rounded-full object-cover" alt="Supporter" />
                  </div>
                ))}
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 md:border-4 border-parchment bg-terracotta text-[#FDF5E6] flex items-center justify-center shadow-xl text-[8px] md:text-[10px] font-bold">12K+</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 mt-16 md:mt-20">
        <div className="space-y-32 md:space-y-48">
          {SERVICES.map((project, idx) => (
            <div key={project.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center">
              <div className={idx % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}>
                <div className="relative group max-w-lg mx-auto lg:max-w-none">
                  <div className="absolute -inset-4 md:-inset-6 border-2 border-ochre/20 rounded-[2.5rem] md:rounded-[4rem] rotate-3 group-hover:rotate-0 transition-transform duration-1000"></div>
                  <div className="relative rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square">
                    <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t from-burnt-umber/90 via-transparent to-transparent opacity-80"></div>
                    <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 text-[#FDF5E6] pr-6 md:pr-12">
                      <div className="text-5xl md:text-7xl mb-4 md:mb-6">{project.icon}</div>
                      <h3 className="text-3xl md:text-5xl font-serif-display mb-2">{project.title}</h3>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className={idx % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}>
                <div className="space-y-8 md:space-y-12">
                  <h2 className="text-4xl md:text-6xl font-serif-display text-burnt-umber leading-tight">{project.title}</h2>
                  <p className="text-lg md:text-2xl text-burnt-umber/70 font-accent leading-relaxed italic border-l-2 border-terracotta/20 pl-6 md:pl-8">{project.fullDesc}</p>
                  
                  <div className="grid grid-cols-3 gap-4 md:gap-8 bg-white/30 rounded-[1.5rem] md:rounded-[2rem] p-4 md:p-8 shadow-inner">
                    {project.successStats?.map((stat, i) => (
                      <div key={i} className="text-center md:text-left">
                        <span className="block text-2xl md:text-4xl font-serif-display text-terracotta mb-1">{stat.value}</span>
                        <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.3em] text-burnt-umber/40">{stat.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-[#FDF5E6]/80 backdrop-blur-md p-6 md:p-12 rounded-[2rem] md:rounded-[3.5rem] border border-ochre/20 shadow-xl italic relative group">
                    {project.compliments?.map((comp, i) => (
                      <div key={i}>
                        <p className="text-base md:text-xl text-burnt-umber/80 font-accent leading-relaxed mb-6">"{comp.text}"</p>
                        <div className="flex items-center space-x-4">
                          <div className="h-px w-8 md:w-12 bg-terracotta/40"></div>
                          <div className="flex flex-col">
                            <span className="text-terracotta font-bold text-xs md:text-sm tracking-widest uppercase">{comp.author}</span>
                            <span className="text-burnt-umber/30 text-[8px] md:text-[10px] font-bold tracking-widest uppercase mt-1">{comp.location}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => scrollTo('donate')}
                      className="group bg-terracotta text-[#FDF5E6] px-8 md:px-12 py-4 md:py-6 rounded-full font-bold shadow-2xl hover:bg-opacity-95 transition-all flex items-center justify-center space-x-4 uppercase tracking-[0.2em] text-[10px] md:text-xs"
                    >
                      <span>Sponsor this Sector</span>
                      <span className="text-xl">🪔</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen relative selection:bg-ochre/30 transition-colors duration-500">
      
      {/* Navigation - Enhanced with Solid Mobile Background & Rich Brown Accents */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 
        ${scrolled || mobileMenuOpen ? 'bg-[#FDF5E6] shadow-lg py-3' : 'lg:bg-transparent bg-[#FDF5E6] py-3 lg:py-5'} 
        border-b lg:border-b-0 border-ochre/10`}>
        
        <div className="lg:hidden absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-ochre to-transparent opacity-30"></div>

        <div className="container mx-auto px-6 flex justify-between items-center relative z-50">
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setCurrentView('home')}>
            <div className="w-10 h-10 md:w-12 md:h-12 bg-terracotta rounded-full flex items-center justify-center text-[#FDF5E6] font-serif-display text-xl md:text-2xl shadow-inner border-2 border-ochre/30 transition-transform group-hover:scale-105">V</div>
            <span className="font-serif-display text-lg md:text-2xl tracking-tight text-burnt-umber">Vikshu Foundation</span>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8 text-sm font-medium text-burnt-umber/80">
            <button onClick={() => setCurrentView('home')} className={`hover:text-terracotta transition-colors font-accent tracking-wide uppercase text-[11px] font-bold ${currentView === 'home' ? 'text-terracotta' : ''}`}>HOME</button>
            <button onClick={() => scrollTo('about')} className="hover:text-terracotta transition-colors font-accent tracking-wide uppercase text-[11px] font-bold">ABOUT US</button>
            <button onClick={() => setCurrentView('services')} className={`hover:text-terracotta transition-colors font-accent tracking-wide uppercase text-[11px] font-bold ${currentView === 'services' ? 'text-terracotta' : ''}`}>OUR PROJECTS</button>
            <button onClick={() => scrollTo('blogs')} className="hover:text-terracotta transition-colors font-accent tracking-wide uppercase text-[11px] font-bold">BLOGS AND ARTICLES</button>
            <button onClick={() => scrollTo('contact')} className="hover:text-terracotta transition-colors font-accent tracking-wide uppercase text-[11px] font-bold">CONTACT US</button>
            <button 
              onClick={() => scrollTo('donate')}
              className="nav-button-shubh px-8 py-3 rounded-full transition-all active:scale-95 font-accent tracking-wider uppercase text-[11px] font-bold shadow-xl flex items-center"
            >
              SHUBH DAAN <span className="ml-2 text-[14px]">🪔</span>
            </button>
          </div>

          {/* Mobile Menu Toggle - Explicitly Rich Brown Modern Hamburger with Label */}
          <button 
            className="lg:hidden flex items-center space-x-2 group focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className="text-[10px] font-bold text-burnt-umber uppercase tracking-[0.2em] font-accent mt-0.5">Menu</span>
            <div className="p-2.5 rounded-xl bg-ochre/10 border border-ochre/20 flex flex-col items-center justify-center space-y-1.5 transition-all group-active:scale-90">
              <span className={`w-6 h-0.5 bg-burnt-umber transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-6 h-0.5 bg-burnt-umber transition-all duration-300 ${mobileMenuOpen ? 'opacity-0 scale-0' : ''}`}></span>
              <span className={`w-6 h-0.5 bg-burnt-umber transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Sidebar - Enhanced Indo-Western Design */}
        <div className={`fixed inset-0 bg-[#FDF5E6] z-40 transition-all duration-700 flex flex-col items-center justify-center p-8 lg:hidden 
          ${mobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
          
          <div className="absolute inset-0 opacity-[0.03] bg-mandala-faint pointer-events-none scale-150 animate-spin-slow"></div>
          <div className="absolute inset-0 bg-jaali opacity-[0.02] pointer-events-none"></div>
          
          <div className="space-y-6 text-center relative z-50 w-full max-w-xs">
            <button onClick={() => setCurrentView('home')} className="block w-full text-3xl font-serif-display text-burnt-umber hover:text-terracotta py-2 border-b border-ochre/10">HOME</button>
            <button onClick={() => scrollTo('about')} className="block w-full text-3xl font-serif-display text-burnt-umber hover:text-terracotta py-2 border-b border-ochre/10">ABOUT US</button>
            <button onClick={() => setCurrentView('services')} className="block w-full text-3xl font-serif-display text-burnt-umber hover:text-terracotta py-2 border-b border-ochre/10">OUR PROJECTS</button>
            <button onClick={() => scrollTo('blogs')} className="block w-full text-3xl font-serif-display text-burnt-umber hover:text-terracotta py-2 border-b border-ochre/10">BLOGS & ARTICLES</button>
            <button onClick={() => scrollTo('contact')} className="block w-full text-3xl font-serif-display text-burnt-umber hover:text-terracotta py-2 border-b border-ochre/10">CONTACT US</button>
            
            <div className="pt-8">
              <button 
                onClick={() => scrollTo('donate')}
                className="w-full bg-terracotta text-white px-10 py-5 rounded-full font-serif-display text-2xl shadow-2xl border border-ochre/50 active:scale-95 transition-all flex items-center justify-center space-x-3"
              >
                <span>SHUBH DAAN</span>
                <span className="text-2xl">🪔</span>
              </button>
            </div>
            
            <p className="pt-12 text-[10px] font-accent text-burnt-umber/40 italic uppercase tracking-[0.3em]">Vikshu Foundation Heritage</p>
          </div>
        </div>
      </nav>

      <main className="animate-fade-in overflow-x-hidden">
        {currentView === 'home' ? <HomeView /> : <ServicesPageView />}
      </main>

      <section className="py-16 md:py-24 bg-ochre/5 overflow-hidden border-y border-ochre/10">
        <div className="container mx-auto px-6 mb-8 text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-ochre block mb-2">Fellow Guardians</span>
          <h4 className="text-xl md:text-2xl font-serif-display text-burnt-umber">Our Well-Wishers & Partners</h4>
        </div>
        <div className="relative flex overflow-x-hidden">
          <div className="py-6 md:py-12 animate-marquee whitespace-nowrap flex items-center">
            {[...PARTNERS, ...PARTNERS].map((partner, i) => (
              <div key={i} className="mx-6 md:mx-12 text-2xl md:text-4xl font-serif-display text-burnt-umber/20 flex items-center space-x-4">
                <span>{partner}</span>
                <span className="text-ochre/30 text-lg">✦</span>
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-ochre/5 to-transparent z-10"></div>
          <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-ochre/5 to-transparent z-10"></div>
        </div>
      </section>

      <section id="contact" className="py-20 md:py-32 relative overflow-hidden bg-transparent">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-20 items-center">
            <div className="space-y-10 text-center lg:text-left">
              <div className="flex items-center space-x-6 justify-center lg:justify-start">
                <div className="w-16 h-16 md:w-24 md:h-24 bg-terracotta rounded-2xl md:rounded-[2rem] flex items-center justify-center text-[#FDF5E6] font-serif-display text-3xl md:text-5xl shadow-xl border-2 border-ochre/30">V</div>
                <div><h2 className="text-3xl md:text-4xl font-serif-display text-burnt-umber leading-tight">Vikshu Foundation</h2><p className="text-ochre font-accent font-bold uppercase tracking-[0.3em] text-[10px]">Seva Paramo Dharma</p></div>
              </div>
              <h3 className="text-4xl md:text-6xl font-serif-display text-burnt-umber leading-tight">Connect with the <span className="text-terracotta italic underline decoration-ochre/20 underline-offset-8">Soul</span> of our Mission.</h3>
              <div className="grid gap-6 md:gap-8 max-w-md mx-auto lg:mx-0">
                <div className="flex items-center space-x-6"><div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-ochre/10 border border-ochre/20 flex items-center justify-center text-xl">📞</div><div className="text-left"><span className="block text-[8px] font-bold uppercase tracking-[0.4em] text-ochre">Dhwani</span><span className="text-lg md:text-2xl font-serif-display text-burnt-umber">+91 800-VIKSHU</span></div></div>
                <div className="flex items-center space-x-6"><div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-ochre/10 border border-ochre/20 flex items-center justify-center text-xl">✉️</div><div className="text-left"><span className="block text-[8px] font-bold uppercase tracking-[0.4em] text-ochre">Patra</span><span className="text-lg md:text-2xl font-serif-display text-burnt-umber">sevak@vikshu.org</span></div></div>
              </div>
            </div>
            <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
              <div className="glass-card ornate-inner-border p-8 md:p-14 rounded-[3rem] border-2 border-white/20 shadow-2xl bg-jaali">
                <h4 className="text-2xl md:text-3xl font-serif-display text-terracotta mb-8 text-center">Mandala of Inquiry</h4>
                <form className="space-y-4 md:space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <input type="text" placeholder="Your Name" className="w-full bg-white/40 border border-ochre/10 rounded-xl md:rounded-2xl px-6 py-4 focus:outline-none focus:border-terracotta/40 transition-all font-accent shadow-inner"/>
                  <input type="email" placeholder="Email Address" className="w-full bg-white/40 border border-ochre/10 rounded-xl md:rounded-2xl px-6 py-4 focus:outline-none focus:border-terracotta/40 transition-all font-accent shadow-inner"/>
                  <textarea rows={4} placeholder="Your Message" className="w-full bg-white/40 border border-ochre/10 rounded-xl md:rounded-2xl px-6 py-4 focus:outline-none focus:border-terracotta/40 transition-all font-accent shadow-inner resize-none"/>
                  <button className="w-full bg-terracotta text-[#FDF5E6] py-5 rounded-xl md:rounded-2xl font-bold uppercase tracking-[0.2em] shadow-xl hover:-translate-y-1 transition-all text-sm">Send Message 🕊️</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#FDF5E6]/70 backdrop-blur-sm pt-16 md:pt-24 pb-12 border-t border-ochre/10 text-center md:text-left">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-24">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6 justify-center md:justify-start">
                <div className="w-10 h-10 bg-terracotta rounded-full flex items-center justify-center text-[#FDF5E6] font-serif-display">V</div>
                <span className="font-serif-display text-2xl">Vikshu Foundation</span>
              </div>
              <p className="text-burnt-umber/60 font-accent max-w-sm mb-10 text-base md:text-lg italic leading-relaxed mx-auto md:mx-0">"May all beings be happy, may all beings be free from suffering, may all see what is auspicious."</p>
            </div>
            <div>
              <h4 className="font-serif-display text-xl mb-6">Explore</h4>
              <ul className="space-y-4 text-burnt-umber/60 font-accent">
                <li><button onClick={() => setCurrentView('home')} className="hover:text-terracotta transition-colors text-[10px] font-bold uppercase tracking-widest">Home</button></li>
                <li><button onClick={() => setCurrentView('services')} className="hover:text-terracotta transition-colors text-[10px] font-bold uppercase tracking-widest">Projects</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-ochre/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[8px] md:text-[10px] text-burnt-umber/30 uppercase tracking-[0.3em] font-bold gap-4">
            <p>© 2024 Vikshu Foundation. Dharma-driven initiative.</p>
            <p className="text-xs font-serif-display italic lowercase tracking-normal opacity-50">Vasudhaiva Kutumbakam</p>
          </div>
        </div>
      </footer>

      <Modal isOpen={!!selectedService} onClose={() => setSelectedService(null)}>
        {selectedService && (
          <div className="p-0 bg-[#FDF5E6]/95 backdrop-blur-md">
            <div className="h-48 md:h-72 relative">
              <img src={selectedService.imageUrl} className="w-full h-full object-cover" alt={selectedService.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FDF5E6] via-transparent to-black/30"></div>
              <div className="absolute bottom-4 left-6 md:bottom-8 md:left-10 w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl md:rounded-3xl shadow-xl flex items-center justify-center text-3xl md:text-5xl">{selectedService.icon}</div>
            </div>
            <div className="px-6 md:px-10 pb-10 md:pb-12 pt-6 md:pt-8">
              <h2 className="text-2xl md:text-4xl font-serif-display mb-4 md:mb-6 text-burnt-umber">{selectedService.title}</h2>
              <p className="text-burnt-umber/80 font-accent text-base md:text-lg leading-relaxed mb-8 md:mb-10">{selectedService.fullDesc}</p>
              <button 
                onClick={() => {
                  setSelectedService(null);
                  setCurrentView('services');
                }}
                className="w-full bg-terracotta text-[#FDF5E6] py-4 md:py-5 rounded-2xl md:rounded-3xl font-bold uppercase tracking-widest text-xs md:text-sm"
              >
                Learn More
              </button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default App;
