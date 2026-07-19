"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, MapPin, BedDouble, Bath, Square, SlidersHorizontal, Heart, ShieldCheck, Grid, List } from "lucide-react";
import { mockProperties, Property } from "../mockData";

function SearchContent() {
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [favorites, setFavorites] = useState<number[]>([]);

  // Filter States
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [maxPrice, setMaxPrice] = useState(20000);
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [furnishing, setFurnishing] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("popular");

  // Load params from url on init
  useEffect(() => {
    const urlCity = searchParams.get("city");
    if (urlCity) setCity(urlCity);

    const urlType = searchParams.get("type");
    if (urlType) setType(urlType);

    const urlBudget = searchParams.get("budget");
    if (urlBudget) setMaxPrice(Number(urlBudget));

    const urlBeds = searchParams.get("bedrooms");
    if (urlBeds) setBedrooms(urlBeds);

    // Favorites
    const savedFavs = localStorage.getItem("rentease_favs");
    if (savedFavs) {
      setFavorites(JSON.parse(savedFavs));
    }
  }, [searchParams]);

  const amenitiesOptions = ["Swimming Pool", "Garden", "Gym", "WiFi", "Air Conditioning", "Lift", "Security", "CCTV", "Furnished"];

  const toggleAmenity = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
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

  // Perform Local Search Filtering
  const filteredProperties = mockProperties.filter((property) => {
    // City match
    if (city && !property.city.toLowerCase().includes(city.toLowerCase()) && !property.location.toLowerCase().includes(city.toLowerCase())) {
      return false;
    }
    // Type match
    if (type && !property.type.toUpperCase().includes(type.toUpperCase())) {
      return false;
    }
    // Price match
    if (property.price > maxPrice) {
      return false;
    }
    // Bedrooms match
    if (bedrooms && property.bedrooms < Number(bedrooms)) {
      return false;
    }
    // Bathrooms match
    if (bathrooms && property.bathrooms < Number(bathrooms)) {
      return false;
    }
    // Furnishing match
    if (furnishing) {
      const descLower = property.description.toLowerCase();
      const match = furnishing.toLowerCase();
      if (match === "furnished" && !property.amenities.includes("Furnished")) return false;
      if (match === "semi furnished" && !property.amenities.includes("Semi Furnished")) return false;
      if (match === "unfurnished" && (property.amenities.includes("Furnished") || property.amenities.includes("Semi Furnished"))) return false;
    }
    // Amenities match
    for (const am of selectedAmenities) {
      if (!property.amenities.includes(am)) {
        return false;
      }
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === "price_asc") return a.price - b.price;
    if (sortBy === "price_desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return b.id - a.id; // default newest
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-black/5 dark:border-white/5 pb-6 md:flex-row md:items-center">
        <div>
          <h1 className="font-serif text-3xl font-bold">Explore Premium Rentals</h1>
          <p className="text-sm text-slate-500 mt-1">{filteredProperties.length} elite listings match your filter specifications</p>
        </div>
        <div className="flex items-center gap-4">
          {/* Grid/List Toggle */}
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-white dark:bg-slate-700 shadow text-primary-base" : "text-slate-400"}`}
            >
              <Grid className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-white dark:bg-slate-700 shadow text-primary-base" : "text-slate-400"}`}
            >
              <List className="h-4.5 w-4.5" />
            </button>
          </div>
          {/* Sorting */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none"
          >
            <option value="popular">Popularity</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* FILTERS PANEL */}
        <aside className="lg:col-span-1 flex flex-col gap-6">
          <div className="glass-card rounded-2xl p-6 sticky top-24">
            <div className="flex items-center gap-2 mb-6 text-primary-base">
              <SlidersHorizontal className="h-5 w-5" />
              <h2 className="font-bold text-base uppercase tracking-wider">Advanced Filters</h2>
            </div>

            {/* Keyword Location */}
            <div className="flex flex-col gap-2 mb-4">
              <label className="text-xs font-semibold text-slate-500">Location / City</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter location details..."
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 pl-10 text-sm focus:outline-none focus:ring-1 focus:ring-primary-base"
                />
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-3.5" />
              </div>
            </div>

            {/* Property Type */}
            <div className="flex flex-col gap-2 mb-4">
              <label className="text-xs font-semibold text-slate-500">Property Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary-base"
              >
                <option value="">All Types</option>
                <option value="VILLA">🏡 Villa</option>
                <option value="APARTMENT">🏢 Apartment</option>
                <option value="STUDIO">🎬 Studio Room</option>
                <option value="PENTHOUSE">🏙 Penthouse</option>
                <option value="MARRIAGE_HALL">💒 Marriage Hall</option>
                <option value="FARM_HOUSE">🌾 Farm House</option>
                <option value="COMMERCIAL">🏢 Commercial Space</option>
              </select>
            </div>

            {/* Price Slider */}
            <div className="flex flex-col gap-2 mb-4">
              <div className="flex justify-between items-center text-xs font-semibold text-slate-500">
                <span>Max Budget</span>
                <span className="text-primary-base">${maxPrice} / day</span>
              </div>
              <input
                type="range"
                min="1000"
                max="20000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary-base"
              />
            </div>

            {/* Bedrooms & Bathrooms */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-500">Beds</label>
                <input
                  type="number"
                  placeholder="Min"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2 text-sm focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-500">Baths</label>
                <input
                  type="number"
                  placeholder="Min"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2 text-sm focus:outline-none"
                />
              </div>
            </div>

            {/* Furnishing */}
            <div className="flex flex-col gap-2 mb-4">
              <label className="text-xs font-semibold text-slate-500">Furnishing</label>
              <select
                value={furnishing}
                onChange={(e) => setFurnishing(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
              >
                <option value="">Any Status</option>
                <option value="Furnished">Furnished</option>
                <option value="Semi Furnished">Semi Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </div>

            {/* Amenities Checkboxes */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-500">Amenities</label>
              <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-1">
                {amenitiesOptions.map((am) => (
                  <label key={am} className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedAmenities.includes(am)}
                      onChange={() => toggleAmenity(am)}
                      className="rounded border-slate-300 text-primary-base focus:ring-primary-base h-4 w-4"
                    />
                    <span>{am}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* PROPERTY LISTINGS */}
        <section className="lg:col-span-3">
          {filteredProperties.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center flex flex-col items-center justify-center gap-4">
              <span className="text-4xl">🔍</span>
              <h3 className="font-serif text-2xl font-bold">No Matching Listings</h3>
              <p className="text-sm text-slate-500 max-w-sm">
                Try widening your price range parameters, clearing chosen amenities filters, or searching a different city location.
              </p>
              <button
                onClick={() => {
                  setCity("");
                  setType("");
                  setMaxPrice(20000);
                  setBedrooms("");
                  setBathrooms("");
                  setFurnishing("");
                  setSelectedAmenities([]);
                }}
                className="rounded-xl bg-primary-base text-white px-6 py-2.5 text-sm font-semibold"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-col gap-6"}>
              {filteredProperties.map((property) => (
                <div
                  key={property.id}
                  className={`glass-card rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 ${
                    viewMode === "list" ? "flex flex-col md:flex-row h-auto md:h-64" : ""
                  }`}
                >
                  {/* Image Frame */}
                  <div className={`relative ${viewMode === "list" ? "h-64 md:h-full w-full md:w-80 shrink-0" : "h-48 w-full"}`}>
                    <Image src={property.image} alt={property.title} fill style={{ objectFit: "cover" }} />
                    <button
                      onClick={() => toggleFavorite(property.id)}
                      className="absolute top-3 right-3 bg-white/20 hover:bg-white/40 dark:bg-black/25 dark:hover:bg-black/45 backdrop-blur-md rounded-full p-2 text-white"
                    >
                      <Heart className={`h-4.5 w-4.5 ${favorites.includes(property.id) ? "fill-danger-base text-danger-base" : "text-white"}`} />
                    </button>
                    {property.verified && (
                      <span className="absolute top-3 left-3 bg-primary-base text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                        <ShieldCheck className="h-3 w-3" /> Verified
                      </span>
                    )}
                  </div>

                  {/* Metadata */}
                  <div className="p-5 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex justify-between items-center text-xs font-semibold text-slate-400 mb-1">
                        <span>{property.type}</span>
                        <span className="text-accent-base">★ {property.rating}</span>
                      </div>
                      <h3 className="font-serif font-bold text-lg line-clamp-1 hover:text-primary-base transition-colors">
                        <Link href={`/properties/${property.id}`}>{property.title}</Link>
                      </h3>
                      <p className="text-xs text-slate-500 mt-1.5 flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-primary-base shrink-0" /> {property.location}
                      </p>
                      {viewMode === "list" && (
                        <p className="text-xs text-slate-500 mt-3 line-clamp-2 leading-relaxed">
                          {property.description}
                        </p>
                      )}
                    </div>

                    <div>
                      {/* Specs */}
                      <div className="flex gap-4 text-xs font-medium text-slate-500 border-t border-black/5 dark:border-white/5 pt-3 mt-3">
                        <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5 text-primary-base" /> {property.bedrooms} Beds</span>
                        <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5 text-primary-base" /> {property.bathrooms} Baths</span>
                        <span className="flex items-center gap-1"><Square className="h-3.5 w-3.5 text-primary-base" /> {property.area} sqft</span>
                      </div>

                      <div className="flex justify-between items-center mt-4">
                        <span className="font-extrabold text-slate-800 dark:text-white">
                          ${property.price} <span className="text-xs font-normal text-slate-400">/ day</span>
                        </span>
                        <Link
                          href={`/properties/${property.id}`}
                          className="bg-primary-base hover:bg-primary-base/80 text-white rounded-xl px-4 py-2 text-xs font-bold transition-all hover:scale-105"
                        >
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-sm font-semibold animate-pulse text-slate-500">Initializing Search Space...</div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
