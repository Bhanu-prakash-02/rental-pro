"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Sun, Moon, User as UserIcon, LogOut, Menu, X, Landmark, Compass } from "lucide-react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState<{ username: string; role: string } | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check dark mode
    if (document.documentElement.classList.contains("dark")) {
      setDarkMode(true);
    }

    // Load mock user from localStorage
    const savedUser = localStorage.getItem("rentease_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("rentease_user");
    localStorage.removeItem("rentease_token");
    setUser(null);
    window.location.href = "/";
  };

  return (
    <nav className="glass sticky top-0 z-50 w-full border-b border-white/20 px-6 py-4 transition-all md:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-serif text-2xl font-bold tracking-wider text-primary-base dark:text-white">
          <Landmark className="h-7 w-7 text-secondary-base" />
          <span>RentEase <span className="font-sans text-xs font-semibold uppercase tracking-widest text-accent-base">Pro</span></span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/search" className="text-sm font-medium hover:text-primary-base transition-colors flex items-center gap-1">
            <Compass className="h-4 w-4" /> Explore
          </Link>
          <Link href="/faq" className="text-sm font-medium hover:text-primary-base transition-colors">FAQs</Link>
          <Link href="/contact" className="text-sm font-medium hover:text-primary-base transition-colors">Contact</Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="h-5 w-5 text-accent-base" /> : <Moon className="h-5 w-5 text-secondary-base" />}
          </button>

          {/* User Section */}
          {user ? (
            <div className="flex items-center gap-4">
              <Link
                href={`/dashboard/${user.role.toLowerCase()}`}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-base to-secondary-base px-4 py-2 text-sm font-medium text-white shadow-lg hover:shadow-primary-base/20 transition-all hover:scale-105"
              >
                <UserIcon className="h-4 w-4" />
                <span>Dashboard ({user.role})</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 rounded-xl border border-danger-base/30 px-3 py-2 text-sm font-medium text-danger-base hover:bg-danger-base/10 transition-all"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </div>
          ) : (
            <Link
              href="/auth"
              className="rounded-xl bg-primary-base px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-base/20 hover:shadow-primary-base/40 hover:scale-105 transition-all"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-4 md:hidden">
          <button onClick={toggleDarkMode} className="rounded-full p-2">
            {darkMode ? <Sun className="h-5 w-5 text-accent-base" /> : <Moon className="h-5 w-5 text-secondary-base" />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="p-2">
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="glass absolute top-full left-0 w-full border-b border-white/20 p-6 flex flex-col gap-4 md:hidden">
          <Link href="/search" onClick={() => setIsOpen(false)} className="text-base font-medium">Explore Properties</Link>
          <Link href="/faq" onClick={() => setIsOpen(false)} className="text-base font-medium">FAQs</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="text-base font-medium">Contact Us</Link>
          {user ? (
            <>
              <Link
                href={`/dashboard/${user.role.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-primary-base py-3 text-sm font-medium text-white"
              >
                Dashboard ({user.role})
              </Link>
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleLogout();
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-danger-base py-3 text-sm font-medium text-danger-base"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/auth"
              onClick={() => setIsOpen(false)}
              className="rounded-xl bg-primary-base py-3 text-center text-sm font-semibold text-white"
            >
              Sign In
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
