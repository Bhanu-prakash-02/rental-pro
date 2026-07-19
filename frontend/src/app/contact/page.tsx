"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, X } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Live support widget
  const [chatOpen, setChatOpen] = useState(false);
  const [chatLog, setChatLog] = useState<{ sender: string; text: string }[]>([
    { sender: "agent", text: "Hello! Welcome to RentEase Pro Live Support. How can we help you today?" }
  ]);
  const [chatInput, setChatInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleSupportSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput) return;

    setChatLog(prev => [...prev, { sender: "user", text: chatInput }]);
    const userQuery = chatInput;
    setChatInput("");

    setTimeout(() => {
      let replyText = "Our support team has been alerted. We will get back to you shortly!";
      if (userQuery.toLowerCase().includes("refund")) {
        replyText = "Refunds are processed back to your original payment method within 3-5 business days of cancellation approval.";
      } else if (userQuery.toLowerCase().includes("booking")) {
        replyText = "You can view, schedule, and confirm your bookings directly within your Tenant Dashboard.";
      }
      setChatLog(prev => [...prev, { sender: "agent", text: replyText }]);
    }, 1000);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
      <div className="text-center mb-16">
        <span className="text-sm font-semibold text-primary-base uppercase tracking-widest">Connect with us</span>
        <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2">Get in Touch</h1>
        <p className="text-slate-500 text-sm mt-3 max-w-lg mx-auto">
          Have an inquiry about premium property listings or need technical assistance? Let's connect.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="glass-card rounded-3xl p-8 shadow-xl flex flex-col gap-6">
          <h2 className="font-serif text-xl font-bold">Send Us a Message</h2>
          
          {submitted && (
            <div className="bg-success-base/10 text-success-base border border-success-base/20 rounded-2xl p-4 text-xs font-semibold">
              Thank you! Your message has been received. Our agents will respond to you within 24 hours.
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="jane@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Message Details</label>
              <textarea
                required
                rows={5}
                placeholder="What details are you inquiring about?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-base"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-primary-base hover:bg-primary-base/80 text-white rounded-xl py-3.5 text-xs font-bold transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              <Send className="h-4 w-4" /> Send Message
            </button>
          </form>
        </div>

        {/* Contact Info & Map */}
        <div className="flex flex-col gap-6">
          <div className="glass-card rounded-3xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-primary-base/10 rounded-xl text-primary-base shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Headquarters</h4>
                <p className="text-xs text-slate-500 mt-1">Jubilee Hills Rd 36, Hyderabad, TS, India</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-secondary-base/10 rounded-xl text-secondary-base shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Phone Line</h4>
                <p className="text-xs text-slate-500 mt-1">+91 40 4455 6677</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-accent-base/10 rounded-xl text-accent-base shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Support Email</h4>
                <p className="text-xs text-slate-500 mt-1">support@renteasepro.com</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-success-base/10 rounded-xl text-success-base shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Working Hours</h4>
                <p className="text-xs text-slate-500 mt-1">Mon - Fri: 9 AM - 6 PM</p>
              </div>
            </div>
          </div>

          {/* Interactive Map Iframe */}
          <div className="relative h-64 w-full rounded-3xl overflow-hidden border border-black/5 dark:border-white/5 shadow">
            <iframe
              src="https://maps.google.com/maps?q=Jubilee%20Hills,%20Hyderabad&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Headquarters Location Map"
            ></iframe>
          </div>
        </div>
      </div>

      {/* FLOATING CHAT BUTTON FOR CUSTOMER SUPPORT */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="bg-primary-base hover:bg-primary-base/80 text-white rounded-full p-4 shadow-2xl flex items-center justify-center transition-transform hover:scale-110"
        >
          {chatOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </button>

        {chatOpen && (
          <div className="absolute bottom-16 right-0 w-80 glass-card rounded-2xl overflow-hidden shadow-2xl border border-primary-base/10 flex flex-col h-96">
            <div className="bg-primary-base text-white px-4 py-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-success-base rounded-full animate-pulse"></div>
                <span className="font-bold text-xs">RentEase Live Support</span>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-white text-xs">✕</button>
            </div>

            <div className="flex-1 p-3 flex flex-col gap-2.5 overflow-y-auto no-scrollbar bg-slate-50 dark:bg-slate-900/40">
              {chatLog.map((msg, idx) => (
                <div
                  key={idx}
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "self-end bg-primary-base text-white"
                      : "self-start bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleSupportSend} className="border-t border-black/5 dark:border-white/10 p-2.5 bg-white dark:bg-slate-900/60 flex gap-2">
              <input
                type="text"
                placeholder="Ask support..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-xl px-3 py-1.5 text-xs focus:outline-none"
              />
              <button type="submit" className="bg-primary-base text-white p-2 rounded-xl">
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
