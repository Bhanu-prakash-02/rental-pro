"use client";

import { useState } from "react";
import { HelpCircle, ChevronDown, Sparkles } from "lucide-react";
import { mockFAQs } from "../mockData";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    if (openIndex === id) {
      setOpenIndex(null);
    } else {
      setOpenIndex(id);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 md:px-12 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-primary-base/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-secondary-base/5 rounded-full blur-3xl"></div>

      <div className="text-center mb-16 relative z-10">
        <span className="inline-flex items-center gap-1 bg-primary-base/10 text-primary-base text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
          <HelpCircle className="h-3.5 w-3.5" /> Frequently Asked Questions
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-bold">Answers to Your Queries</h1>
        <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto">
          Need details regarding bookings, payments, refunds, verified list criteria or maintenance ticket logs? Check our support resources.
        </p>
      </div>

      <div className="flex flex-col gap-4 relative z-10">
        {mockFAQs.map((faq) => {
          const isOpen = openIndex === faq.id;
          return (
            <div
              key={faq.id}
              className="glass-card rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-350 border border-black/5 dark:border-white/5"
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-bold text-sm md:text-base text-slate-800 dark:text-white hover:text-primary-base transition-colors focus:outline-none"
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-primary-base shrink-0">Q{faq.id}.</span>
                  <span>{faq.question}</span>
                </span>
                <ChevronDown
                  className={`h-4.5 w-4.5 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-185 text-primary-base" : ""}`}
                />
              </button>

              {/* Accordion slide animation */}
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  isOpen ? "max-h-96 opacity-100 border-t border-black/5 dark:border-white/5" : "max-h-0 opacity-0 pointer-events-none"
                }`}
              >
                <div className="px-6 py-5 text-xs md:text-sm text-slate-500 leading-relaxed font-normal bg-slate-50/50 dark:bg-slate-900/10">
                  {faq.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
