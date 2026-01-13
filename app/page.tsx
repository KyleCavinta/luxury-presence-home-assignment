"use client";

import Image from "next/image";
import { useState, FormEvent } from "react";

interface StatItem {
  num: string;
  label: string;
}

interface ServiceItem {
  id: number;
  src: string;
  title: string;
  description: string;
}

interface FeatureItem {
  icon: string;
  title: string;
  desc: string;
}

interface GalleryImage {
  src: string;
  title: string;
  category: string;
}

export default function Home() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [currentImage, setCurrentImage] = useState<number>(0);

  const galleryImages: GalleryImage[] = [
    { src: '/list1.png', title: 'Modern Kitchen & Dining', category: 'Interior' },
    { src: '/listing2.png', title: 'Luxury Pool & Backyard', category: 'Exterior' },
    { src: '/listing3.png', title: 'Cozy Living Room', category: 'Interior' },
    { src: '/list1.png', title: 'Spacious Master Suite', category: 'Interior' },
    { src: '/listing2.png', title: 'Outdoor Paradise', category: 'Exterior' },
    { src: '/listing3.png', title: 'Dream Home Entrance', category: 'Exterior' },
    { src: '/list1.png', title: 'Gourmet Kitchen', category: 'Interior' },
    { src: '/listing2.png', title: 'Resort-Style Pool', category: 'Exterior' }
  ];

  const openLightbox = (index: number) => {
    setCurrentImage(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <main className={`min-h-screen transition-colors ${isDark ? 'bg-neutral-950 text-white' : 'bg-white text-neutral-950'}`}>
      <header className={`sticky top-0 z-50 border-b backdrop-blur transition-colors ${isDark ? 'border-white/10 bg-neutral-950/70' : 'border-neutral-200 bg-white/70'}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="/" className="cursor-pointer">
            <Image src="/logo.png" alt="Logo" width={120} height={40} className={`h-10 w-auto ${isDark ? 'invert' : ''}`} />
          </a>
          <nav className={`hidden gap-6 text-sm md:flex ${isDark ? 'text-white/80' : 'text-neutral-600'}`}>
            <a href="#listings" className={isDark ? 'hover:text-white' : 'hover:text-neutral-950'}>Listings</a>
            <a href="#about" className={isDark ? 'hover:text-white' : 'hover:text-neutral-950'}>About</a>
            <a href="#areas" className={isDark ? 'hover:text-white' : 'hover:text-neutral-950'}>Communities</a>
            <a href="#contact" className={isDark ? 'hover:text-white' : 'hover:text-neutral-950'}>Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDark(!isDark)}
              className={`rounded-lg p-2 transition-colors ${isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-neutral-100 hover:bg-neutral-200'}`}
              aria-label="Toggle dark mode"
            >
              {isDark ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            <a
              href="#contact"
              className="rounded-xl bg-yellow-400 px-4 py-2 text-sm font-semibold text-black hover:bg-yellow-500 transition-colors"
            >
              Inquire
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden min-h-[85vh] flex items-center">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/Background.png"
            alt="Hero background"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-neutral-950/50" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-32">
          <div className="max-w-4xl">
            <p className={`text-xs font-semibold tracking-[0.3em] uppercase ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>LUXURY REAL ESTATE</p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.1] md:text-7xl lg:text-8xl">
              PAHRUMP REALTOR
            </h1>
            <p className={`mt-6 text-xl md:text-2xl font-light ${isDark ? 'text-white/80' : 'text-neutral-700'}`}>
              MARCI METZGER - THE RIDGE REALTY GROUP
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#listings"
                className="group rounded-2xl bg-yellow-400 px-8 py-4 text-base font-semibold text-black hover:bg-yellow-500 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-400/20"
              >
                View Services
                <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#contact"
                className={`rounded-2xl border-2 px-8 py-4 text-base font-semibold transition-all duration-300 hover:scale-105 ${isDark ? 'border-white/20 text-white hover:bg-white/10 hover:border-white/40' : 'border-neutral-300 text-neutral-950 hover:bg-neutral-100'}`}
              >
                Schedule a Call
              </a>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-3">
              {[
                { num: "90+", label: "Clients Served" },
                { num: "$28.5M", label: "Sales Volume" },
                { num: "Top 5%", label: "Local Ranking" },
              ].map((s) => (
                <div key={s.label} className={`group rounded-3xl border p-6 transition-all duration-300 hover:scale-105 ${isDark ? 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20' : 'border-neutral-200 bg-white hover:bg-neutral-50 hover:border-neutral-300 hover:shadow-lg'}`}>
                  <div className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">{s.num}</div>
                  <div className={`mt-2 text-sm font-medium ${isDark ? 'text-white/70' : 'text-neutral-600'}`}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="listings" className="mx-auto max-w-7xl px-4 py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">Our Services</h2>
          <p className={`mt-4 text-lg ${isDark ? 'text-white/60' : 'text-neutral-600'}`}>
            Comprehensive real estate solutions tailored to your needs
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            { 
              id: 1, 
              src: '/list1.png',
              title: 'Top Residential Sales Last 5 Years',
              description: 'We helped nearly 90 clients in 2021, and closed 28.5 million in sales! Our team works hard everyday to grow and learn, so that we may continue to excel in our market.'
            },
            { 
              id: 2, 
              src: '/listing2.png',
              title: "Don't Just List it...",
              description: 'Get it SOLD! We exhaust every avenue to ensure our listings are at the fingertips of every possible buyer, getting you top dollar for your home.'
            },
            { 
              id: 3, 
              src: '/listing3.png',
              title: 'Guide to Buyers',
              description: 'Nobody knows the market like we do. Enjoy having a pro at your service. Market analysis, upgrades lists, contractors on speed dial, & more!'
            }
          ].map((listing) => (
            <article key={listing.id} className={`group overflow-hidden rounded-3xl border transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${isDark ? 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20' : 'border-neutral-200 bg-white hover:border-neutral-300 hover:shadow-neutral-200'}`}>
              <div className="relative overflow-hidden">
                <img
                  src={listing.src}
                  alt={listing.title}
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{listing.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-white/70' : 'text-neutral-600'}`}>{listing.description}</p>
                <a href="#contact" className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold transition-all ${isDark ? 'text-yellow-400 hover:text-yellow-300' : 'text-yellow-600 hover:text-yellow-700'}`}>
                  Learn More
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </article>
          ))}        
        </div>
      </section>

      <section className={`py-24 transition-colors ${isDark ? 'bg-gradient-to-b from-transparent via-white/[0.02] to-transparent' : 'bg-gradient-to-b from-white via-neutral-50 to-white'}`}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className={`text-sm font-semibold tracking-wider uppercase ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>START YOUR SEARCH</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold">Find Your Dream Home</h2>
            <p className={`mt-4 text-lg ${isDark ? 'text-white/60' : 'text-neutral-600'}`}>
              Search through our exclusive listings with advanced filters
            </p>
          </div>

          <div className={`rounded-[2.5rem] border-2 p-8 md:p-12 transition-all duration-500 hover:shadow-2xl ${isDark ? 'border-white/10 bg-white/5' : 'border-neutral-200 bg-white'}`}>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="space-y-2">
                <label className={`text-sm font-semibold ${isDark ? 'text-white/80' : 'text-neutral-700'}`}>Location</label>
                <select className={`w-full rounded-2xl border-2 p-4 text-base transition-all duration-300 focus:scale-[1.02] focus:outline-none ${isDark ? 'border-white/10 bg-black/30 text-white focus:border-yellow-400/50' : 'border-neutral-300 bg-white text-neutral-950 focus:border-yellow-600/50'}`}>
                  <option>Pahrump, NV</option>
                  <option>Las Vegas, NV</option>
                  <option>Henderson, NV</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className={`text-sm font-semibold ${isDark ? 'text-white/80' : 'text-neutral-700'}`}>Property Type</label>
                <select className={`w-full rounded-2xl border-2 p-4 text-base transition-all duration-300 focus:scale-[1.02] focus:outline-none ${isDark ? 'border-white/10 bg-black/30 text-white focus:border-yellow-400/50' : 'border-neutral-300 bg-white text-neutral-950 focus:border-yellow-600/50'}`}>
                  <option>Single Family</option>
                  <option>Condo</option>
                  <option>Townhouse</option>
                  <option>Land</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className={`text-sm font-semibold ${isDark ? 'text-white/80' : 'text-neutral-700'}`}>Price Range</label>
                <select className={`w-full rounded-2xl border-2 p-4 text-base transition-all duration-300 focus:scale-[1.02] focus:outline-none ${isDark ? 'border-white/10 bg-black/30 text-white focus:border-yellow-400/50' : 'border-neutral-300 bg-white text-neutral-950 focus:border-yellow-600/50'}`}>
                  <option>Any Price</option>
                  <option>$0 - $200k</option>
                  <option>$200k - $400k</option>
                  <option>$400k+</option>
                </select>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3 mt-6">
              <div className="space-y-2">
                <label className={`text-sm font-semibold ${isDark ? 'text-white/80' : 'text-neutral-700'}`}>Bedrooms</label>
                <select className={`w-full rounded-2xl border-2 p-4 text-base transition-all duration-300 focus:scale-[1.02] focus:outline-none ${isDark ? 'border-white/10 bg-black/30 text-white focus:border-yellow-400/50' : 'border-neutral-300 bg-white text-neutral-950 focus:border-yellow-600/50'}`}>
                  <option>Any</option>
                  <option>1+</option>
                  <option>2+</option>
                  <option>3+</option>
                  <option>4+</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className={`text-sm font-semibold ${isDark ? 'text-white/80' : 'text-neutral-700'}`}>Bathrooms</label>
                <select className={`w-full rounded-2xl border-2 p-4 text-base transition-all duration-300 focus:scale-[1.02] focus:outline-none ${isDark ? 'border-white/10 bg-black/30 text-white focus:border-yellow-400/50' : 'border-neutral-300 bg-white text-neutral-950 focus:border-yellow-600/50'}`}>
                  <option>Any</option>
                  <option>1+</option>
                  <option>2+</option>
                  <option>3+</option>
                </select>
              </div>

              <div className="flex items-end">
                <button className="w-full group rounded-2xl bg-yellow-400 px-8 py-4 text-base font-semibold text-black hover:bg-yellow-500 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-400/20">
                  Search Properties
                  <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className={`border-y transition-colors ${isDark ? 'border-white/10 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent' : 'border-neutral-200 bg-gradient-to-b from-white via-neutral-50 to-white'}`}>
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:grid-cols-2 md:items-center">
          <div className="order-2 md:order-1">
            <p className={`text-sm font-semibold tracking-wider uppercase ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>ABOUT US</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">Your Trusted Real Estate Partner</h2>
            <p className={`mt-6 text-lg leading-relaxed ${isDark ? 'text-white/80' : 'text-neutral-700'}`}>
              With years of experience in the Pahrump real estate market, Marci Metzger and The Ridge Realty Group are committed to providing exceptional service. We understand that buying or selling a home is one of life's most significant decisions, and we're here to guide you every step of the way.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Buy", "Sell", "Invest", "Relocate"].map((t) => (
                <span key={t} className={`rounded-full border-2 px-5 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 ${isDark ? 'border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/40' : 'border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-100 hover:border-neutral-400'}`}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2 relative group">
            <div className={`absolute inset-0 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity ${isDark ? 'bg-yellow-400' : 'bg-yellow-600'}`} />
            <div className={`relative overflow-hidden rounded-3xl border-2 transition-all duration-500 group-hover:scale-[1.02] ${isDark ? 'border-white/10' : 'border-neutral-200'}`}>
              <img src="/list1.png" alt="About" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section id="areas" className="mx-auto max-w-7xl px-4 py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">Why Choose Us</h2>
          <p className={`mt-4 text-lg ${isDark ? 'text-white/60' : 'text-neutral-600'}`}>
            Experience the difference of working with dedicated professionals
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            { icon: "📊", title: "Market Expertise", desc: "Deep knowledge of local market trends and property values" },
            { icon: "🤝", title: "Personalized Service", desc: "Tailored solutions that match your unique needs and goals" },
            { icon: "⚡", title: "Fast Results", desc: "Efficient processes that get you results without delays" }
          ].map((item, i) => (
            <div
              key={i}
              className={`group rounded-3xl border p-8 transition-all duration-500 hover:scale-105 hover:shadow-2xl ${isDark ? 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20' : 'border-neutral-200 bg-white hover:border-neutral-300 hover:shadow-neutral-200'}`}
            >
              <div className="text-5xl mb-4 transition-transform duration-500 group-hover:scale-110">{item.icon}</div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-white/70' : 'text-neutral-600'}`}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 py-24">
        <div className={`rounded-[2.5rem] border-2 p-8 md:p-16 transition-all duration-500 hover:shadow-2xl ${isDark ? 'border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02]' : 'border-neutral-200 bg-gradient-to-br from-white to-neutral-50'}`}>
          <div className="grid gap-12 md:grid-cols-2 md:items-start">
            <div>
              <p className={`text-sm font-semibold tracking-wider uppercase ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>GET IN TOUCH</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">Let's Connect</h2>
              <p className={`mt-6 text-lg ${isDark ? 'text-white/70' : 'text-neutral-600'}`}>
                Ready to make your real estate dreams a reality? Contact us today and let's discuss how we can help you achieve your goals.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`rounded-full p-3 ${isDark ? 'bg-white/10' : 'bg-neutral-100'}`}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className={isDark ? 'text-white/80' : 'text-neutral-700'}>info@marcimetzger.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`rounded-full p-3 ${isDark ? 'bg-white/10' : 'bg-neutral-100'}`}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span className={isDark ? 'text-white/80' : 'text-neutral-700'}>(775) 555-0123</span>
                </div>
              </div>
            </div>

            <form
              className="grid gap-4"
              onSubmit={(e: FormEvent<HTMLFormElement>) => {
                e.preventDefault();
                alert("Submitted (demo).");
              }}
              suppressHydrationWarning
              key="contact-form"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <input className={`rounded-2xl border-2 p-4 text-base transition-all duration-300 focus:scale-[1.02] focus:outline-none ${isDark ? 'border-white/10 bg-black/30 text-white placeholder:text-white/50 focus:border-yellow-400/50 focus:bg-black/40' : 'border-neutral-300 bg-white text-neutral-950 placeholder:text-neutral-400 focus:border-yellow-600/50 focus:bg-neutral-50'}`} placeholder="Full name" autoComplete="off" required />
                <input className={`rounded-2xl border-2 p-4 text-base transition-all duration-300 focus:scale-[1.02] focus:outline-none ${isDark ? 'border-white/10 bg-black/30 text-white placeholder:text-white/50 focus:border-yellow-400/50 focus:bg-black/40' : 'border-neutral-300 bg-white text-neutral-950 placeholder:text-neutral-400 focus:border-yellow-600/50 focus:bg-neutral-50'}`} placeholder="Email" type="email" autoComplete="off" required />
              </div>
              <input className={`rounded-2xl border-2 p-4 text-base transition-all duration-300 focus:scale-[1.02] focus:outline-none ${isDark ? 'border-white/10 bg-black/30 text-white placeholder:text-white/50 focus:border-yellow-400/50 focus:bg-black/40' : 'border-neutral-300 bg-white text-neutral-950 placeholder:text-neutral-400 focus:border-yellow-600/50 focus:bg-neutral-50'}`} placeholder="Phone (optional)" autoComplete="off" />
              <textarea className={`rounded-2xl border-2 p-4 text-base transition-all duration-300 focus:scale-[1.02] focus:outline-none resize-none ${isDark ? 'border-white/10 bg-black/30 text-white placeholder:text-white/50 focus:border-yellow-400/50 focus:bg-black/40' : 'border-neutral-300 bg-white text-neutral-950 placeholder:text-neutral-400 focus:border-yellow-600/50 focus:bg-neutral-50'}`} rows={5} placeholder="Message" autoComplete="off" required />
              <button className="group rounded-2xl bg-yellow-400 px-8 py-4 text-base font-semibold text-black hover:bg-yellow-500 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-400/20">
                Send Inquiry
                <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className={`py-16 border-y transition-colors ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-neutral-200 bg-neutral-50'}`}>
        <div className="mx-auto max-w-7xl px-4">
          <p className={`text-center text-sm font-semibold tracking-wider uppercase mb-12 ${isDark ? 'text-white/60' : 'text-neutral-500'}`}>
            Trusted Partners & Affiliations
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {[
              { name: "Ridge Realty", icon: "🏔️" },
              { name: "Equal Housing", icon: "⚖️" },
              { name: "Realtor®", icon: "🏠" },
              { name: "Pahrump Valley", icon: "🌄" }
            ].map((partner, i) => (
              <div
                key={i}
                className={`group flex flex-col items-center justify-center p-6 rounded-2xl transition-all duration-500 hover:scale-110 hover:shadow-xl ${isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-white hover:bg-neutral-50'}`}
              >
                <div className="text-5xl mb-3 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-125">
                  {partner.icon}
                </div>
                <p className={`text-xs font-semibold text-center ${isDark ? 'text-white/70' : 'text-neutral-600'}`}>
                  {partner.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className={`text-sm font-semibold tracking-wider uppercase ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>PORTFOLIO</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">Photo Gallery</h2>
          <p className={`mt-4 text-lg ${isDark ? 'text-white/60' : 'text-neutral-600'}`}>
            Explore our stunning collection of properties and beautiful spaces
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((photo, i) => (
            <div
              key={i}
              onClick={() => openLightbox(i)}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${
                i === 0 || i === 5 ? 'md:col-span-2 md:row-span-2' : ''
              } ${isDark ? 'bg-white/5' : 'bg-neutral-100'}`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                <span className={`text-xs font-semibold tracking-wider uppercase mb-2 ${isDark ? 'text-yellow-400' : 'text-yellow-300'}`}>
                  {photo.category}
                </span>
                <p className="text-white font-bold text-lg md:text-xl">{photo.title}</p>
                <div className="flex items-center gap-2 mt-3 text-white/90">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                  <span className="text-sm">Click to enlarge</span>
                </div>
              </div>

              <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md transition-all duration-500 ${
                isDark ? 'bg-white/10 text-white' : 'bg-black/10 text-black'
              } opacity-0 group-hover:opacity-100`}>
                View
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="group inline-flex items-center gap-2 rounded-2xl bg-yellow-400 px-8 py-4 text-base font-semibold text-black hover:bg-yellow-500 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-400/20">
            View All Properties
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </section>

      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-10 rounded-full bg-white/10 p-3 text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:rotate-90 hover:scale-110"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-6 z-10 rounded-full bg-white/10 p-4 text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:scale-110"
            aria-label="Previous"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-6 z-10 rounded-full bg-white/10 p-4 text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:scale-110"
            aria-label="Next"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div 
            className="relative max-h-[90vh] max-w-[90vw] animate-in zoom-in duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[currentImage].src}
              alt={galleryImages[currentImage].title}
              className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
            />
            
            <div className="absolute bottom-0 left-0 right-0 rounded-b-2xl bg-gradient-to-t from-black/90 to-transparent p-6">
              <span className="text-xs font-semibold tracking-wider uppercase text-yellow-400 mb-2 block">
                {galleryImages[currentImage].category}
              </span>
              <p className="text-white font-bold text-xl">{galleryImages[currentImage].title}</p>
              <p className="text-white/70 text-sm mt-2">
                {currentImage + 1} / {galleryImages.length}
              </p>
            </div>
          </div>
        </div>
      )}

      <footer className={`border-t py-12 transition-colors ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-neutral-200 bg-neutral-50'}`}>
        <div className={`mx-auto flex max-w-7xl flex-col gap-6 px-4 text-sm md:flex-row md:items-center md:justify-between ${isDark ? 'text-white/60' : 'text-neutral-500'}`}>
          <div>
            <p className="font-semibold">© 2026 Marci Metzger - The Ridge Realty Group</p>
            <p className="mt-1 text-xs">All rights reserved.</p>
          </div>
          <div className="flex gap-6">
            <a href="#listings" className={`transition-colors ${isDark ? 'hover:text-yellow-400' : 'hover:text-yellow-600'}`}>Services</a>
            <a href="#about" className={`transition-colors ${isDark ? 'hover:text-yellow-400' : 'hover:text-yellow-600'}`}>About</a>
            <a href="#contact" className={`transition-colors ${isDark ? 'hover:text-yellow-400' : 'hover:text-yellow-600'}`}>Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

