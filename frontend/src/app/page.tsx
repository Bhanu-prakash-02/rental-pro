"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, MapPin, Building, DollarSign, BedDouble, Calendar, 
  ArrowRight, ShieldCheck, Heart, User, Check, Sparkles, 
  HelpCircle, ChevronRight, FileText, Settings, HeartHandshake, CreditCard, ChevronLeft, ChevronRight as ChevronRightIcon
} from "lucide-react";
import { mockProperties, mockCities, mockBlogPosts, mockFAQs } from "./mockData";

const heroImages = [
  "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80", // Villa
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80", // Penthouse
  "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1600&q=80", // Beach Villa
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80"  // Marriage Hall
];

const categories = [
  { name: "Villas", icon: "🏡", count: 86, type: "VILLA" },
  { name: "Apartments", icon: "🏢", count: 142, type: "APARTMENT" },
  { name: "Studios", icon: "🎬", count: 34, type: "STUDIO" },
  { name: "Penthouses", icon: "🏙", count: 21, type: "PENTHOUSE" },
  { name: "Marriage Halls", icon: "💒", count: 18, type: "MARRIAGE_HALL" },
  { name: "Farm Houses", icon: "🌾", count: 25, type: "FARM_HOUSE" },
  { name: "Commercial", icon: "🏢", count: 52, type: "COMMERCIAL" }
];

export default function Homepage() {
  const [currentHero, setCurrentHero] = useState(0);
  const [searchParams, setSearchParams] = useState({
    city: "",
    type: "",
    budget: "",
    bedrooms: "",
    date: ""
  });
  
  // Carousel states
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Favorites state
  const [favorites, setFavorites] = useState<number[]>([]);
  
  // Latest properties load more state (simulation)
  const [latestList, setLatestList] = useState(mockProperties.slice(0, 4));
  const [loadingLatest, setLoadingLatest] = useState(false);
  const [showAllLatest, setShowAllLatest] = useState(false);

  // AI Recommendation simulation
  const [aiRecs, setAiRecs] = useState<any[]>([]);
  const [aiLoading, setAiLoading] = useState(false);

  // Stats Counters
  const [stats, setStats] = useState({ properties: 0, customers: 0, cities: 0 });

  useEffect(() => {
    // Stat count increase simulation
    const interval = setInterval(() => {
      setStats(prev => {
        const nextProps = prev.properties < 10000 ? prev.properties + 250 : 10000;
        const nextCust = prev.customers < 5000 ? prev.customers + 125 : 5000;
        const nextCities = prev.cities < 100 ? prev.cities + 3 : 100;
        if (nextProps === 10000 && nextCust === 5000 && nextCities === 100) {
          clearInterval(interval);
        }
        return { properties: nextProps, customers: nextCust, cities: nextCities };
      });
    }, 40);

    // Hero image slider rotation
    const imageTimer = setInterval(() => {
      setCurrentHero(prev => (prev + 1) % heroImages.length);
    }, 5000);

    // Load initial favorites from localStorage if any
    const savedFavs = localStorage.getItem("rentease_favs");
    if (savedFavs) {
      setFavorites(JSON.parse(savedFavs));
    }

    return () => {
      clearInterval(interval);
      clearInterval(imageTimer);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams(searchParams as any).toString();
    window.location.href = `/search?${query}`;
  };

  const toggleFavorite = (id: number) => {
    let nextFavs;
    if (favorites.includes(id)) {
      nextFavs = favorites.filter(fid => fid !== id);
    } else {
      nextFavs = [...favorites, id];
    }
    setFavorites(nextFavs);
    localStorage.setItem("rentease_favs", JSON.stringify(nextFavs));
  };

  const triggerAiRecommendations = () => {
    setAiLoading(true);
    setTimeout(() => {
      // Return 3 top rated properties as AI recomms
      setAiRecs(mockProperties.filter(p => p.rating >= 4.9).slice(0, 3));
      setAiLoading(false);
    }, 1500);
  };

  const handleLoadMoreLatest = () => {
    setLoadingLatest(true);
    setTimeout(() => {
      setLatestList(mockProperties);
      setLoadingLatest(false);
      setShowAllLatest(true);
    }, 1200);
  };

  const testimonials = [
    {
      name: "Rishabh Malhotra",
      role: "Tenant at Aura Villa",
      text: "RentEase Pro revolutionized my moving experience. Direct messaging with the owner and digital agreement generation made booking the Banjara Hills Villa an absolute dream.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
      rating: 5
    },
    {
      name: "Dr. Ananya Iyer",
      role: "Property Owner",
      text: "The owner analytics tools inside the dashboard are exceptional. I can track my monthly revenue stream and manage complex maintenance tickets with a single tap.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
      rating: 5
    }
  ];

  return (
    <div className="relative w-full">
      {/* 1. HERO SECTION WITH IMAGE SLIDER */}
      <section className="relative h-[95vh] w-full overflow-hidden flex items-center justify-center text-white px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentHero}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 z-0 bg-black/45"
          >
            <Image
              src={heroImages[currentHero]}
              alt="Luxury properties background"
              fill
              priority
              style={{ objectFit: "cover" }}
              className="opacity-70 mix-blend-overlay"
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-6 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-base"
          >
            <Sparkles className="h-4 w-4" /> Next-Generation Rental Portal
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-serif text-4xl md:text-7xl font-bold leading-tight"
          >
            Discover Luxury Rentals <br/>
            <span className="bg-gradient-to-r from-accent-base to-secondary-base bg-clip-text text-transparent">RentEase Pro</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-slate-200 text-sm md:text-lg max-w-xl"
          >
            Instant bookings for premium villas, penthouse suites, creative studio lofts, and elite marriage venues.
          </motion.p>

          {/* ADVANCED HERO SEARCH CONTROL */}
          <motion.form
            onSubmit={handleSearchSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="w-full max-w-4xl glass-card rounded-3xl p-6 text-slate-800 dark:text-slate-100 flex flex-col md:flex-row gap-4 mt-6 items-center shadow-2xl"
          >
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 flex-1 w-full text-left">
              {/* City */}
              <div className="flex flex-col gap-1 border-r border-slate-700/10 dark:border-white/10 pr-2">
                <label className="text-xs font-semibold text-primary-base dark:text-slate-400 flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> City
                </label>
                <input
                  type="text"
                  placeholder="Where to?"
                  value={searchParams.city}
                  onChange={(e) => setSearchParams({ ...searchParams, city: e.target.value })}
                  className="bg-transparent text-sm font-semibold focus:outline-none placeholder-slate-400 w-full"
                />
              </div>

              {/* Type */}
              <div className="flex flex-col gap-1 border-r border-slate-700/10 dark:border-white/10 pr-2">
                <label className="text-xs font-semibold text-primary-base dark:text-slate-400 flex items-center gap-1">
                  <Building className="h-3 w-3" /> Type
                </label>
                <select
                  value={searchParams.type}
                  onChange={(e) => setSearchParams({ ...searchParams, type: e.target.value })}
                  className="bg-transparent text-sm font-semibold focus:outline-none w-full"
                >
                  <option value="" className="text-slate-800">All Types</option>
                  <option value="VILLA" className="text-slate-800">Villa</option>
                  <option value="APARTMENT" className="text-slate-800">Apartment</option>
                  <option value="STUDIO" className="text-slate-800">Studio</option>
                  <option value="PENTHOUSE" className="text-slate-800">Penthouse</option>
                  <option value="MARRIAGE_HALL" className="text-slate-800">Marriage Hall</option>
                  <option value="FARM_HOUSE" className="text-slate-800">Farm House</option>
                  <option value="COMMERCIAL" className="text-slate-800">Commercial</option>
                </select>
              </div>

              {/* Budget */}
              <div className="flex flex-col gap-1 border-r border-slate-700/10 dark:border-white/10 pr-2">
                <label className="text-xs font-semibold text-primary-base dark:text-slate-400 flex items-center gap-1">
                  <DollarSign className="h-3 w-3" /> Max Rent
                </label>
                <input
                  type="number"
                  placeholder="Budget"
                  value={searchParams.budget}
                  onChange={(e) => setSearchParams({ ...searchParams, budget: e.target.value })}
                  className="bg-transparent text-sm font-semibold focus:outline-none placeholder-slate-400 w-full"
                />
              </div>

              {/* Bedrooms */}
              <div className="flex flex-col gap-1 border-r border-slate-700/10 dark:border-white/10 pr-2">
                <label className="text-xs font-semibold text-primary-base dark:text-slate-400 flex items-center gap-1">
                  <BedDouble className="h-3 w-3" /> Bedrooms
                </label>
                <input
                  type="number"
                  placeholder="Beds"
                  value={searchParams.bedrooms}
                  onChange={(e) => setSearchParams({ ...searchParams, bedrooms: e.target.value })}
                  className="bg-transparent text-sm font-semibold focus:outline-none placeholder-slate-400 w-full"
                />
              </div>

              {/* Date */}
              <div className="flex flex-col gap-1 pr-2">
                <label className="text-xs font-semibold text-primary-base dark:text-slate-400 flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> Move In
                </label>
                <input
                  type="date"
                  value={searchParams.date}
                  onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
                  className="bg-transparent text-sm font-semibold focus:outline-none placeholder-slate-400 w-full"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full md:w-auto bg-primary-base hover:bg-primary-base/80 text-white rounded-2xl px-6 py-4 flex items-center justify-center gap-2 font-bold shadow-lg shadow-primary-base/20 transition-all hover:scale-105"
            >
              <Search className="h-5 w-5" /> Search
            </button>
          </motion.form>

          {/* FLOATING STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-4xl mt-12 bg-black/30 backdrop-blur-md rounded-3xl p-6 border border-white/10 text-center">
            <div>
              <div className="text-2xl md:text-3xl font-extrabold text-accent-base">{stats.properties}+</div>
              <div className="text-xs font-medium text-slate-300 uppercase tracking-widest mt-1">Properties</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-extrabold text-secondary-base">{stats.customers}+</div>
              <div className="text-xs font-medium text-slate-300 uppercase tracking-widest mt-1">Happy Customers</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-extrabold text-primary-base">{stats.cities}+</div>
              <div className="text-xs font-medium text-slate-300 uppercase tracking-widest mt-1">Cities Listed</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-extrabold text-success-base">98%</div>
              <div className="text-xs font-medium text-slate-300 uppercase tracking-widest mt-1">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROPERTY CATEGORIES SECTION */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary-base uppercase tracking-widest">Browse Curated collections</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mt-2">Elite Property Categories</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              href={`/search?type=${cat.type}`}
              className="glass-card hover:border-primary-base/40 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group block"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
              <h3 className="font-semibold text-sm leading-tight">{cat.name}</h3>
              <span className="text-xs text-slate-400 mt-2 block">{cat.count} listings</span>
              <div className="mt-4 text-xs font-semibold text-primary-base flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Explore <ArrowRight className="h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AI RECOMMENDATION INTERACTION PANEL */}
      <section className="py-12 px-6 md:px-12 bg-gradient-to-r from-primary-base/5 to-secondary-base/5 dark:from-white/2 dark:to-white/5 border-y border-black/5 dark:border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="inline-flex items-center gap-1 bg-accent-base/10 text-accent-base text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
              <Sparkles className="h-3 w-3" /> Intelligent Search recommendation
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-bold mt-3">RentEase AI Matchmaker</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-2xl">
              Tell our algorithm what you love and get tailored recommendations matching your styling preferences and location metrics instantly.
            </p>
          </div>
          <button
            onClick={triggerAiRecommendations}
            disabled={aiLoading}
            className="rounded-xl bg-gradient-to-r from-primary-base to-secondary-base px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:shadow-primary-base/30 transition-all hover:scale-105 shrink-0 flex items-center gap-2"
          >
            {aiLoading ? "Consulting AI..." : "Get AI Recommendations"}
          </button>
        </div>

        {/* AI Results */}
        {aiRecs.length > 0 && (
          <div className="max-w-7xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {aiRecs.map((property) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card border-accent-base/30 rounded-2xl overflow-hidden shadow-xl"
              >
                <div className="relative h-48 w-full">
                  <Image src={property.image} alt={property.title} fill style={{ objectFit: "cover" }} />
                  <span className="absolute top-4 left-4 bg-accent-base text-slate-900 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5" /> AI Pick
                  </span>
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-lg">{property.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{property.location}</p>
                  <div className="flex justify-between items-center mt-4">
                    <span className="font-extrabold text-primary-base">${property.price} <span className="text-xs text-slate-400 font-normal">/ day</span></span>
                    <Link href={`/properties/${property.id}`} className="text-xs font-bold text-secondary-base hover:underline flex items-center gap-1">
                      Details <ChevronRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* 3. FEATURED PROPERTIES SECTION */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <span className="text-sm font-semibold text-secondary-base uppercase tracking-widest">Handpicked luxury spaces</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mt-2">Featured Premium Properties</h2>
          </div>
          <Link href="/search" className="text-sm font-bold text-primary-base hover:underline flex items-center gap-1">
            View all properties <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockProperties.slice(0, 3).map((property) => (
            <div
              key={property.id}
              className="glass-card rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Image Frame */}
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  style={{ objectFit: "cover" }}
                  className="group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Float badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-black/50 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {property.type}
                  </span>
                  {property.verified && (
                    <span className="bg-primary-base text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5" /> Verified
                    </span>
                  )}
                </div>

                {/* Favorite toggle */}
                <button
                  onClick={() => toggleFavorite(property.id)}
                  className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 dark:bg-black/20 dark:hover:bg-black/40 backdrop-blur-md rounded-full p-2.5 transition-colors text-white"
                  aria-label="Add to favorites"
                >
                  <Heart className={`h-4.5 w-4.5 ${favorites.includes(property.id) ? "fill-danger-base text-danger-base" : "text-white"}`} />
                </button>

                {/* Price block */}
                <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md rounded-xl px-4 py-2 text-white">
                  <span className="text-lg font-bold">${property.price}</span>
                  <span className="text-xs text-slate-300 font-normal"> / day</span>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-primary-base" /> {property.location}
                  </span>
                  <span className="bg-accent-base/10 text-accent-base text-xs font-bold px-2 py-0.5 rounded">
                    ★ {property.rating}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold group-hover:text-primary-base transition-colors line-clamp-1">
                  {property.title}
                </h3>

                <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                  {property.description}
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-3 gap-2 border-y border-black/5 dark:border-white/5 py-4 my-4 text-center">
                  <div>
                    <span className="text-xs text-slate-400 block uppercase tracking-wider">Bedrooms</span>
                    <span className="text-sm font-bold">{property.bedrooms} Bed</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block uppercase tracking-wider">Bathrooms</span>
                    <span className="text-sm font-bold">{property.bathrooms} Bath</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block uppercase tracking-wider">Area</span>
                    <span className="text-sm font-bold">{property.area} sqft</span>
                  </div>
                </div>

                <div className="flex justify-between items-center gap-3">
                  <Link
                    href={`/properties/${property.id}`}
                    className="flex-1 text-center bg-slate-900 hover:bg-slate-800 dark:bg-white/10 dark:hover:bg-white/20 text-white rounded-xl py-3 text-xs font-bold transition-colors"
                  >
                    View Details
                  </Link>
                  <Link
                    href={`/properties/${property.id}`}
                    className="flex-1 text-center bg-primary-base hover:bg-primary-base/80 text-white rounded-xl py-3 text-xs font-bold shadow-md shadow-primary-base/10 transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. LATEST PROPERTIES WITH SKELETON / LOADING SIMULATION */}
      <section className="py-24 px-6 md:px-12 bg-slate-100 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-primary-base uppercase tracking-widest">Real-time uploads</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mt-2">Latest Property Releases</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {latestList.map((p) => (
              <div key={p.id} className="glass-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                <div className="relative h-44 w-full">
                  <Image src={p.image} alt={p.title} fill style={{ objectFit: "cover" }} />
                </div>
                <div className="p-4">
                  <span className="text-xs text-primary-base font-bold">{p.type}</span>
                  <h4 className="font-bold text-sm leading-tight mt-1 line-clamp-1">{p.title}</h4>
                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-black/5 dark:border-white/5">
                    <span className="font-extrabold text-sm text-slate-800 dark:text-white">${p.price}/day</span>
                    <Link href={`/properties/${p.id}`} className="text-xs font-bold text-secondary-base flex items-center hover:underline">
                      Book <ChevronRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}

            {/* Skeleton Loading Blocks during fetch simulation */}
            {loadingLatest && Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="glass-card rounded-2xl overflow-hidden shadow-md animate-pulse">
                <div className="h-44 w-full bg-slate-300 dark:bg-slate-800"></div>
                <div className="p-4 flex flex-col gap-2">
                  <div className="h-4 w-12 bg-slate-300 dark:bg-slate-800 rounded"></div>
                  <div className="h-5 w-full bg-slate-300 dark:bg-slate-800 rounded"></div>
                  <div className="h-4 w-20 bg-slate-300 dark:bg-slate-800 rounded mt-2"></div>
                </div>
              </div>
            ))}
          </div>

          {!showAllLatest && (
            <div className="text-center mt-12">
              <button
                onClick={handleLoadMoreLatest}
                disabled={loadingLatest}
                className="rounded-xl border border-primary-base px-8 py-3 text-sm font-semibold text-primary-base hover:bg-primary-base hover:text-white transition-colors"
              >
                {loadingLatest ? "Loading Release Feed..." : "Load More Releases"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. POPULAR CITIES SECTION */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary-base uppercase tracking-widest">Global coverage</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mt-2">Most Popular Cities</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {mockCities.map((city, idx) => (
            <Link
              key={idx}
              href={`/search?city=${city.name}`}
              className="relative h-64 rounded-3xl overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-300 block"
            >
              <Image
                src={city.image}
                alt={city.name}
                fill
                style={{ objectFit: "cover" }}
                className="group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="font-serif text-2xl font-bold">{city.name}</h3>
                <div className="flex justify-between items-center text-xs text-slate-300 mt-1">
                  <span>{city.count} Active listings</span>
                  <span>Avg: ${city.avgRent}/day</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="py-24 px-6 md:px-12 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-base/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-base/10 rounded-full blur-3xl"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-sm font-semibold text-accent-base uppercase tracking-widest">Client Testimonials</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mt-2 mb-12">What Our Clients Say</h2>

          <div className="glass-card bg-white/5 border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative">
            <p className="text-lg md:text-2xl font-serif italic leading-relaxed text-slate-100">
              "{testimonials[activeTestimonial].text}"
            </p>
            
            <div className="flex items-center justify-center gap-4 mt-8">
              <div className="relative h-14 w-14 rounded-full overflow-hidden border-2 border-primary-base">
                <Image src={testimonials[activeTestimonial].image} alt={testimonials[activeTestimonial].name} fill style={{ objectFit: "cover" }} />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-base text-white">{testimonials[activeTestimonial].name}</h4>
                <p className="text-xs text-slate-400">{testimonials[activeTestimonial].role}</p>
              </div>
            </div>

            {/* Slider Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2.5 w-2.5 rounded-full transition-all ${idx === activeTestimonial ? "w-6 bg-accent-base" : "bg-white/30"}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. RECENT POSTS BLOG SECTION */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary-base uppercase tracking-widest">News & Guides</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mt-2">RentEase Resource Center</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockBlogPosts.map((blog) => (
            <div key={blog.id} className="glass-card rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 group">
              <div className="relative h-48 w-full overflow-hidden">
                <Image src={blog.image} alt={blog.title} fill style={{ objectFit: "cover" }} className="group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-6">
                <div className="flex gap-2 text-xs text-primary-base font-semibold mb-2">
                  <span>{blog.category}</span>
                  <span>•</span>
                  <span className="text-slate-400">{blog.date}</span>
                </div>
                <h3 className="font-bold text-lg leading-snug line-clamp-2 group-hover:text-primary-base transition-colors">{blog.title}</h3>
                <p className="text-xs text-slate-500 mt-2 line-clamp-3">{blog.summary}</p>
                <div className="mt-4 text-xs font-bold text-secondary-base hover:underline flex items-center gap-1 cursor-pointer">
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
