"use client";

import { motion } from "framer-motion";
import { User, Settings, History, Calendar, LogOut, ChevronRight } from "lucide-react";

export default function DashboardPreview() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Customer Dashboard</h2>
          <p className="text-slate-500">Manage your bookings, history, and rewards in one place.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar */}
          <div className="lg:col-span-3 glass rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-4 mb-8 p-2">
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
                JD
              </div>
              <div>
                <h4 className="font-bold">John Doe</h4>
                <p className="text-xs text-slate-500">Premium Member</p>
              </div>
            </div>
            
            <nav className="space-y-2">
              {[
                { icon: Calendar, label: "My Bookings", active: true },
                { icon: History, label: "Wash History", active: false },
                { icon: User, label: "Profile Settings", active: false },
                { icon: Settings, label: "Support", active: false },
              ].map((item) => (
                <button 
                  key={item.label}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    item.active ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
              <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all">
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-8">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { label: "Total Washes", value: "12", color: "blue" },
                { label: "Loyalty Points", value: "450", color: "purple" },
                { label: "Next Free Wash", value: "3 Washes", color: "green" },
              ].map((stat) => (
                <div key={stat.label} className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <p className="text-slate-500 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="p-8 rounded-3xl bg-slate-900 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-10">
                 <Calendar className="w-32 h-32" />
               </div>
               <div className="relative z-10">
                 <h4 className="text-sm font-bold uppercase tracking-widest text-blue-400 mb-2">Upcoming Appointment</h4>
                 <div className="flex flex-wrap items-end justify-between gap-6">
                   <div>
                     <h3 className="text-3xl font-bold mb-4">May 15, 2026 - 10:30 AM</h3>
                     <div className="flex gap-4">
                       <div className="flex items-center gap-2 text-sm text-slate-400">
                         <div className="w-2 h-2 rounded-full bg-blue-500" />
                         Premium Shine Package
                       </div>
                       <div className="flex items-center gap-2 text-sm text-slate-400">
                         <div className="w-2 h-2 rounded-full bg-blue-500" />
                         SUV (Tesla Model Y)
                       </div>
                     </div>
                   </div>
                   <button className="px-6 py-3 rounded-xl bg-white text-slate-900 font-bold hover:bg-slate-100 transition-all">
                     Reschedule
                   </button>
                 </div>
               </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center px-2">
                <h4 className="font-bold">Recent History</h4>
                <button className="text-blue-600 text-sm font-bold flex items-center gap-1">View All <ChevronRight className="w-4 h-4" /></button>
              </div>
              <div className="space-y-3">
                {[
                  { date: "May 02, 2026", service: "Express Wash", price: "$25.00", status: "Completed" },
                  { date: "April 18, 2026", service: "Premium Shine", price: "$45.00", status: "Completed" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                        <History className="w-5 h-5 text-slate-500" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">{item.service}</p>
                        <p className="text-xs text-slate-500">{item.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm">{item.price}</p>
                      <p className="text-xs text-green-500 font-medium">{item.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
