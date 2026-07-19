"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Heart, Calendar, CreditCard, FileText, Wrench, Send, 
  MapPin, ShieldCheck, CheckCircle2, Hourglass, Trash2, ArrowUpRight
} from "lucide-react";
import { mockProperties, Property } from "../../mockData";

export default function TenantDashboard() {
  const [favoritesList, setFavoritesList] = useState<Property[]>([]);
  const [bookingsList, setBookingsList] = useState<any[]>([]);
  const [maintenanceTickets, setMaintenanceTickets] = useState<any[]>([
    { id: 1, title: "AC Compressor Leakage", property: "Aura Luxury Modern Villa", priority: "HIGH", status: "IN_PROGRESS", date: "2026-07-15" },
    { id: 2, title: "Balcony Light Fixture", property: "Urban Skyline Penthouse", priority: "LOW", status: "RESOLVED", date: "2026-07-02" }
  ]);

  // Form states for new ticket
  const [newTicketTitle, setNewTicketTitle] = useState("");
  const [newTicketDesc, setNewTicketDesc] = useState("");
  const [newTicketPriority, setNewTicketPriority] = useState("MEDIUM");
  const [newTicketProp, setNewTicketProp] = useState("");

  const [activeTab, setActiveTab] = useState<"bookings" | "favorites" | "payments" | "agreements" | "maintenance">("bookings");

  useEffect(() => {
    // Load favorites
    const savedFavs = localStorage.getItem("rentease_favs");
    if (savedFavs) {
      const ids: number[] = JSON.parse(savedFavs);
      setFavoritesList(mockProperties.filter(p => ids.includes(p.id)));
    }

    // Load bookings
    const savedBookings = localStorage.getItem("rentease_bookings");
    if (savedBookings) {
      setBookingsList(JSON.parse(savedBookings));
    } else {
      // Default mock booking
      const defaultBooking = [
        {
          id: 501,
          propertyTitle: "Aura Luxury Villa",
          propertyImage: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=400&q=80",
          startDate: "2026-08-01",
          endDate: "2026-08-10",
          totalCost: 76500,
          status: "CONFIRMED"
        }
      ];
      setBookingsList(defaultBooking);
      localStorage.setItem("rentease_bookings", JSON.stringify(defaultBooking));
    }
  }, []);

  const handleRemoveFavorite = (id: number) => {
    const nextList = favoritesList.filter(p => p.id !== id);
    setFavoritesList(nextList);
    localStorage.setItem("rentease_favs", JSON.stringify(nextList.map(p => p.id)));
  };

  const handleRaiseTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketTitle || !newTicketProp) return;

    const newTicket = {
      id: Date.now(),
      title: newTicketTitle,
      property: newTicketProp,
      priority: newTicketPriority,
      status: "PENDING",
      date: new Date().toISOString().split('T')[0]
    };

    setMaintenanceTickets([newTicket, ...maintenanceTickets]);
    setNewTicketTitle("");
    setNewTicketDesc("");
    setNewTicketProp("");
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
      <div className="mb-10">
        <h1 className="font-serif text-3xl md:text-4xl font-bold">Tenant Portal</h1>
        <p className="text-sm text-slate-500 mt-1">Manage reservations, digital leases, billing invoices, and maintenance tickets.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-1">
          <div className="glass-card rounded-2xl p-4 flex flex-col gap-2 sticky top-24">
            <button
              onClick={() => setActiveTab("bookings")}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "bookings" ? "bg-primary-base text-white shadow-md shadow-primary-base/10" : "hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Calendar className="h-4 w-4" /> Bookings & Schedules
            </button>
            <button
              onClick={() => setActiveTab("favorites")}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "favorites" ? "bg-primary-base text-white shadow-md shadow-primary-base/10" : "hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Heart className="h-4 w-4" /> Favorites List
            </button>
            <button
              onClick={() => setActiveTab("payments")}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "payments" ? "bg-primary-base text-white shadow-md shadow-primary-base/10" : "hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <CreditCard className="h-4 w-4" /> Payment Ledger
            </button>
            <button
              onClick={() => setActiveTab("agreements")}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "agreements" ? "bg-primary-base text-white shadow-md shadow-primary-base/10" : "hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <FileText className="h-4 w-4" /> Signed Agreements
            </button>
            <button
              onClick={() => setActiveTab("maintenance")}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "maintenance" ? "bg-primary-base text-white shadow-md shadow-primary-base/10" : "hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Wrench className="h-4 w-4" /> Repairs & Maintenance
            </button>
          </div>
        </aside>

        {/* Tab Contents */}
        <section className="lg:col-span-3">
          {/* TAB 1: BOOKINGS */}
          {activeTab === "bookings" && (
            <div className="flex flex-col gap-6">
              <h2 className="font-serif text-2xl font-bold">Your Bookings</h2>
              {bookingsList.length === 0 ? (
                <div className="glass-card rounded-2xl p-8 text-center text-xs text-slate-500">
                  No active reservations. Start browsing properties in search to book.
                </div>
              ) : (
                bookingsList.map((booking) => (
                  <div key={booking.id} className="glass-card rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-sm hover:shadow">
                    <div className="relative h-44 md:h-auto w-full md:w-56 shrink-0">
                      <Image src={booking.propertyImage} alt={booking.propertyTitle} fill style={{ objectFit: "cover" }} />
                    </div>
                    <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <h3 className="font-serif text-lg font-bold">{booking.propertyTitle}</h3>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            booking.status === "CONFIRMED" ? "bg-success-base/10 text-success-base" : "bg-accent-base/10 text-accent-base"
                          }`}>{booking.status}</span>
                        </div>
                        <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-2">
                          <Calendar className="h-3.5 w-3.5 text-primary-base" /> Move In: {booking.startDate} • Move Out: {booking.endDate}
                        </p>
                      </div>
                      <div className="flex justify-between items-center border-t border-black/5 dark:border-white/5 pt-4 mt-2">
                        <span className="text-xs text-slate-400 font-medium">Total Cost: <span className="font-extrabold text-sm text-slate-800 dark:text-white">${booking.totalCost}</span></span>
                        <div className="flex gap-2">
                          <button onClick={() => alert("Digital agreement signature generated successfully.")} className="bg-slate-900 hover:bg-slate-800 dark:bg-white/10 dark:hover:bg-white/20 text-white rounded-xl px-4 py-2 text-xs font-bold">
                            Sign Lease
                          </button>
                          <button onClick={() => alert("Simulation Payment portal initiated.")} className="bg-primary-base hover:bg-primary-base/80 text-white rounded-xl px-4 py-2 text-xs font-bold">
                            Pay Rent
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 2: FAVORITES */}
          {activeTab === "favorites" && (
            <div className="flex flex-col gap-6">
              <h2 className="font-serif text-2xl font-bold">Saved Favorites</h2>
              {favoritesList.length === 0 ? (
                <div className="glass-card rounded-2xl p-8 text-center text-xs text-slate-500">
                  No properties saved to favorites yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {favoritesList.map((p) => (
                    <div key={p.id} className="glass-card rounded-2xl overflow-hidden shadow-sm hover:shadow relative">
                      <div className="relative h-44 w-full">
                        <Image src={p.image} alt={p.title} fill style={{ objectFit: "cover" }} />
                        <button
                          onClick={() => handleRemoveFavorite(p.id)}
                          className="absolute top-3 right-3 bg-red-500/20 hover:bg-red-500/40 text-danger-base rounded-full p-2"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="p-4">
                        <h3 className="font-serif font-bold text-base line-clamp-1">{p.title}</h3>
                        <p className="text-xs text-slate-400 mt-1 flex items-center gap-1"><MapPin className="h-3 w-3" /> {p.location}</p>
                        <div className="flex justify-between items-center mt-4">
                          <span className="font-bold text-slate-800 dark:text-white">${p.price}/day</span>
                          <Link href={`/properties/${p.id}`} className="bg-primary-base text-white rounded-xl px-4.5 py-1.5 text-xs font-bold">
                            Book
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: PAYMENTS */}
          {activeTab === "payments" && (
            <div className="flex flex-col gap-6">
              <h2 className="font-serif text-2xl font-bold">Payment History</h2>
              <div className="glass-card rounded-2xl overflow-hidden border border-black/5 dark:border-white/5">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800 text-slate-500 border-b border-black/5 dark:border-white/5 font-bold uppercase tracking-wider">
                      <th className="px-6 py-4">Transaction ID</th>
                      <th className="px-6 py-4">Property</th>
                      <th className="px-6 py-4">Amount Paid</th>
                      <th className="px-6 py-4">Payment Method</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-black/5 dark:border-white/5">
                      <td className="px-6 py-4 font-mono font-bold">TXN_781192</td>
                      <td className="px-6 py-4 font-medium">Aura Luxury Villa</td>
                      <td className="px-6 py-4 font-extrabold text-slate-800 dark:text-white">$76,500</td>
                      <td className="px-6 py-4">Credit Card (Stripe)</td>
                      <td className="px-6 py-4 text-success-base font-bold flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> PAID</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-mono font-bold">TXN_220912</td>
                      <td className="px-6 py-4 font-medium">Urban Skyline Penthouse</td>
                      <td className="px-6 py-4 font-extrabold text-slate-800 dark:text-white">$18,600</td>
                      <td className="px-6 py-4">Razorpay (UPI)</td>
                      <td className="px-6 py-4 text-success-base font-bold flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> PAID</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: AGREEMENTS */}
          {activeTab === "agreements" && (
            <div className="flex flex-col gap-6">
              <h2 className="font-serif text-2xl font-bold">Lease Agreements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card rounded-2xl p-6 flex flex-col justify-between h-44">
                  <div>
                    <h3 className="font-serif font-bold text-lg">Aura Villa Tenancy Agreement</h3>
                    <p className="text-xs text-slate-400 mt-1">Status: Digitally Signed by Tenant & Owner</p>
                  </div>
                  <div className="flex justify-between items-center border-t border-black/5 dark:border-white/5 pt-4 mt-4">
                    <span className="text-[10px] font-bold text-slate-400">Term: Aug 2026 - Aug 2027</span>
                    <button onClick={() => alert("Downloading simulated agreement document...")} className="text-xs font-bold text-primary-base flex items-center gap-1 hover:underline">
                      Download PDF <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: MAINTENANCE */}
          {activeTab === "maintenance" && (
            <div className="flex flex-col gap-8">
              <div className="flex justify-between items-center">
                <h2 className="font-serif text-2xl font-bold">Repairs & Maintenance</h2>
              </div>

              {/* Raise New Ticket */}
              <div className="glass-card rounded-3xl p-6 shadow-sm border border-black/5 dark:border-white/5">
                <h3 className="font-bold text-sm mb-4">Raise a Support Ticket</h3>
                <form onSubmit={handleRaiseTicket} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Issue: e.g. Kitchen sink clogging"
                    value={newTicketTitle}
                    onChange={(e) => setNewTicketTitle(e.target.value)}
                    className="bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none"
                  />
                  <select
                    value={newTicketProp}
                    onChange={(e) => setNewTicketProp(e.target.value)}
                    required
                    className="bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none font-semibold"
                  >
                    <option value="">Select Property</option>
                    <option value="Aura Luxury Modern Villa">Aura Luxury Modern Villa</option>
                    <option value="Urban Skyline Penthouse">Urban Skyline Penthouse</option>
                  </select>
                  <select
                    value={newTicketPriority}
                    onChange={(e) => setNewTicketPriority(e.target.value)}
                    className="bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none font-semibold"
                  >
                    <option value="LOW">Low priority</option>
                    <option value="MEDIUM">Medium priority</option>
                    <option value="HIGH">High priority</option>
                    <option value="URGENT">Urgent priority</option>
                  </select>
                  <button
                    type="submit"
                    className="md:col-span-3 bg-slate-900 hover:bg-slate-800 dark:bg-white/10 dark:hover:bg-white/20 text-white rounded-xl py-2.5 text-xs font-bold transition-all"
                  >
                    Submit Repair Ticket
                  </button>
                </form>
              </div>

              {/* Tickets list */}
              <div className="flex flex-col gap-4">
                {maintenanceTickets.map((t) => (
                  <div key={t.id} className="glass-card rounded-2xl p-6 flex flex-col md:flex-row justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                          t.priority === "HIGH" ? "bg-red-500/10 text-danger-base" : "bg-slate-200 text-slate-500"
                        }`}>{t.priority} PRIORITY</span>
                        <span className="text-[10px] text-slate-400 font-semibold">{t.date}</span>
                      </div>
                      <h4 className="font-bold text-sm text-slate-800 dark:text-white">{t.title}</h4>
                      <p className="text-xs text-slate-500 mt-1">{t.property}</p>
                    </div>
                    <div className="flex items-center">
                      <span className={`text-xs font-bold flex items-center gap-1.5 ${
                        t.status === "RESOLVED" ? "text-success-base" : "text-accent-base"
                      }`}>
                        {t.status === "RESOLVED" ? <CheckCircle2 className="h-4 w-4" /> : <Hourglass className="h-4 w-4 animate-spin-slow" />}
                        {t.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
