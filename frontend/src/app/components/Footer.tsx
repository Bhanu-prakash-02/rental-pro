"use client";

import Link from "next/link";
import { Landmark, Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="border-t border-black/5 dark:border-white/10 bg-slate-900 text-slate-300 px-6 py-16 md:px-12">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Details */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 font-serif text-2xl font-bold tracking-wider text-white">
            <Landmark className="h-7 w-7 text-primary-base" />
            <span>RentEase <span className="font-sans text-xs font-semibold uppercase tracking-widest text-accent-base">Pro</span></span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            The smart rental ecosystem providing premium villas, commercial structures, penthouses, and events spaces with seamless digital contracts.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" className="p-2 bg-slate-800 hover:bg-primary-base rounded-full transition-colors text-white text-xs font-bold w-8 h-8 flex items-center justify-center">
              F
            </a>
            <a href="#" className="p-2 bg-slate-800 hover:bg-primary-base rounded-full transition-colors text-white text-xs font-bold w-8 h-8 flex items-center justify-center">
              T
            </a>
            <a href="#" className="p-2 bg-slate-800 hover:bg-primary-base rounded-full transition-colors text-white text-xs font-bold w-8 h-8 flex items-center justify-center">
              I
            </a>
            <a href="#" className="p-2 bg-slate-800 hover:bg-primary-base rounded-full transition-colors text-white text-xs font-bold w-8 h-8 flex items-center justify-center">
              L
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-lg">Services</h4>
          <ul className="flex flex-col gap-3 text-sm text-slate-400">
            <li><Link href="/search?type=VILLA" className="hover:text-primary-base transition-colors">Villas & Holiday Homes</Link></li>
            <li><Link href="/search?type=APARTMENT" className="hover:text-primary-base transition-colors">Luxury Apartments</Link></li>
            <li><Link href="/search?type=STUDIO" className="hover:text-primary-base transition-colors">Creative Studio Spaces</Link></li>
            <li><Link href="/search?type=MARRIAGE_HALL" className="hover:text-primary-base transition-colors">Marriage & Event Halls</Link></li>
            <li><Link href="/search?type=COMMERCIAL" className="hover:text-primary-base transition-colors">Commercial Workspace</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-lg">Contact Us</h4>
          <ul className="flex flex-col gap-3 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent-base shrink-0" />
              <span>Jubilee Hills Rd 36, Hyderabad, India</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-accent-base shrink-0" />
              <span>+91 40 4455 6677</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-accent-base shrink-0" />
              <span>support@renteasepro.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter subscription */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-semibold text-lg">Newsletter</h4>
          <p className="text-sm text-slate-400">Subscribe for high-end luxury listing drop notifications.</p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary-base flex-1"
            />
            <button type="submit" className="bg-primary-base text-white p-2.5 rounded-xl hover:bg-primary-base/80 transition-colors">
              <Send className="h-4 w-4" />
            </button>
          </form>
          {subscribed && <span className="text-xs text-success-base">Subscribed successfully!</span>}
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between text-xs text-slate-500 gap-4">
        <span>© 2026 RentEase Pro. Built by Antigravity IDE. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
          <a href="#" className="hover:underline">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
