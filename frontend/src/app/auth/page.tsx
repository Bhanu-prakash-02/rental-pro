"use client";

import { useState } from "react";
import { Landmark, Sparkles, Mail, Lock, Phone, User, KeyRound } from "lucide-react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [useOtp, setUseOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  // Form states
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [selectedRole, setSelectedRole] = useState("TENANT");

  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (isLogin) {
      // Mock Login
      if (username && password) {
        const mockUser = {
          id: 101,
          username,
          email: `${username}@rentease.com`,
          role: selectedRole
        };
        localStorage.setItem("rentease_user", JSON.stringify(mockUser));
        localStorage.setItem("rentease_token", "mock_jwt_token_rentease_pro");
        
        setMessage({ text: "Authentication successful! Redirecting to homepage...", isError: false });
        setTimeout(() => {
          window.location.href = `/`;
        }, 1200);
      } else {
        setMessage({ text: "Please enter your username and password details.", isError: true });
      }
    } else {
      // Mock Registration
      if (username && email && password && fullName) {
        setMessage({ text: "Registration completed successfully! Please sign in now.", isError: false });
        setIsLogin(true);
      } else {
        setMessage({ text: "Please populate all registration form fields.", isError: true });
      }
    }
  };

  const handleOtpSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber) {
      setOtpSent(true);
      setMessage({ text: "Simulated verification SMS sent to " + phoneNumber + "! (Verification code: 123456)", isError: false });
    }
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === "123456") {
      const mockUser = {
        id: 102,
        username: `user_${phoneNumber}`,
        email: `${phoneNumber}@rentease.com`,
        role: "TENANT"
      };
      localStorage.setItem("rentease_user", JSON.stringify(mockUser));
      localStorage.setItem("rentease_token", "mock_jwt_token_rentease_pro");

      setMessage({ text: "Code verified! Logging you in...", isError: false });
      setTimeout(() => {
        window.location.href = `/`;
      }, 1200);
    } else {
      setMessage({ text: "Invalid validation code. Enter 123456.", isError: true });
    }
  };

  const handleGoogleLogin = () => {
    const mockUser = {
      id: 103,
      username: "google_pioneer",
      email: "google.user@gmail.com",
      role: "TENANT"
    };
    localStorage.setItem("rentease_user", JSON.stringify(mockUser));
    localStorage.setItem("rentease_token", "mock_google_oauth_token");
    setMessage({ text: "Successfully authenticated with Google account! Redirecting...", isError: false });
    setTimeout(() => {
      window.location.href = "/";
    }, 1200);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-6 py-12 relative overflow-hidden bg-slate-50 dark:bg-slate-900/10">
      {/* Background ambient light */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-primary-base/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary-base/5 rounded-full blur-3xl"></div>

      <div className="w-full max-w-md glass-card rounded-3xl p-8 relative z-10 shadow-2xl">
        {/* Brand logo */}
        <div className="flex flex-col items-center text-center gap-2 mb-8">
          <div className="flex items-center gap-1.5 font-serif text-2xl font-bold tracking-wider text-primary-base dark:text-white">
            <Landmark className="h-6 w-6 text-secondary-base" />
            <span>RentEase <span className="font-sans text-[10px] font-semibold uppercase tracking-widest text-accent-base">Pro</span></span>
          </div>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest flex items-center gap-1 mt-1">
            <Sparkles className="h-3.5 w-3.5 text-accent-base" /> Gateway Authentication
          </p>
        </div>

        {/* Message Banner */}
        {message && (
          <div className={`mb-6 p-4 rounded-xl text-xs font-semibold leading-relaxed border ${
            message.isError 
              ? "bg-danger-base/10 text-danger-base border-danger-base/20" 
              : "bg-success-base/10 text-success-base border-success-base/20"
          }`}>
            {message.text}
          </div>
        )}

        {/* OTP toggle / Switch type tab bar */}
        {isLogin && (
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-1 mb-6">
            <button
              onClick={() => {
                setUseOtp(false);
                setMessage(null);
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${!useOtp ? "bg-white dark:bg-slate-700 shadow text-slate-800 dark:text-white" : "text-slate-400"}`}
            >
              Password Login
            </button>
            <button
              onClick={() => {
                setUseOtp(true);
                setMessage(null);
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${useOtp ? "bg-white dark:bg-slate-700 shadow text-slate-800 dark:text-white" : "text-slate-400"}`}
            >
              OTP Secure Login
            </button>
          </div>
        )}

        {/* Form Body */}
        {useOtp && isLogin ? (
          // OTP SECURE LOGIN FORM
          !otpSent ? (
            <form onSubmit={handleOtpSend} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Mobile Number</label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 XXXXX"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 pl-10 text-sm focus:outline-none"
                  />
                  <Phone className="h-4 w-4 text-slate-400 absolute left-3.5 top-3.5" />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-primary-base hover:bg-primary-base/80 text-white rounded-xl py-3 text-xs font-bold shadow-md shadow-primary-base/20 transition-all hover:scale-105"
              >
                Send Verification SMS
              </button>
            </form>
          ) : (
            <form onSubmit={handleOtpVerify} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Enter Code</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Enter validation code (123456)"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 pl-10 text-sm focus:outline-none"
                  />
                  <KeyRound className="h-4 w-4 text-slate-400 absolute left-3.5 top-3.5" />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-success-base hover:bg-success-base/80 text-white rounded-xl py-3 text-xs font-bold transition-all hover:scale-105"
              >
                Verify & Sign In
              </button>
              <button
                type="button"
                onClick={() => setOtpSent(false)}
                className="text-xs font-bold text-primary-base hover:underline text-center"
              >
                Change Phone Number
              </button>
            </form>
          )
        ) : (
          // PASSWORD OR REGISTER FORM
          <form onSubmit={handleEmailSubmit} className="flex flex-col gap-4">
            {!isLogin && (
              <>
                {/* Full name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 pl-10 text-sm focus:outline-none"
                    />
                    <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-3.5" />
                  </div>
                </div>

                {/* Email address */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 pl-10 text-sm focus:outline-none"
                    />
                    <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-3.5" />
                  </div>
                </div>
              </>
            )}

            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Username</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Username details"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 pl-10 text-sm focus:outline-none"
                />
                <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="Password keys"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 pl-10 text-sm focus:outline-none"
                />
                <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Role select list */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Choose Account Role</label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary-base font-semibold"
              >
                <option value="TENANT">Tenant (Search & Rent)</option>
                <option value="OWNER">Property Owner (List & Earn)</option>
                <option value="ADMIN">Platform Administrator</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-primary-base hover:bg-primary-base/80 text-white rounded-xl py-3 text-xs font-bold shadow-md shadow-primary-base/20 transition-all hover:scale-105"
            >
              {isLogin ? "Sign In" : "Register Account"}
            </button>
          </form>
        )}

        {/* Social Dividers */}
        <div className="relative my-6 text-center text-xs">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-black/5 dark:border-white/10"></div></div>
          <span className="relative bg-white dark:bg-[#0f172a] px-3 text-slate-400">or continue with</span>
        </div>

        {/* Google Authentication Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 rounded-xl py-3 text-xs font-bold flex items-center justify-center gap-2 transition-all"
        >
          {/* Simulated Google Icon */}
          <span className="font-extrabold text-danger-base">G</span>
          <span>Google Authenticator</span>
        </button>

        {/* Form Toggle Link */}
        <div className="mt-8 text-center text-xs">
          {isLogin ? (
            <p className="text-slate-500">
              New to RentEase?{" "}
              <button onClick={() => { setIsLogin(false); setUseOtp(false); setMessage(null); }} className="text-primary-base font-bold hover:underline">
                Create an account
              </button>
            </p>
          ) : (
            <p className="text-slate-500">
              Already have an account?{" "}
              <button onClick={() => { setIsLogin(true); setMessage(null); }} className="text-primary-base font-bold hover:underline">
                Sign in instead
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
