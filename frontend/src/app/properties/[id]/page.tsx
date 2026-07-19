"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  MapPin, BedDouble, Bath, Square, ShieldCheck, Heart, 
  Calendar, MessageSquare, Star, ArrowLeft, School, HeartPulse, 
  Utensils, Train, Send, Sparkles, ChevronLeft, ChevronRight, Play
} from "lucide-react";
import { mockProperties, Property, Review } from "../../mockData";

export default function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const idStr = resolvedParams.id;
  const propertyId = Number(idStr);

  const [property, setProperty] = useState<Property | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  // Booking states
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [totalCost, setTotalCost] = useState(0);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Chat Drawer states
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ sender: string; text: string; time: string }[]>([]);
  const [newMsg, setNewMsg] = useState("");

  // Review states
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");

  // 360 viewer state (simulated by sliding value 0-360)
  const [viewerAngle, setViewerAngle] = useState(180);
  const [viewerActive, setViewerActive] = useState(false);

  // Video Tour state
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const found = mockProperties.find(p => p.id === propertyId);
    if (found) {
      setProperty(found);
      setReviewsList(found.reviews);
      
      // Check favorite
      const savedFavs = localStorage.getItem("rentease_favs");
      if (savedFavs) {
        const favsList = JSON.parse(savedFavs);
        setIsFavorite(favsList.includes(found.id));
      }
    }

    // Default chat greetings
    setChatMessages([
      { sender: "owner", text: "Hello! Thank you for expressing interest in this property. How can I help you?", time: "10:30 AM" }
    ]);
  }, [propertyId]);

  useEffect(() => {
    if (startDate && endDate && property) {
      const s = new Date(startDate);
      const e = new Date(endDate);
      const diffTime = Math.abs(e.getTime() - s.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setTotalCost(diffDays > 0 ? diffDays * property.price : 0);
    }
  }, [startDate, endDate, property]);

  if (!property) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-sm font-semibold animate-pulse text-slate-500">Retrieving Property Specifications...</div>
      </div>
    );
  }

  const handleFavoriteToggle = () => {
    const savedFavs = localStorage.getItem("rentease_favs");
    let favsList: number[] = savedFavs ? JSON.parse(savedFavs) : [];
    if (isFavorite) {
      favsList = favsList.filter(id => id !== property.id);
      setIsFavorite(false);
    } else {
      favsList.push(property.id);
      setIsFavorite(true);
    }
    localStorage.setItem("rentease_favs", JSON.stringify(favsList));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (startDate && endDate) {
      setBookingConfirmed(true);
      // Save to client bookings store
      const savedBookings = localStorage.getItem("rentease_bookings");
      const list = savedBookings ? JSON.parse(savedBookings) : [];
      list.push({
        id: Date.now(),
        propertyTitle: property.title,
        propertyImage: property.image,
        startDate,
        endDate,
        totalCost,
        status: "CONFIRMED"
      });
      localStorage.setItem("rentease_bookings", JSON.stringify(list));
    }
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMsg) return;

    const userMsg = { sender: "tenant", text: newMsg, time: "Just now" };
    setChatMessages(prev => [...prev, userMsg]);
    setNewMsg("");

    // Simulated reply
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        sender: "owner",
        text: `Thanks for asking. Let's schedule a call or virtual walkthrough details. I'm available tomorrow at 2 PM.`,
        time: "Just now"
      }]);
    }, 1200);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment) return;

    const reviewObj: Review = {
      id: Date.now(),
      userName: "Guest Tenant",
      userAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&bg=fff&q=80",
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString().split('T')[0]
    };

    setReviewsList([reviewObj, ...reviewsList]);
    setNewComment("");
  };

  // 360 degree rendering based on drag angle range
  // We offset the image crop position horizontally using dynamic clipPaths or gradients
  // to simulate looking around a modern luxury space.
  const get360OffsetStyle = () => {
    return {
      filter: `hue-rotate(${viewerAngle - 180}deg) contrast(1.05)`,
      transform: `scale(1.02) rotateY(${(viewerAngle - 180) / 10}deg)`,
      transition: "transform 0.1s ease"
    };
  };

  return (
    <div className="relative mx-auto max-w-7xl px-6 py-12 md:px-12">
      {/* Back button */}
      <Link href="/search" className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-primary-base mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Search Explorer
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* LEFT COLUMN: Media Galleries & Specs Details */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Title block */}
          <div className="flex justify-between items-start gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-primary-base/10 text-primary-base text-xs font-bold px-3 py-1 rounded-full">{property.type}</span>
                {property.verified && (
                  <span className="bg-success-base/10 text-success-base text-xs font-bold px-3 py-1 rounded-full flex items-center gap-0.5">
                    <ShieldCheck className="h-3.5 w-3.5" /> Verified Listing
                  </span>
                )}
              </div>
              <h1 className="font-serif text-3xl md:text-5xl font-bold">{property.title}</h1>
              <p className="text-sm text-slate-500 mt-2 flex items-center gap-1">
                <MapPin className="h-4 w-4 text-primary-base shrink-0" /> {property.location}
              </p>
            </div>
            
            {/* Action buttons */}
            <button
              onClick={handleFavoriteToggle}
              className="p-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-full transition-all hover:scale-105"
            >
              <Heart className={`h-5 w-5 ${isFavorite ? "fill-danger-base text-danger-base" : "text-slate-500"}`} />
            </button>
          </div>

          {/* MAIN MEDIA GALLERY SECTION */}
          <div className="flex flex-col gap-4">
            <div className="relative h-[32rem] w-full overflow-hidden rounded-3xl group shadow-lg">
              {viewerActive ? (
                // 360 VIEWER SIMULATION PANEL
                <div className="relative w-full h-full bg-slate-900 flex flex-col items-center justify-center select-none">
                  <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-accent-base" /> Simulated 360° Panorama
                  </div>
                  <div className="relative w-full h-[85%] overflow-hidden">
                    <Image
                      src={property.gallery[activeImage % property.gallery.length]}
                      alt="360 view panorama"
                      fill
                      className="opacity-90 transition-all cursor-ew-resize"
                      style={{ objectFit: "cover", ...get360OffsetStyle() }}
                    />
                  </div>
                  {/* Slider controls */}
                  <div className="absolute bottom-6 w-full max-w-sm px-6 flex flex-col gap-1.5 z-10 bg-black/60 backdrop-blur-md rounded-2xl py-3 border border-white/10">
                    <div className="flex justify-between text-[10px] uppercase font-bold text-slate-300">
                      <span>Drag Slider to Pan View</span>
                      <span>{viewerAngle}°</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="360"
                      value={viewerAngle}
                      onChange={(e) => setViewerAngle(Number(e.target.value))}
                      className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-accent-base"
                    />
                  </div>
                </div>
              ) : videoPlaying ? (
                // VIDEO TOUR PLAYER SIMULATION
                <div className="relative w-full h-full bg-black flex items-center justify-center">
                  <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    Video Walkthrough Tour
                  </div>
                  {/* Embedded demo tour video */}
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                    title="Property Tour Video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                  <button
                    onClick={() => setVideoPlaying(false)}
                    className="absolute top-4 right-4 bg-slate-900/80 text-white rounded-xl px-3 py-1 text-xs font-bold"
                  >
                    Close Video
                  </button>
                </div>
              ) : (
                // STANDARD GALLERY IMAGE DISPLAY
                <>
                  <Image
                    src={property.gallery[activeImage]}
                    alt={property.title}
                    fill
                    style={{ objectFit: "cover" }}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Next / Prev buttons */}
                  <button
                    onClick={() => setActiveImage(prev => (prev - 1 + property.gallery.length) % property.gallery.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/25 hover:bg-white/45 backdrop-blur-md rounded-full text-white"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={() => setActiveImage(prev => (prev + 1) % property.gallery.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/25 hover:bg-white/45 backdrop-blur-md rounded-full text-white"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail selector grid */}
            <div className="flex gap-4">
              {property.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setViewerActive(false);
                    setVideoPlaying(false);
                    setActiveImage(idx);
                  }}
                  className={`relative h-20 w-32 rounded-xl overflow-hidden border-2 transition-all ${
                    !viewerActive && !videoPlaying && activeImage === idx ? "border-primary-base scale-105" : "border-transparent"
                  }`}
                >
                  <Image src={img} alt="Property thumbnail" fill style={{ objectFit: "cover" }} />
                </button>
              ))}

              {/* 360 toggle btn */}
              <button
                onClick={() => {
                  setViewerActive(true);
                  setVideoPlaying(false);
                }}
                className={`relative h-20 w-32 rounded-xl overflow-hidden border-2 bg-slate-900 text-white font-bold text-xs uppercase flex flex-col items-center justify-center gap-1 transition-all ${
                  viewerActive ? "border-accent-base scale-105" : "border-transparent hover:bg-slate-800"
                }`}
              >
                <Sparkles className="h-4 w-4 text-accent-base" />
                <span>360° View</span>
              </button>

              {/* Video Tour toggle btn */}
              <button
                onClick={() => {
                  setVideoPlaying(true);
                  setViewerActive(false);
                }}
                className={`relative h-20 w-32 rounded-xl overflow-hidden border-2 bg-slate-900 text-white font-bold text-xs uppercase flex flex-col items-center justify-center gap-1 transition-all ${
                  videoPlaying ? "border-primary-base scale-105" : "border-transparent hover:bg-slate-800"
                }`}
              >
                <Play className="h-4 w-4 text-primary-base fill-primary-base" />
                <span>Video Tour</span>
              </button>
            </div>
          </div>

          {/* PROPERTY SPECS & DESCRIPTION */}
          <div className="glass-card rounded-3xl p-8 flex flex-col gap-6">
            <h2 className="font-serif text-2xl font-bold">Property Specifications</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 border border-black/5 dark:border-white/5">
                <span className="text-xs text-slate-400 block uppercase tracking-wider mb-1">Bedrooms</span>
                <span className="text-lg font-bold flex items-center justify-center gap-1.5"><BedDouble className="h-4 w-4 text-primary-base" /> {property.bedrooms} Beds</span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 border border-black/5 dark:border-white/5">
                <span className="text-xs text-slate-400 block uppercase tracking-wider mb-1">Bathrooms</span>
                <span className="text-lg font-bold flex items-center justify-center gap-1.5"><Bath className="h-4 w-4 text-primary-base" /> {property.bathrooms} Baths</span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 border border-black/5 dark:border-white/5">
                <span className="text-xs text-slate-400 block uppercase tracking-wider mb-1">Built Area</span>
                <span className="text-lg font-bold flex items-center justify-center gap-1.5"><Square className="h-4 w-4 text-primary-base" /> {property.area} sqft</span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 border border-black/5 dark:border-white/5">
                <span className="text-xs text-slate-400 block uppercase tracking-wider mb-1">Total Rating</span>
                <span className="text-lg font-bold flex items-center justify-center gap-1.5 text-accent-base">★ {property.rating} / 5</span>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold mb-2">Description</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-normal">{property.description}</p>
            </div>

            {/* Amenities */}
            <div>
              <h3 className="font-serif text-lg font-bold mb-4">Amenities Provided</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((am) => (
                  <div key={am} className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <div className="h-2 w-2 bg-primary-base rounded-full shrink-0"></div>
                    <span>{am}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* NEARBY PLACES MAP SECTION */}
          <div className="glass-card rounded-3xl p-8 flex flex-col gap-6">
            <div>
              <h2 className="font-serif text-2xl font-bold">Location & Map Coordinates</h2>
              <p className="text-xs text-slate-500 mt-1">Explore neighborhood amenities and transit terminals below.</p>
            </div>

            {/* Simulated interactive map canvas using OpenStreetMap iframe */}
            <div className="relative h-80 w-full overflow-hidden rounded-2xl border border-black/5 dark:border-white/5">
              <iframe
                src={`https://maps.google.com/maps?q=${encodeURIComponent(property.location)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Location Map"
              ></iframe>
            </div>

            {/* Neighborhood specs */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary-base/10 rounded-xl text-primary-base">
                  <School className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">Schools</span>
                  <span className="text-xs font-bold">Oakridge Int. (1.2 km)</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-danger-base/10 rounded-xl text-danger-base">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">Hospitals</span>
                  <span className="text-xs font-bold">Apollo Clinic (0.8 km)</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-accent-base/10 rounded-xl text-accent-base">
                  <Utensils className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">Restaurants</span>
                  <span className="text-xs font-bold">Zaza Bistro (0.4 km)</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-secondary-base/10 rounded-xl text-secondary-base">
                  <Train className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">Metro Stations</span>
                  <span className="text-xs font-bold">Jubilee Hills (1.5 km)</span>
                </div>
              </div>
            </div>
          </div>

          {/* REVIEWS & SUBMISSION SECTION */}
          <div className="glass-card rounded-3xl p-8 flex flex-col gap-6">
            <h2 className="font-serif text-2xl font-bold">Tenant Reviews & Comments</h2>

            {/* List of reviews */}
            <div className="flex flex-col gap-6">
              {reviewsList.length === 0 ? (
                <div className="text-center text-xs text-slate-500 py-6 border-b border-black/5 dark:border-white/5">
                  No verified reviews yet. Be the first to review this property!
                </div>
              ) : (
                reviewsList.map((rev) => (
                  <div key={rev.id} className="border-b border-black/5 dark:border-white/5 pb-6 last:border-0 last:pb-0 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 rounded-full overflow-hidden">
                          <Image src={rev.userAvatar} alt={rev.userName} fill style={{ objectFit: "cover" }} />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-slate-800 dark:text-white">{rev.userName}</h4>
                          <span className="text-[10px] text-slate-400">{rev.date}</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-accent-base">★ {rev.rating}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">{rev.comment}</p>
                    {rev.reply && (
                      <div className="ml-8 bg-slate-100 dark:bg-slate-800/60 border-l-2 border-primary-base rounded-r-xl p-3.5 text-xs text-slate-600 dark:text-slate-400 mt-2">
                        <span className="font-bold block mb-1 text-[10px] uppercase text-primary-base tracking-wider">Owner Reply:</span>
                        {rev.reply}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Submit review */}
            <form onSubmit={handleAddReview} className="border-t border-black/5 dark:border-white/5 pt-6 flex flex-col gap-4">
              <h3 className="font-bold text-sm">Write a Review</h3>
              
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-semibold">Select Rating:</span>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewRating(star)}
                      className={`text-lg transition-transform ${star <= newRating ? "text-accent-base scale-110" : "text-slate-300"}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                placeholder="Share your experience renting this space..."
                required
                rows={3}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-base"
              ></textarea>

              <button
                type="submit"
                className="self-end bg-slate-900 hover:bg-slate-800 dark:bg-white/10 dark:hover:bg-white/20 text-white rounded-xl px-6 py-2.5 text-xs font-bold transition-all hover:scale-105"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN: Booking widget, Owner specs */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          {/* BOOKING CALENDAR BAR */}
          <div className="glass-card rounded-3xl p-6 shadow-xl sticky top-24">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Renting Rate</span>
              <span className="text-2xl font-extrabold text-primary-base">${property.price} <span className="text-xs text-slate-400 font-normal">/ day</span></span>
            </div>

            {bookingConfirmed ? (
              <div className="bg-success-base/10 text-success-base border border-success-base/20 rounded-2xl p-6 text-center flex flex-col items-center gap-3">
                <span className="text-3xl">🎉</span>
                <h3 className="font-bold text-base">Booking Confirmed!</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Your reservation request was verified. Visit your Tenant Dashboard to sign agreements and initiate simulated payments.
                </p>
                <Link
                  href="/dashboard/tenant"
                  className="w-full bg-success-base text-white py-2.5 rounded-xl text-xs font-bold hover:bg-success-base/80 mt-2 block"
                >
                  Go to Tenant Dashboard
                </Link>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Move In Date</label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none"
                    />
                    <Calendar className="h-4 w-4 text-slate-400 absolute right-3 top-3.5 pointer-events-none" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Move Out Date</label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none"
                    />
                    <Calendar className="h-4 w-4 text-slate-400 absolute right-3 top-3.5 pointer-events-none" />
                  </div>
                </div>

                {totalCost > 0 && (
                  <div className="border-t border-black/5 dark:border-white/5 pt-4 my-2 flex justify-between items-center text-sm">
                    <span className="text-slate-400 font-medium">Estimated Booking Total</span>
                    <span className="font-extrabold text-slate-800 dark:text-white">${totalCost}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-primary-base hover:bg-primary-base/80 text-white rounded-xl py-3.5 text-xs font-bold shadow-lg shadow-primary-base/20 transition-all hover:scale-105"
                >
                  Book Property Instantly
                </button>
              </form>
            )}
          </div>

          {/* OWNER DETAILS & DIRECT CHAT TRIGGERS */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="font-serif text-base font-bold mb-4">Property Host</h3>

            <div className="flex items-center gap-4 mb-4">
              <div className="relative h-14 w-14 rounded-full overflow-hidden">
                <Image src={property.ownerAvatar} alt={property.ownerName} fill style={{ objectFit: "cover" }} />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white">{property.ownerName}</h4>
                <span className="text-xs text-slate-400">Professional Host</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => setChatOpen(true)}
                className="w-full border border-primary-base text-primary-base hover:bg-primary-base hover:text-white rounded-xl py-3 text-xs font-bold flex items-center justify-center gap-2 transition-all hover:scale-105"
              >
                <MessageSquare className="h-4 w-4" /> Chat with Owner
              </button>
              <button
                onClick={() => alert(`Call scheduled with ${property.ownerName}. Direct dial: ${property.ownerPhone}`)}
                className="w-full bg-slate-900 dark:bg-white/10 dark:hover:bg-white/20 text-white rounded-xl py-3 text-xs font-bold transition-all hover:scale-105"
              >
                Schedule Visit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CHAT WIDGET SLIDE DRAWER (PORTAL OVERLAY) */}
      {chatOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 glass-card rounded-3xl overflow-hidden shadow-2xl border border-primary-base/20 flex flex-col h-[28rem] animate-float">
          {/* Header */}
          <div className="bg-primary-base text-white px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="relative h-8 w-8 rounded-full overflow-hidden">
                <Image src={property.ownerAvatar} alt={property.ownerName} fill style={{ objectFit: "cover" }} />
              </div>
              <div>
                <h4 className="font-bold text-xs">{property.ownerName}</h4>
                <span className="text-[9px] text-slate-200">Online</span>
              </div>
            </div>
            <button onClick={() => setChatOpen(false)} className="text-white hover:text-slate-200 text-xs font-bold">
              ✕
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 p-4 flex flex-col gap-3 overflow-y-auto no-scrollbar bg-slate-50 dark:bg-slate-900/60">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[75%] rounded-2xl px-4 py-2 text-xs flex flex-col gap-0.5 ${
                  msg.sender === "tenant"
                    ? "self-end bg-primary-base text-white"
                    : "self-start bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                }`}
              >
                <span>{msg.text}</span>
                <span className={`text-[8px] self-end ${msg.sender === "tenant" ? "text-white/70" : "text-slate-400"}`}>
                  {msg.time}
                </span>
              </div>
            ))}
          </div>

          {/* Chat Form */}
          <form onSubmit={handleSendChat} className="border-t border-black/5 dark:border-white/10 p-3 bg-white dark:bg-slate-850 flex gap-2">
            <input
              type="text"
              placeholder="Write a message..."
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
              className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2 text-xs focus:outline-none"
            />
            <button type="submit" className="bg-primary-base text-white p-2.5 rounded-xl hover:bg-primary-base/80">
              <Send className="h-4.5 w-4.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
