'use client';

import React from 'react';
import { 
  History, 
  CalendarDays, 
  Activity, 
  CheckCircle2, 
  ChevronRight, 
  Sun, 
  Footprints, 
  Calendar,
  Eye, 
  Smile, 
  Stethoscope, 
  Plus,
  SmileIcon
} from 'lucide-react';

export default function CheckupPage() {
  return (
    <div className="p-6 max-w-[1600px] space-y-8 font-sans text-slate-600">
      
      {/* --- Page Header --- */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mr-16">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Checkup Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage your preventative care and view health insights.</p>
        </div>
        
        <button className="flex items-center gap-2 bg-[#004e89] hover:bg-[#003d6b] text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm shadow-blue-900/10">
          <Plus className="w-5 h-5" />
          Schedule New Checkup
        </button>
      </header>

      {/* --- Top Stats Row --- */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Stat 1: Since Last Checkup */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
           <div className="flex justify-between items-start mb-4">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Since Last Checkup</span>
             <History className="text-gray-200" size={24} />
           </div>
           <div className="flex items-baseline gap-2 mb-4">
             <span className="text-4xl font-bold text-gray-900">124</span>
             <span className="text-sm text-gray-500">days</span>
           </div>
           {/* Progress Bar */}
           <div className="w-full bg-gray-100 rounded-full h-1.5 mb-1">
              <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '65%' }}></div>
           </div>
        </div>

        {/* Stat 2: Next Appointment */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
           <div className="flex justify-between items-start mb-4">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Next Appointment</span>
             <CalendarDays className="text-gray-200" size={24} />
           </div>
           <div className="mb-4">
             <h3 className="text-3xl font-bold text-gray-900">Nov 15</h3>
           </div>
           <div className="flex items-center gap-2 text-sm text-[#004e89] font-medium">
             <span className="w-2 h-2 rounded-full bg-[#004e89]"></span>
             10:30 AM with Dr. Smith
           </div>
        </div>

        {/* Stat 3: Health Score */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
           <div className="flex justify-between items-start mb-4">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Health Score</span>
             <Activity className="text-gray-200" size={24} />
           </div>
           <div className="flex items-baseline gap-1 mb-2">
             <span className="text-4xl font-bold text-gray-900">92</span>
             <span className="text-lg text-gray-400">/100</span>
           </div>
           <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-md">
             ↗ +2.4%
           </span>
        </div>
      </section>

      {/* --- Main Content Grid --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Hero Card: Upcoming Status */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row h-auto md:h-[280px]">
             <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                   <div className="flex items-center gap-2 text-[#004e89] font-bold text-xs uppercase mb-3">
                      <CheckCircle2 size={16} />
                      On Track
                   </div>
                   <h2 className="text-2xl font-bold text-gray-900 mb-3">Upcoming Status</h2>
                   <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                      You are doing great! Your next general checkup is due in 3 months. Review your pre-checkup requirements to be prepared.
                   </p>
                </div>
                <button className="mt-6 md:mt-0 w-fit px-5 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold text-sm rounded-lg transition-colors">
                  View Details
                </button>
             </div>
             {/* Gradient Background Area */}
             <div className="w-full md:w-5/12 bg-gradient-to-br from-cyan-400 to-blue-600 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#004e89] opacity-20 rounded-full blur-2xl transform -translate-x-1/2 translate-y-1/2"></div>
             </div>
          </section>

          {/* Checkup History Table */}
          <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Checkup History</h3>
                <a href="#" className="text-sm font-medium text-[#004e89] flex items-center gap-1 hover:underline">
                  See All <ChevronRight size={14} />
                </a>
             </div>

             <div className="overflow-x-auto">
               <table className="w-full min-w-[500px]">
                 <thead>
                   <tr className="text-xs font-semibold text-gray-400 uppercase text-left border-b border-gray-100">
                     <th className="pb-3 pl-2">Date</th>
                     <th className="pb-3">Type</th>
                     <th className="pb-3">Doctor</th>
                     <th className="pb-3">Status</th>
                     <th className="pb-3 text-right pr-2">Action</th>
                   </tr>
                 </thead>
                 <tbody className="text-sm">
                   <HistoryRow 
                     date="Oct 12, 2023"
                     icon={Stethoscope}
                     type="General Checkup"
                     doctor="Dr. Sarah Smith"
                     status="Completed"
                   />
                   <HistoryRow 
                     date="Apr 05, 2023"
                     icon={Smile}
                     type="Dental Cleaning"
                     doctor="Dr. John Doe"
                     status="Completed"
                   />
                   <HistoryRow 
                     date="Nov 15, 2022"
                     icon={Eye}
                     type="Vision Test"
                     doctor="Dr. Emily White"
                     status="Completed"
                   />
                 </tbody>
               </table>
             </div>
          </section>

        </div>

        {/* Right Column (Sidebar) */}
        <div className="space-y-6">
          
          {/* Next Milestone Card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-gray-900">Next Milestone</h3>
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-[10px] font-bold rounded-md">3 Months</span>
             </div>
             
             <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-medium text-gray-700">Annual Checkup</span>
                <span className="text-sm font-bold text-[#004e89]">75%</span>
             </div>
             
             <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                <div className="bg-[#004e89] h-2 rounded-full" style={{ width: '75%' }}></div>
             </div>
             
             <p className="text-xs text-gray-500 mb-6">
               You're on track! Schedule your appointment soon.
             </p>

             <button className="w-full py-2.5 border border-gray-200 text-gray-700 font-bold text-sm rounded-lg hover:bg-gray-50 transition-colors">
               Sync Calendar
             </button>
          </div>

          {/* Recommendations Card (Dark Blue) */}
          <div className="bg-[#0f4c81] p-6 rounded-2xl shadow-sm text-white">
             <div className="flex items-center gap-2 mb-6">
                <Sun className="text-yellow-400 w-5 h-5" />
                <h3 className="font-bold text-lg">Recommendations</h3>
             </div>

             <div className="space-y-3 mb-6">
                {/* Item 1 */}
                <div className="bg-white/10 rounded-xl p-3 flex gap-3 backdrop-blur-sm">
                   <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                      <Sun size={14} className="text-white" />
                   </div>
                   <div>
                      <h4 className="text-sm font-bold">Vitamin D</h4>
                      <p className="text-[10px] text-blue-100 leading-tight mt-0.5">Levels are slightly low. Consider morning walks or supplements.</p>
                   </div>
                </div>

                {/* Item 2 */}
                <div className="bg-white/10 rounded-xl p-3 flex gap-3 backdrop-blur-sm">
                   <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                      <Footprints size={14} className="text-white" />
                   </div>
                   <div>
                      <h4 className="text-sm font-bold">Cardio</h4>
                      <p className="text-[10px] text-blue-100 leading-tight mt-0.5">Maintain 30 mins of moderate activity daily.</p>
                   </div>
                  
                </div>

                    {/* Item 3 */}
                 <div className="bg-white/10 rounded-xl p-3 flex gap-3 backdrop-blur-sm">
                   <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                      <SmileIcon size={14} className="text-white" />
                   </div>
                    <div>
                      <h4 className="text-sm font-bold">Laughter</h4>
                      <p className="text-[10px] text-blue-100 leading-tight mt-0.5">Lighten up your life with some light fun and laughter.</p>
                   </div>
                  
                </div>
             </div>

             <button className="w-full py-3 bg-white text-[#0f4c81] font-bold text-sm rounded-xl hover:bg-blue-50 transition-colors">
                View Full Report
             </button>
          </div>

          

        </div>
      </div>
    </div>
  );
}

// --- Sub-component for Table Rows ---
function HistoryRow({ date, icon: Icon, type, doctor, status }: any) {
  return (
    <tr className="group hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0">
      <td className="py-4 pl-2 text-gray-900 font-medium whitespace-nowrap">{date}</td>
      <td className="py-4">
        <div className="flex items-center gap-2">
          <Icon size={16} className="text-gray-400 group-hover:text-[#004e89]" />
          <span className="text-gray-700">{type}</span>
        </div>
      </td>
      <td className="py-4 text-gray-500">{doctor}</td>
      <td className="py-4">
        <span className="inline-block px-2.5 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
          {status}
        </span>
      </td>
      <td className="py-4 text-right pr-2">
        <button className="text-gray-400 hover:text-[#004e89] transition-colors">
          <Eye size={18} />
        </button>
      </td>
    </tr>
  )
}