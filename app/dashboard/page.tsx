'use client';

import React from 'react';
import { 
  Bell, 
  Plus, 
  Calendar, 
  Pill, 
  Utensils, 
  DollarSign, 
  ChevronRight, 
  Ambulance, 
  Watch, 
  FlaskConical, 
  Truck 
} from 'lucide-react';

export default function Dashboard() {
  return (
    // CHANGE: Removed 'mx-auto' and reduced padding from 'p-8' to 'p-6'
    <div className="p-6 max-w-[1600px] space-y-8">
      
      {/* --- Header --- */}
      <header className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Health Overview</h2>
          <p className="text-gray-500 mt-1">Welcome back, Alex. Here's your daily summary.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Bell className="w-6 h-6" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          
        </div>
      </header>

      {/* --- KPI Cards Row --- */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          icon={DollarSign} iconColor="text-green-600" iconBg="bg-green-50"
          label="Monthly Spend" value="$450" badge="+12%" badgeColor="bg-green-100 text-green-700"
        />
        <KPICard 
          icon={Calendar} iconColor="text-blue-600" iconBg="bg-blue-50"
          label="Upcoming Checkup" value="Oct 24" badge="2 Days Left" badgeColor="bg-gray-100 text-gray-600"
        />
        <KPICard 
          icon={Pill} iconColor="text-purple-600" iconBg="bg-purple-50"
          label="Active Prescriptions" value="3 Active" badge="1 Refill Due" badgeColor="bg-orange-100 text-orange-700"
        />
        <KPICard 
          icon={Utensils} iconColor="text-orange-600" iconBg="bg-orange-50"
          label="Dietary Goal" value="85% Met" badge="-5% Goal" badgeColor="bg-red-100 text-red-700"
        />
      </section>

      {/* --- Charts Row --- */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-6 min-h-[340px]">
        {/* Vitals Chart */}
        <div className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-gray-900">Vitals Trend (Heart Rate)</h3>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-bold text-gray-900">72 bpm</span>
                <span className="text-sm text-green-500 font-medium">avg</span>
              </div>
            </div>
            <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 bg-gray-50 px-3 py-1.5 rounded-md">
              <Calendar className="w-4 h-4" />
              Last 30 Days
            </button>
          </div>
          
          {/* Simulated Chart Area */}
          <div className="relative w-full h-40 mt-4 flex items-end">
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 50">
               <defs>
                <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#004e89" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#004e89" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,50 L0,35 C10,20 20,20 30,30 C40,40 50,15 60,18 C70,20 80,35 90,32 C95,30 100,25 100,25 L100,50 Z" fill="url(#gradient)" />
              <path d="M0,35 C10,20 20,20 30,30 C40,40 50,15 60,18 C70,20 80,35 90,32 C95,30 100,25 100,25" fill="none" stroke="#004e89" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div className="absolute bottom-0 w-full flex justify-between text-xs text-gray-400 font-medium uppercase mt-2 transform translate-y-6">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
            </div>
          </div>
        </div>

        {/* Cost Analysis */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <h3 className="font-bold text-gray-900">Healthcare Cost Analysis</h3>
          </div>
          
          <div className="mb-8">
             <div className="flex items-center gap-3 mb-1">
               <span className="text-3xl font-bold text-gray-900">$1,240</span>
               <span className="text-sm text-gray-500">Total YTD</span>
             </div>
             <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-md">
               +5% vs Last Year
             </span>
          </div>

          <div className="flex-1 flex items-end gap-4 justify-between">
             <Bar height="h-16" label="Medicine" />
             <Bar height="h-24" label="Diagnostics" />
             <Bar height="h-12" label="Checkups" />
             <Bar height="h-20" label="Therapy" />
          </div>
        </div>
      </section>

      {/* --- Activity & Quick Actions --- */}
      <section>
         <div className="flex justify-between items-end mb-4">
            <h3 className="text-lg font-bold text-gray-900">Recent Activity & Quick Actions</h3>
            <a href="#" className="text-sm font-medium text-[#004e89] hover:underline">View All</a>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Emergency */}
            <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer group">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white shadow-md shadow-red-200">
                    <Ambulance size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 group-hover:text-red-600 transition-colors">Call Ambulance</h4>
                    <p className="text-xs text-red-500 font-medium">Emergency SOS</p>
                  </div>
               </div>
               <ChevronRight className="text-red-300 group-hover:text-red-500 transition-colors" />
            </div>

            {/* Card 2: Device Sync */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 flex items-center justify-between shadow-sm">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-600">
                    <Watch size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Device Sync</h4>
                    <div className="flex items-center gap-1.5 mt-0.5">
                       <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                       <p className="text-xs text-green-600 font-medium">Apple Watch Connected</p>
                    </div>
                  </div>
               </div>
               <span className="text-xs text-gray-400">1m ago</span>
            </div>

             {/* Card 3: Schedule Visit */}
             <div className="bg-white border border-gray-100 rounded-2xl p-6 flex items-center justify-between shadow-sm hover:border-blue-100 cursor-pointer group">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-sky-50 flex items-center justify-center text-sky-600">
                    <Calendar size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Schedule Visit</h4>
                    <p className="text-xs text-gray-500">Find a specialist</p>
                  </div>
               </div>
               <ChevronRight className="text-gray-300 group-hover:text-sky-600 transition-colors" />
            </div>

            {/* Card 4: Order Status (Wide) */}
            <div className="md:col-span-3 bg-white border border-gray-100 rounded-2xl p-6 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <Truck size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Order #4291 - In Transit</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Metformin, Vitamin D3 • Arriving Tomorrow</p>
                  </div>
               </div>
               <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-700 rounded-lg transition-colors">
                 Track Order
               </button>
            </div>
         </div>
      </section>
    </div>
  );
}

// --- Helpers ---
function KPICard({ icon: Icon, iconColor, iconBg, label, value, badge, badgeColor }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-[140px]">
      <div className="flex justify-between items-start">
        <div className={`w-10 h-10 rounded-xl ${iconBg} ${iconColor} flex items-center justify-center`}>
          <Icon size={20} />
        </div>
        <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${badgeColor}`}>
          {badge}
        </span>
      </div>
      <div>
        <p className="text-xs text-gray-500 font-medium mb-1">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}

function Bar({ height, label }: { height: string, label: string }) {
  return (
    <div className="flex flex-col items-center gap-2 flex-1 group">
      <div className={`w-full ${height} bg-gray-100 rounded-t-sm group-hover:bg-[#004e89] transition-colors duration-300`}></div>
      <span className="text-[10px] text-gray-400 font-medium">{label}</span>
    </div>
  );
}