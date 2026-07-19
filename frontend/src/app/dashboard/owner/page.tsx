"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { 
  Building, DollarSign, Calendar, Wrench, ShieldAlert, 
  TrendingUp, Users, Check, X, ArrowUpRight, Plus, HelpCircle
} from "lucide-react";
import { mockProperties, Property } from "../../mockData";

export default function OwnerDashboard() {
  const [activeTab, setActiveTab] = useState<"analytics" | "properties" | "bookings" | "maintenance">("analytics");
  const [ownerProperties, setOwnerProperties] = useState<Property[]>([]);
  
  // Simulated stats
  const [stats] = useState({
    monthlyRevenue: 34200,
    occupancyRate: 85.5,
    activeBookings: 8,
    growthRate: 14.8
  });

  // Booking requests approval list
  const [bookingRequests, setBookingRequests] = useState<any[]>([
    { id: 101, tenantName: "John Carter", property: "Aura Luxury Villa", dates: "Aug 15 - Aug 20", totalAmount: 42500, status: "PENDING" },
    { id: 102, tenantName: "Sarah Connor", property: "Minimalist Loft Studio", dates: "Sep 01 - Sep 15", totalAmount: 27000, status: "PENDING" }
  ]);

  // Maintenance requests list
  const [maintenanceTickets, setMaintenanceTickets] = useState<any[]>([
    { id: 1, title: "AC Compressor Leakage", property: "Aura Luxury Modern Villa", priority: "HIGH", status: "IN_PROGRESS", tenant: "Sophia Loren" },
    { id: 2, title: "Leaking bathroom faucet", property: "Apex Corporate Headquarters", priority: "LOW", status: "PENDING", tenant: "John Smith" }
  ]);

  // Form states for new property
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newType, setNewType] = useState("VILLA");

  useEffect(() => {
    // Populate properties for Vance
    setOwnerProperties(mockProperties.filter(p => p.ownerName.includes("Vance") || p.ownerName.includes("Sterling")));
  }, []);

  const handleBookingRequest = (id: number, status: "CONFIRMED" | "CANCELLED") => {
    setBookingRequests(bookingRequests.map(r => r.id === id ? { ...r, status } : r));
    alert(`Booking request ${status.toLowerCase()} successfully.`);
  };

  const handleUpdateMaintenanceStatus = (id: number, status: string) => {
    setMaintenanceTickets(maintenanceTickets.map(t => t.id === id ? { ...t, status } : t));
    alert(`Maintenance ticket status updated to ${status}.`);
  };

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPrice || !newCity) return;

    const propertyObj: Property = {
      id: Date.now(),
      title: newTitle,
      description: "Custom owner added listing. Highly modern structure, furnished kitchen, smart automated features, built close to municipal transit links.",
      price: Number(newPrice),
      type: `🏡 ${newType.replace("_", " ")}`,
      location: newLocation || `${newCity}, India`,
      city: newCity,
      bedrooms: 3,
      bathrooms: 3,
      area: 2800,
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=400&q=80",
      gallery: ["https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=400&q=80"],
      amenities: ["WiFi", "Air Conditioning", "Parking", "Security", "Furnished"],
      ownerName: "Alexander Vance",
      ownerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      ownerPhone: "+91 98765 43210",
      verified: false,
      reviews: []
    };

    setOwnerProperties([propertyObj, ...ownerProperties]);
    setNewTitle("");
    setNewPrice("");
    setNewCity("");
    setNewLocation("");
    alert("New property listing created! Awaiting admin verification.");
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
      <div className="mb-10 flex flex-col md:flex-row justify-between gap-4 md:items-center">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold">Owner Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Manage listings, monitor monthly revenue, and approve booking schedules.</p>
        </div>
        <button
          onClick={() => setActiveTab("properties")}
          className="rounded-xl bg-gradient-to-r from-primary-base to-secondary-base px-6 py-3 text-xs font-bold text-white shadow-lg shadow-primary-base/20 hover:shadow-primary-base/40 flex items-center gap-1.5 self-start hover:scale-105 transition-all"
        >
          <Plus className="h-4 w-4" /> Add Property
        </button>
      </div>

      {/* Main Tabs Navigation */}
      <div className="flex bg-slate-100 dark:bg-slate-800/40 border border-black/5 dark:border-white/5 rounded-2xl p-1 mb-8 max-w-md">
        <button
          onClick={() => setActiveTab("analytics")}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${activeTab === "analytics" ? "bg-white dark:bg-slate-700 text-primary-base shadow" : "text-slate-500"}`}
        >
          Analytics & Graphs
        </button>
        <button
          onClick={() => setActiveTab("properties")}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${activeTab === "properties" ? "bg-white dark:bg-slate-700 text-primary-base shadow" : "text-slate-500"}`}
        >
          My Properties
        </button>
        <button
          onClick={() => setActiveTab("bookings")}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all relative ${activeTab === "bookings" ? "bg-white dark:bg-slate-700 text-primary-base shadow" : "text-slate-500"}`}
        >
          Requests
          {bookingRequests.filter(r => r.status === "PENDING").length > 0 && (
            <span className="absolute -top-1 -right-1 h-2 w-2 bg-danger-base rounded-full"></span>
          )}
        </button>
        <button
          onClick={() => setActiveTab("maintenance")}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${activeTab === "maintenance" ? "bg-white dark:bg-slate-700 text-primary-base shadow" : "text-slate-500"}`}
        >
          Tickets
        </button>
      </div>

      {/* TAB CONTENTS */}
      <div className="w-full">
        {/* TAB 1: ANALYTICS */}
        {activeTab === "analytics" && (
          <div className="flex flex-col gap-8">
            {/* Stats row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="glass-card rounded-2xl p-6 shadow-sm border border-black/5">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Revenue</span>
                  <DollarSign className="h-5 w-5 text-primary-base" />
                </div>
                <div className="text-2xl font-bold">${stats.monthlyRevenue}</div>
                <p className="text-[10px] text-success-base font-semibold mt-2 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> +{stats.growthRate}% Month over Month
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6 shadow-sm border border-black/5">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Occupancy</span>
                  <Building className="h-5 w-5 text-secondary-base" />
                </div>
                <div className="text-2xl font-bold">{stats.occupancyRate}%</div>
                <p className="text-[10px] text-slate-500 mt-2">Optimal target range: 80%</p>
              </div>

              <div className="glass-card rounded-2xl p-6 shadow-sm border border-black/5">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Active Leases</span>
                  <Calendar className="h-5 w-5 text-accent-base" />
                </div>
                <div className="text-2xl font-bold">{stats.activeBookings}</div>
                <p className="text-[10px] text-slate-500 mt-2">1 ending soon</p>
              </div>

              <div className="glass-card rounded-2xl p-6 shadow-sm border border-black/5">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Tenant Pool</span>
                  <Users className="h-5 w-5 text-success-base" />
                </div>
                <div className="text-2xl font-bold">14</div>
                <p className="text-[10px] text-success-base font-semibold mt-2">99% Rent Payment Score</p>
              </div>
            </div>

            {/* Custom Responsive SVG Chart for Premium Visuals */}
            <div className="glass-card rounded-3xl p-8 border border-black/5 dark:border-white/5">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-serif text-lg font-bold">Monthly Revenue Stream</h3>
                  <p className="text-xs text-slate-400">Total generated earnings in the last 6 months.</p>
                </div>
                <span className="text-xs font-bold text-primary-base bg-primary-base/10 px-3 py-1 rounded">2026 Yield</span>
              </div>

              {/* Chart SVG */}
              <div className="w-full h-64 relative">
                <svg viewBox="0 0 500 200" className="w-full h-full text-primary-base fill-none">
                  {/* Grid Lines */}
                  <line x1="50" y1="20" x2="480" y2="20" stroke="rgba(0,0,0,0.05)" strokeWidth="1" className="dark:stroke-white/5" />
                  <line x1="50" y1="70" x2="480" y2="70" stroke="rgba(0,0,0,0.05)" strokeWidth="1" className="dark:stroke-white/5" />
                  <line x1="50" y1="120" x2="480" y2="120" stroke="rgba(0,0,0,0.05)" strokeWidth="1" className="dark:stroke-white/5" />
                  <line x1="50" y1="170" x2="480" y2="170" stroke="rgba(0,0,0,0.08)" strokeWidth="1" className="dark:stroke-white/10" />

                  {/* Gradient Area */}
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(37, 99, 235)" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="rgb(37, 99, 235)" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Line path */}
                  <path
                    d="M 50,150 Q 120,110 190,130 T 330,60 T 480,40"
                    fill="none"
                    stroke="rgb(37, 99, 235)"
                    strokeWidth="3"
                  />

                  {/* Area fill path */}
                  <path
                    d="M 50,150 Q 120,110 190,130 T 330,60 T 480,40 L 480,170 L 50,170 Z"
                    fill="url(#chartGrad)"
                  />

                  {/* Nodes */}
                  <circle cx="50" cy="150" r="5" fill="rgb(37,99,235)" />
                  <circle cx="190" cy="130" r="5" fill="rgb(37,99,235)" />
                  <circle cx="330" cy="60" r="5" fill="rgb(37,99,235)" />
                  <circle cx="480" cy="40" r="5" fill="rgb(37,99,235)" />
                </svg>

                {/* X-axis labels */}
                <div className="flex justify-between text-[10px] text-slate-400 mt-2 px-10">
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MY PROPERTIES / ADD PROPERTY */}
        {activeTab === "properties" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Add property form */}
            <div className="lg:col-span-1">
              <div className="glass-card rounded-2xl p-6 sticky top-24">
                <h3 className="font-serif text-lg font-bold mb-4">Add New Property</h3>
                <form onSubmit={handleAddProperty} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Property Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Bay Villa"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Daily Rental Price ($)</label>
                    <input
                      type="number"
                      required
                      placeholder="Price per day"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">City</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Hyderabad"
                        value={newCity}
                        onChange={(e) => setNewCity(e.target.value)}
                        className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Type</label>
                      <select
                        value={newType}
                        onChange={(e) => setNewType(e.target.value)}
                        className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none font-semibold"
                      >
                        <option value="VILLA">Villa</option>
                        <option value="APARTMENT">Apartment</option>
                        <option value="STUDIO">Studio Room</option>
                        <option value="MARRIAGE_HALL">Marriage Hall</option>
                        <option value="FARM_HOUSE">Farm House</option>
                        <option value="COMMERCIAL">Commercial</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Address details</label>
                    <input
                      type="text"
                      placeholder="Jubilee Hills, TS"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-primary-base hover:bg-primary-base/80 text-white rounded-xl py-3 text-xs font-bold transition-all hover:scale-105"
                  >
                    Submit Property Proposal
                  </button>
                </form>
              </div>
            </div>

            {/* List properties */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <h3 className="font-serif text-xl font-bold">Your Active Properties</h3>
              {ownerProperties.map((p) => (
                <div key={p.id} className="glass-card rounded-2xl p-4 flex gap-4 shadow-sm">
                  <div className="relative h-24 w-36 rounded-xl overflow-hidden shrink-0">
                    <Image src={p.image} alt={p.title} fill style={{ objectFit: "cover" }} />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-sm leading-tight text-slate-800 dark:text-white">{p.title}</h4>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                          p.verified ? "bg-success-base/10 text-success-base" : "bg-accent-base/10 text-accent-base"
                        }`}>
                          {p.verified ? "Active Verified" : "Awaiting Verification"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{p.location}</p>
                    </div>
                    <div className="flex justify-between items-center text-xs border-t border-black/5 dark:border-white/5 pt-2 mt-2">
                      <span className="font-bold text-slate-700 dark:text-white">${p.price} / day</span>
                      <span className="text-[10px] text-slate-400">★ {p.rating} Rating</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: BOOKINGS APPROVALS */}
        {activeTab === "bookings" && (
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-2xl font-bold">Booking Approvals Request Queue</h2>
            {bookingRequests.length === 0 ? (
              <div className="glass-card rounded-2xl p-8 text-center text-xs text-slate-500">
                No pending request schedules.
              </div>
            ) : (
              bookingRequests.map((req) => (
                <div key={req.id} className="glass-card rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start gap-4">
                  <div>
                    <span className="text-[9px] font-bold text-primary-base uppercase tracking-wider">Tenant: {req.tenantName}</span>
                    <h3 className="font-serif text-lg font-bold mt-1">{req.property}</h3>
                    <p className="text-xs text-slate-500 mt-1">Booking Period: {req.dates}</p>
                  </div>
                  <div className="flex flex-col md:items-end gap-3 self-stretch md:self-auto">
                    <span className="font-extrabold text-slate-800 dark:text-white">${req.totalAmount}</span>
                    {req.status === "PENDING" ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleBookingRequest(req.id, "CANCELLED")}
                          className="border border-danger-base text-danger-base hover:bg-danger-base/10 px-4 py-2 rounded-xl text-xs font-bold transition-colors"
                        >
                          Decline
                        </button>
                        <button
                          onClick={() => handleBookingRequest(req.id, "CONFIRMED")}
                          className="bg-success-base hover:bg-success-base/80 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all"
                        >
                          Approve
                        </button>
                      </div>
                    ) : (
                      <span className={`text-xs font-bold ${req.status === "CONFIRMED" ? "text-success-base" : "text-danger-base"}`}>
                        {req.status}
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 4: MAINTENANCE TICKETS */}
        {activeTab === "maintenance" && (
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-2xl font-bold">Tenant Repair Tickets</h2>
            {maintenanceTickets.map((ticket) => (
              <div key={ticket.id} className="glass-card rounded-2xl p-6 flex flex-col md:flex-row justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      ticket.priority === "HIGH" ? "bg-red-500/10 text-danger-base" : "bg-slate-200 text-slate-500"
                    }`}>{ticket.priority} PRIORITY</span>
                    <span className="text-[10px] text-slate-400">Raised by: {ticket.tenant}</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-white">{ticket.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{ticket.property}</p>
                </div>
                <div className="flex items-center gap-2">
                  {ticket.status !== "RESOLVED" ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleUpdateMaintenanceStatus(ticket.id, "IN_PROGRESS")}
                        className="bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
                      >
                        Start Repair
                      </button>
                      <button
                        onClick={() => handleUpdateMaintenanceStatus(ticket.id, "RESOLVED")}
                        className="bg-success-base hover:bg-success-base/80 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
                      >
                        Resolve
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs font-bold text-success-base flex items-center gap-1">
                      ✓ RESOLVED
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
