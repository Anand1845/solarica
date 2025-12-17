"use client";
import React, { useEffect, useRef } from "react";

import {
  ArrowRight,
  Globe,
  Zap,
  CheckCircle2,
  Layers,
  Sun,
  ArrowUpRight,
} from "lucide-react";

export default function Home() {
  const categories = [
    { title: "Solar Garden Lights", img: "/garden.jpg" },
    { title: "Solar Flood Lights", img: "/flood.jpg" },
    { title: "Solar Street Lights", img: "/street.jpg", id: "01" },
  ];

  /* ================= SCROLL LOGIC FOR WATERMARK ================= */
  const watermarkRef = useRef<HTMLHeadingElement | null>(null);
  const lastScrollY = useRef(0);
  const scaleRef = useRef(1);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const direction =
        currentScrollY > lastScrollY.current ? "down" : "up";

      if (direction === "down") {
        scaleRef.current = Math.min(scaleRef.current + 0.01, 1.5);
      } else {
        scaleRef.current = Math.max(scaleRef.current - 0.01, 1);
      }

      if (watermarkRef.current) {
        watermarkRef.current.style.transform = `scale(${scaleRef.current})`;
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ================= MAIN HERO ================= */}
      <main className="min-h-screen bg-[#0b120f] text-white">
        {/* Navbar */}
        <header className="fixed top-0 left-0 right-0 z-50 flex justify-center">
          <div className="mt-4 flex w-[92%] items-center justify-between rounded-full bg-[#0f1a15]/80 px-6 py-3 backdrop-blur-md">
            <span className="text-xl font-bold">SOLARICA</span>

            <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">
              {[
                "HOME", "PRODUCTS","FINANCE","PROJECTS","ABOUT US","CONTACT",
              ].map((item) => (
                <a key={item} href="#" className="hover:text-amber-600">
                  {item}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <span className="hidden md:block text-sm text-amber-600">
                +91 9758122902
              </span>
              <button className="rounded-full bg-linear-to-r from-orange-500 to-red-500 px-5 py-2 text-sm font-semibold cursor-pointer">
                GET QUOTE
              </button>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="relative flex min-h-screen items-center justify-center px-6 overflow-hidden">
          
          {/* 🔥 WATERMARK WITH SCROLL */}
          <h1
            ref={watermarkRef}
            className="pointer-events-none absolute bottom-0 text-[13rem] font-extrabold tracking-widest text-white/5 will-change-transform"
          >
            SOLARICA
          </h1>

          <div className="relative z-10 mt-24 max-w-3xl text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-gray-300">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              FUTURE ENERGY INDIA
            </span>

            <h2 className="mt-6 text-4xl md:text-6xl font-light">
              <span className="block text-orange-500 italic text-8xl">
                Energy Saving
              </span>
              <span className="block font-normal text-8xl">
                Renewable Solar
              </span>
            </h2>

            <p className="mt-6 text-gray-300 max-w-xl mx-auto">
              Merging industrial efficiency with aesthetic design. We build the
              energy infrastructure of tomorrow for a greener India.
            </p>

            <div className="mt-10 flex justify-start">
              <button className="flex items-center gap-2 rounded-full bg-linear-to-r from-orange-500 to-red-500 px-8 py-3 text-sm font-semibold cursor-pointer">
                Get a Free Quote →
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ================= STATS ================= */}
      <section className="bg-[#f2efe6] px-8 py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-6xl font-light text-[#1a1a1a]">
              Engineered for <br />
              <span className="italic font-semibold">Resilience.</span>
            </h2>
            <p className="mt-6 max-w-md text-[#4a4a4a]">
              Solarica Energy isn't just a manufacturer; we are the architects of
              a cleaner India.
            </p>
          </div>

          <div className="space-y-8">
            {[
              { val: "500+", label: "KW POWER PROJECTS" },
              { val: "100+", label: "SOLAR WATER PUMPS" },
              { val: "5+", label: "YEARS EXPERIENCE" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center border-b border-gray-300 pb-6"
              >
                <span className="text-6xl font-bold text-[#e85a2a] w-1/2">
                  {stat.val}
                </span>
                <span className="text-xs font-bold uppercase tracking-widest">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXPERTISE ================= */}
      <section className="bg-[#edece1] px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl font-bold mb-20">
            OUR <span className="text-gray-400">EXPERTISE</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              {[
                "GLOBAL REACH",
                "SECURE CORE",
                "LIGHTNING FAST",
                "SCALABLE GROWTH",
              ].map((title, i) => (
                <div
                  key={title}
                  className={`flex items-center justify-between py-7 border-t border-gray-300 ${
                    i === 0 ? "text-black" : "text-gray-400"
                  }`}
                >
                  <span className="text-3xl font-bold">{title}</span>
                  {i === 0 && <ArrowRight size={28} />}
                </div>
              ))}
            </div>

            <div className="bg-[#124d3a] rounded-[48px] min-h-150 flex flex-col items-center justify-center text-white p-16 text-center">
              <Globe size={100} strokeWidth={1.5} />
              <h3 className="text-5xl font-bold mt-10 mb-6">GLOBAL REACH</h3>
              <p className="text-gray-300 text-xl">
                International logistics network.
              </p>
            </div>
          </div>
        </div>
      </section>

        <section className="min-h-screen bg-[#F2F0E9] flex items-center justify-center p-8 md:p-16">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content Side */}
        <div className="space-y-6">
          <header className="space-y-2">
            <span className="text-[#FF5C00] text-xs font-bold tracking-[0.2em] uppercase">
              Our Ecosystem
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0D2523]">
              Selected Works
            </h2>
          </header>

          <div className="flex gap-3 pt-4">
            <span className="px-4 py-1 border border-[#0D2523]/20 rounded-full text-[10px] font-bold tracking-widest text-[#0D2523] uppercase">
              Strategy
            </span>
            <div className="relative">
              <span className="px-4 py-1 border border-[#0D2523]/20 rounded-full text-[10px] font-bold tracking-widest text-[#0D2523] uppercase">
                Innovation
              </span>
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#FF5C00]"></div>
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl font-black text-[#0D2523] leading-[0.9] tracking-tighter max-w-md">
            SOLARICA ENERGY INDIA
          </h1>

          <p className="text-[#0D2523]/70 text-lg max-w-sm font-medium">
            Leading renewable energy revolution. Large-scale solar installations.
          </p>

          <button className="mt-8 group flex items-center gap-4 bg-[#0D4D44] hover:bg-[#0A3D36] text-white px-8 py-4 rounded-full transition-all">
            <span className="text-sm font-bold tracking-widest uppercase">Explore Case</span>
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Right Card Side */}
        <div className="relative group">
          <div className="aspect-4/3 bg-linear-to-br from-[#0D4D44] to-[#052520] rounded-[60px] p-12 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            
            {/* Top Row Icons */}
            <div className="flex justify-between items-start">
              <div className="invisible">Spacer</div>
              <Globe className="w-16 h-16 text-white/20 stroke-1" />
            </div>

            {/* Center Icon */}
            <div className="flex justify-center">
              <div className="relative">
                <Sun className="w-24 h-24 text-white stroke-[1.5]" />
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex justify-between items-end">
              <Layers className="w-12 h-12 text-white/20 stroke-1" />
              <span className="text-8xl font-bold text-white/10 leading-none">01</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    
      {/* ================= PM SURYA GHAR ================= */}
      <section className="min-h-screen bg-[#0a0f0a] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute w-150 h-150 bg-orange-600/20 rounded-full blur-[120px]" />

        <header className="text-center mb-16 z-10">
          <p className="text-orange-500 uppercase tracking-[0.3em] text-xs font-bold mb-2">
            Government Subsidy
          </p>
          <h1 className="text-5xl md:text-6xl font-bold">
            PM Surya Ghar Yojana
          </h1>
        </header>

        <main className="relative flex flex-col md:flex-row gap-12 max-w-6xl w-full justify-center">
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl max-w-sm w-full">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="text-emerald-400 w-5 h-5" />
              <h2 className="text-xl font-semibold">The Scheme</h2>
            </div>
            <p className="text-gray-400 text-sm">
              Free electricity up to 300 units for 1 crore households.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl max-w-sm w-full">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle2 className="text-emerald-400 w-5 h-5" />
              <h2 className="text-xl font-semibold">Your Profit</h2>
            </div>
            <ul className="space-y-4 text-emerald-400 font-medium">
              <li>₹78,000 Subsidy</li>
              <li>Zero Electricity Bills</li>
              <li>Earn by selling power</li>
            </ul>
          </div>
        </main>
      </section>

      {/* {Premium Card Section} */}
      
       <main className="min-h-screen bg-[#0F1715] p-6 md:p-16 font-sans">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto mb-12">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-orange-500 text-sm">⚡</span>
          <span className="text-orange-600 uppercase tracking-[0.2em] text-[10px] font-black">
            Premium Collection
          </span>
        </div>
        
        <h1 className="text-white text-5xl md:text-7xl font-bold tracking-tight">
          Innovation <span className="text-[#3DD0B9]">Unleashed.</span>
        </h1>
      </section>

      {/* Grid Section */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((item, idx) => (
          <div 
            key={idx} 
            className="relative group h-125 w-full rounded-[2.5rem] overflow-hidden bg-zinc-800"
          >
            {/* Placeholder for Image - Replace with <img> or Next/Image */}
            <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/90 z-10" />
            
            {/* Background Image Logic */}
            <div className="absolute inset-0 bg-gray-700 transition-transform duration-700 group-hover:scale-105" />

            {/* Decorative Number for 3rd Card */}
            {item.id && (
              <div className="absolute top-8 right-10 text-white/10 text-7xl font-bold z-20">
                {item.id}
              </div>
            )}

            {/* Label & Accent Bar */}
            <div className="absolute bottom-10 left-8 z-20">
              <h2 className="text-white text-2xl font-bold mb-3">
                {item.title}
              </h2>
              <div className="w-12 h-0.75 bg-orange-600" />
            </div>
          </div>
        ))}
      </section>
    </main>

     <section className="bg-[#f4f6f8] py-20 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          <span className="text-[#fd7e4b] font-bold text-xs tracking-[0.2em] uppercase">
            Trust & Performance
          </span>
          <h2 className="text-5xl font-bold text-[#1e293b] mt-4 mb-6">
            Client Stories
          </h2>
          <div className="w-14 h-1 bg-[#fd7e4b]"></div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-[#fdfdfe] p-12 rounded-[2.5rem] flex flex-col justify-between shadow-sm">
            <div>
              <span className="text-[#fd7e4b] text-5xl font-serif opacity-40 leading-none">““</span>
              <p className="text-gray-600 text-lg mt-4 leading-relaxed italic">
                "Solarica provided end-to-end solutions. Smooth execution."
              </p>
            </div>
            <div className="flex items-center gap-4 mt-12">
              <div className="w-12 h-12 rounded-full bg-[#feece5] text-[#fd7e4b] flex items-center justify-center font-bold">
                R
              </div>
              <div>
                <h4 className="font-bold text-[#1e293b]">Rohan Mehta</h4>
                <p className="text-sm text-gray-400">Operations Head</p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#fdfdfe] p-12 rounded-[2.5rem] flex flex-col justify-between shadow-sm">
            <div>
              <span className="text-[#fd7e4b] text-5xl font-serif opacity-40 leading-none">““</span>
              <p className="text-gray-600 text-lg mt-4 leading-relaxed italic">
                "Professionalism and proactive project management. Impressive."
              </p>
            </div>
            <div className="flex items-center gap-4 mt-12">
              <div className="w-12 h-12 rounded-full bg-[#feece5] text-[#fd7e4b] flex items-center justify-center font-bold">
                P
              </div>
              <div>
                <h4 className="font-bold text-[#1e293b]">Priya Sharma</h4>
                <p className="text-sm text-gray-400">Plant Manager</p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#fdfdfe] p-12 rounded-[2.5rem] flex flex-col justify-between shadow-sm">
            <div>
              <span className="text-[#fd7e4b] text-5xl font-serif opacity-40 leading-none">““</span>
              <p className="text-gray-600 text-lg mt-4 leading-relaxed italic">
                "Their passion for environmental stewardship helped us achieve compliance."
              </p>
            </div>
            <div className="flex items-center gap-4 mt-12">
              <div className="w-12 h-12 rounded-full bg-[#feece5] text-[#fd7e4b] flex items-center justify-center font-bold">
                A
              </div>
              <div>
                <h4 className="font-bold text-[#1e293b]">Anil Verma</h4>
                <p className="text-sm text-gray-400">Project Engineer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
     <section className="flex flex-col items-center justify-center min-h-[60vh] bg-[#EBE7D9] px-4 py-20 text-center font-sans">
      {/* Small Eyebrow Text */}
      <p className="text-[#1A2E2A] text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-4">
        Start your journey
      </p>

      {/* Main Heading */}
      <h2 className="flex flex-col leading-none mb-10">
        <span className="text-[#000000] text-6xl md:text-8xl font-black tracking-tight uppercase">
          Ready to
        </span>
        <span className="text-[#0D5C51] text-6xl md:text-8xl font-black tracking-tight uppercase">
          Switch?
        </span>
      </h2>

      {/* CTA Button */}
      <button className="group flex items-center justify-center gap-3 bg-[#0A110F] text-white px-10 py-5 rounded-full hover:bg-[#1A2E2A] transition-all duration-300">
        <span className="text-sm font-bold tracking-widest uppercase">
          Book Consultation
        </span>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          strokeWidth={2.5} 
          stroke="currentColor" 
          className="w-4 h-4 group-hover:translate-x-1 transition-transform"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
        </svg>
      </button>
    </section>

   <div className="overflow-hidden bg-[#0a0f0d] px-8 py-12">
  <div
    className="flex flex-nowrap items-center gap-7 md:gap-12 whitespace-nowrap"
    style={{
      animation: 'marquee 15s linear infinite',
    }}
  >
    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-[#1db3cc]" />

    <span className="text-7xl md:text-7xl font-black tracking-tighter text-[#1db3cc] uppercase">
      Strategy
    </span>

    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-[#1db3cc]" />

    <span className="text-7xl md:text-7xl font-black tracking-tighter text-[#1db3cc] uppercase">
      Design
    </span>

    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-[#1db3cc]" />

    <span className="text-7xl md:text-7xl font-black tracking-tighter text-[#1db3cc] uppercase">
      Future
    </span>

    <div className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-[#1db3cc]" />

    <span className="text-7xl md:text-7xl font-black tracking-tighter text-[#1db3cc] uppercase">
      Innovation
    </span>
  </div>

  {/* CSS animation */}
  <style jsx>{`
    @keyframes marquee {
      0% {
        transform: translateX(100%);
      }
      100% {
        transform: translateX(-100%);
      }
    }
  `}</style>
</div>

     <div className="min-h-screen bg-[#0a110d] text-white flex flex-col justify-between p-8 md:p-16 font-sans selection:bg-orange-500">
      
      {/* Main Content Area */}
      <main className="relative flex flex-col lg:flex-row items-center justify-between gap-12 mt-20">
        
        {/* Background Watermark Text */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none overflow-hidden">
          <h1 className="text-[10vw] font-bold whitespace-nowrap">SOLARICA ENERGY</h1>
        </div>

        {/* Left Side: Text and Info */}
        <div className="z-10 flex-1">
          <h1 className="text-5xl md:text-7xl font-light leading-tight">
            Let's energize <br />
            <span className="text-orange-600 italic font-serif">your world.</span>
          </h1>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 text-sm tracking-wider uppercase">
            <div>
              <h3 className="text-gray-500 mb-4 font-bold">Headquarters</h3>
              <address className="not-italic text-gray-300 leading-relaxed">
                Audumbar Nivya Complex<br />
                Office No 203, Shree Control Chauk<br />
                Pune, MH 411041
              </address>
            </div>
            <div>
              <h3 className="text-gray-500 mb-4 font-bold">Contact</h3>
              <p className="text-gray-300">+91 9758122902</p>
              <p className="text-gray-300 mt-1">Siddharth@solarica.in</p>
            </div>
          </div>
        </div>

        {/* Right Side: Request Form */}
        <div className="z-10 w-full max-w-md">
          <div className="bg-[#121a15] border border-white/10 rounded-3xl p-8 md:p-10 backdrop-blur-sm">
            <form className="space-y-8">
              <div className="border-b border-gray-700 pb-2">
                <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">Your Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent outline-none py-2 text-lg"
                  placeholder=""
                />
              </div>
              
              <div className="border-b border-gray-700 pb-2">
                <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full bg-transparent outline-none py-2 text-lg"
                  placeholder=""
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#e8e4d9] text-black font-bold py-5 rounded-full uppercase tracking-widest text-sm hover:bg-white transition-colors mt-4"
              >
                Request Call Back
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Footer Area */}
      <footer className="mt-20 pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4 text-[10px] tracking-widest text-gray-500 uppercase">
        <div>© 2025 Solarica Energy India</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Linkedin</a>
        </div>
        <div className="font-semibold text-gray-400">Innovation in Solar</div>
      </footer>
    </div>
    </>
  );
}
