"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { 
  Users, Building, Calendar, DollarSign, CheckCircle2, 
  Trash2, ShieldCheck, TrendingUp, Search, UserCheck
} from "lucide-react";
import { mockProperties, Property } from "../../mockData";

export default function AdminDashboard() {
  const [propertiesToVerify, setPropertiesToVerify] = useState<Property[]>([]);
  const [usersList, setUsersList] = useState<any[]>([
    { id: 1, name: "Alexander Vance", email: "alex.vance@gmail.com", role: "OWNER", verified: true },
    { id: 2, name: "Rishabh Malhotra", email: "rishabh.m@yahoo.com", role: "TENANT", verified: true },
    { id: 3, name: "Jessica Alba", email: "jessica.alba@gmail.com", role: "OWNER", verified: false },
    { id: 4, name: "Rahul Deshmukh", email: "rahul.d@outlook.com", role: "TENANT", verified: true }
  ]);

  const [activeTab, setActiveTab] = useState<"overview" | "approvals" | "users">("overview");

  useEffect(() => {
    // Populate properties awaiting verification
    setPropertiesToVerify(mockProperties.filter(p => !p.verified));
  }, []);

  const handleApproveProperty = (id: number) => {
    setPropertiesToVerify(propertiesToVerify.filter(p => p.id !== id));
    alert("Property proposal approved! Listing is now active globally.");
  };

  const handleApproveUser = (id: number) => {
    setUsersList(usersList.map(u => u.id === id ? { ...u, verified: true } : u));
    alert("User verification status approved.");
  };

  const handleDeleteUser = (id: number) => {
    setUsersList(usersList.filter(u => u.id !== id));
    alert("User account removed.");
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
      <div className="mb-10">
        <h1 className="font-serif text-3xl md:text-4xl font-bold">Admin Control Portal</h1>
        <p className="text-sm text-slate-500 mt-1">Global ecosystem analytics, listing approvals, user moderation controls, and system configurations.</p>
      </div>

      {/* Stats Counter */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="glass-card rounded-2xl p-6 shadow-sm border border-black/5">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Users</span>
            <Users className="h-5 w-5 text-primary-base" />
          </div>
          <div className="text-2xl font-bold">1,482</div>
          <p className="text-[10px] text-success-base font-semibold mt-2 flex items-center gap-1">
            <TrendingUp className="h-3 w-3" /> +12.3% active growth
          </p>
        </div>

        <div className="glass-card rounded-2xl p-6 shadow-sm border border-black/5">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Listed Properties</span>
            <Building className="h-5 w-5 text-secondary-base" />
          </div>
          <div className="text-2xl font-bold">428</div>
          <p className="text-[10px] text-slate-500 mt-2">12 pending verification audits</p>
        </div>

        <div className="glass-card rounded-2xl p-6 shadow-sm border border-black/5">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Bookings</span>
            <Calendar className="h-5 w-5 text-accent-base" />
          </div>
          <div className="text-2xl font-bold">892</div>
          <p className="text-[10px] text-success-base font-semibold mt-2">No defaults reported</p>
        </div>

        <div className="glass-card rounded-2xl p-6 shadow-sm border border-black/5">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Gross Booked Value</span>
            <DollarSign className="h-5 w-5 text-success-base" />
          </div>
          <div className="text-2xl font-bold">$482,900</div>
          <p className="text-[10px] text-slate-500 mt-2">Net commissions: $48,290</p>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex bg-slate-100 dark:bg-slate-800/40 border border-black/5 dark:border-white/5 rounded-2xl p-1 mb-8 max-w-sm">
        <button
          onClick={() => setActiveTab("overview")}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${activeTab === "overview" ? "bg-white dark:bg-slate-700 text-primary-base shadow" : "text-slate-500"}`}
        >
          Control Panel
        </button>
        <button
          onClick={() => setActiveTab("approvals")}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all relative ${activeTab === "approvals" ? "bg-white dark:bg-slate-700 text-primary-base shadow" : "text-slate-500"}`}
        >
          Approvals
          {propertiesToVerify.length > 0 && (
            <span className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-danger-base rounded-full text-[8px] font-bold text-white flex items-center justify-center">
              {propertiesToVerify.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab("users")}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${activeTab === "users" ? "bg-white dark:bg-slate-700 text-primary-base shadow" : "text-slate-500"}`}
        >
          User Manager
        </button>
      </div>

      {/* Tab bodies */}
      <div className="w-full">
        {/* OVERVIEW SECTION */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 glass-card rounded-3xl p-6">
              <h3 className="font-serif text-lg font-bold mb-4">Platform Commissions Summary</h3>
              
              {/* Commision SVG chart graphics */}
              <div className="h-64 relative mt-6">
                <svg viewBox="0 0 500 200" className="w-full h-full">
                  <rect x="30" y="40" width="40" height="130" rx="6" fill="rgba(124, 58, 237, 0.2)" />
                  <rect x="30" y="70" width="40" height="100" rx="6" fill="rgb(124, 58, 237)" />

                  <rect x="110" y="40" width="40" height="130" rx="6" fill="rgba(37, 99, 235, 0.2)" />
                  <rect x="110" y="90" width="40" height="80" rx="6" fill="rgb(37, 99, 235)" />

                  <rect x="190" y="40" width="40" height="130" rx="6" fill="rgba(34, 197, 94, 0.2)" />
                  <rect x="190" y="50" width="40" height="120" rx="6" fill="rgb(34, 197, 94)" />

                  <rect x="270" y="40" width="40" height="130" rx="6" fill="rgba(245, 158, 11, 0.2)" />
                  <rect x="270" y="60" width="40" height="110" rx="6" fill="rgb(245, 158, 11)" />
                </svg>

                <div className="grid grid-cols-4 text-center text-[10px] text-slate-400 font-bold px-2.5">
                  <span>Villas</span>
                  <span>Apartments</span>
                  <span>Halls</span>
                  <span>Offices</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1 glass-card rounded-3xl p-6">
              <h3 className="font-serif text-lg font-bold mb-4">Verification Audits Log</h3>
              <ul className="flex flex-col gap-4 text-xs">
                <li className="flex justify-between items-center border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>Aura Villa Title audit</span>
                  <span className="text-success-base font-bold">✓ PASSED</span>
                </li>
                <li className="flex justify-between items-center border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span>Marcus Sterling ID audit</span>
                  <span className="text-success-base font-bold">✓ PASSED</span>
                </li>
                <li className="flex justify-between items-center pb-2.5">
                  <span>ECR Farmhouse audit</span>
                  <span className="text-accent-base font-bold">⌛ AUDITING</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* PROPERTY APPROVALS QUEUE */}
        {activeTab === "approvals" && (
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-2xl font-bold">Pending Property Verification Audits</h2>
            {propertiesToVerify.length === 0 ? (
              <div className="glass-card rounded-2xl p-8 text-center text-xs text-slate-500">
                No property listings currently awaiting audit.
              </div>
            ) : (
              propertiesToVerify.map((p) => (
                <div key={p.id} className="glass-card rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start gap-4">
                  <div className="flex gap-4">
                    <div className="relative h-20 w-32 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                      <Image src={p.image} alt={p.title} fill style={{ objectFit: "cover" }} />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-accent-base uppercase tracking-wider">{p.type}</span>
                      <h3 className="font-serif text-base font-bold mt-0.5">{p.title}</h3>
                      <p className="text-xs text-slate-400 mt-1">Proposed by: {p.ownerName} • Location: {p.location}</p>
                    </div>
                  </div>

                  <div className="flex flex-col md:items-end gap-3 self-stretch md:self-auto">
                    <span className="font-extrabold text-slate-800 dark:text-white">${p.price} / day</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setPropertiesToVerify(propertiesToVerify.filter(item => item.id !== p.id));
                          alert("Proposal rejected.");
                        }}
                        className="border border-danger-base text-danger-base hover:bg-danger-base/10 px-4 py-2 rounded-xl text-xs font-bold transition-colors"
                      >
                        Decline
                      </button>
                      <button
                        onClick={() => handleApproveProperty(p.id)}
                        className="bg-primary-base hover:bg-primary-base/80 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all"
                      >
                        Verify & Launch
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* USER MANAGER TAB */}
        {activeTab === "users" && (
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-2xl font-bold">Ecosystem Users Directory</h2>
            <div className="glass-card rounded-2xl overflow-hidden border border-black/5 dark:border-white/5">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-slate-500 border-b border-black/5 dark:border-white/5 font-bold uppercase tracking-wider">
                    <th className="px-6 py-4">User Name</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Assigned Role</th>
                    <th className="px-6 py-4">Identity verified</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {usersList.map((user) => (
                    <tr key={user.id} className="border-b border-black/5 dark:border-white/5">
                      <td className="px-6 py-4 font-bold text-slate-800 dark:text-white">{user.name}</td>
                      <td className="px-6 py-4">{user.email}</td>
                      <td className="px-6 py-4 font-semibold text-primary-base">{user.role}</td>
                      <td className="px-6 py-4">
                        {user.verified ? (
                          <span className="text-success-base font-bold flex items-center gap-1"><ShieldCheck className="h-4 w-4" /> verified</span>
                        ) : (
                          <button
                            onClick={() => handleApproveUser(user.id)}
                            className="bg-accent-base/10 text-accent-base px-3 py-1 rounded-lg font-bold text-[10px] hover:bg-accent-base hover:text-white transition-colors"
                          >
                            Verify now
                          </button>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-danger-base hover:text-danger-base/80"
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
