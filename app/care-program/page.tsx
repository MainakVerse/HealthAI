'use client';

import React from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  PlayCircle, 
  FileText, 
  TrendingUp, 
  Activity, 
  Calendar, 
  ChevronRight,
  Flame,
  Phone,
  MessageSquare
} from 'lucide-react';
import Image from 'next/image';

export default function CareProgramPage() {
  return (
    <div className="p-6 max-w-[1600px] space-y-8 font-sans text-slate-600">
      
      {/* --- Page Header --- */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mr-16">
        <div>
          <h4 className="text-xs font-bold text-[#004e89] uppercase tracking-wider mb-1">Current Plan</h4>
          <h1 className="text-3xl font-bold text-gray-900">Your Care Routine</h1>
          <p className="text-gray-500 mt-1">Week 3 of 12 • Cardiac Rehabilitation Program</p>
        </div>
        
        <button className="flex items-center gap-2 bg-[#004e89] hover:bg-[#003d6b] text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm shadow-blue-900/10">
          <Phone className="w-4 h-4" />
          Contact Care Team
        </button>
      </header>

      {/* --- Hero Progress Card --- */}
      <section className="bg-[#0f4c81] rounded-2xl p-8 text-white shadow-sm flex flex-col md:flex-row gap-8 items-center justify-between relative overflow-hidden">
         {/* Background Decoration */}
         <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

         <div className="flex-1 z-10 w-full">
            <h2 className="text-2xl font-bold mb-2">Keep up the great work, Alex!</h2>
            <p className="text-blue-100 text-sm mb-8 max-w-xl">
              You've completed <span className="font-bold text-white">95%</span> of your tasks this week. Your consistency is key to a full recovery.
            </p>

            <div className="space-y-2">
               <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-blue-200">
                  <span>Program Progress</span>
                  <span>25%</span>
               </div>
               <div className="w-full bg-blue-900/40 rounded-full h-3 border border-blue-400/30">
                  <div className="bg-white h-full rounded-full relative" style={{ width: '25%' }}>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg"></div>
                  </div>
               </div>
            </div>
         </div>

         {/* Streak Badge */}
         <div className="flex-shrink-0 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center w-32 h-32 text-center">
            <Flame className="text-yellow-400 w-8 h-8 mb-2 fill-yellow-400" />
            <span className="text-3xl font-bold leading-none">12</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-100 mt-1">Day Streak</span>
         </div>
      </section>

      {/* --- Main Grid Layout --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Tasks & Recs) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Today's Tasks */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
             <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-2">
                   <CheckCircle2 className="text-[#004e89]" size={20} />
                   <h3 className="font-bold text-gray-900 text-lg">Today's Tasks</h3>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                  2 of 4 Completed
                </span>
             </div>

             <div className="divide-y divide-gray-50">
                {/* Task 1: Completed */}
                <TaskItem 
                   status="completed"
                   title="Take Blood Pressure – Morning"
                   meta="Completed at 8:30 AM"
                />
                
                {/* Task 2: Completed */}
                <TaskItem 
                   status="completed"
                   title="Morning Medication"
                   meta="Taken with food"
                />

                {/* Task 3: Active/Due */}
                <TaskItem 
                   status="active"
                   title="Walk 15 Minutes - Afternoon"
                   meta="Due by 4:00 PM"
                   icon={Clock}
                   iconColor="text-orange-500"
                />

                {/* Task 4: Upcoming */}
                <TaskItem 
                   status="pending"
                   title="Evening Medication - 8:00 PM"
                   meta="Upcoming"
                />
             </div>
          </section>

          {/* Recommended Section */}
          <section>
             <h3 className="font-bold text-gray-900 text-lg mb-4">Recommended for You</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Recommendation 1: Video */}
                <RecommendationCard 
                   type="Video"
                   badgeColor="bg-gray-900/80 text-white"
                   icon={PlayCircle}
                   title="Heart-Healthy Diet Tips"
                   color="bg-orange-100" // Fallback color if no image
                />

                {/* Recommendation 2: Article */}
                <RecommendationCard 
                   type="Article"
                   badgeColor="bg-white text-gray-900"
                   icon={FileText}
                   title="Understanding BP Readings"
                   color="bg-blue-100" // Fallback color if no image
                />
             </div>
          </section>
        </div>

        {/* Right Column (Stats & Milestones) */}
        <div className="space-y-6">
          
          {/* Adherence Score */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-medium text-gray-500">Adherence Score</span>
                <div className="bg-green-100 p-1.5 rounded-lg">
                   <TrendingUp size={16} className="text-green-600" />
                </div>
             </div>
             <div className="mb-1">
                <span className="text-4xl font-bold text-gray-900">95%</span>
             </div>
             <p className="text-xs font-bold text-green-600">+2% from last week</p>
          </div>

          {/* Vitals Check */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-medium text-gray-500">Vitals Check</span>
                <div className="bg-[#004e89] p-1.5 rounded-lg shadow-md shadow-blue-900/20">
                   <Activity size={16} className="text-white" />
                </div>
             </div>
             <div className="mb-1">
                <span className="text-4xl font-bold text-gray-900">120/80</span>
             </div>
             <p className="text-xs text-gray-400">Last recorded: Today</p>
          </div>

          {/* Upcoming Milestones */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <h3 className="font-bold text-gray-900 mb-6">Upcoming Milestones</h3>
             
             <div className="space-y-0 relative">
                {/* Connecting Line */}
                <div className="absolute left-[9px] top-2 bottom-6 w-0.5 bg-gray-100"></div>

                <TimelineItem 
                   active 
                   title="Cardiologist Check-in" 
                   date="Tomorrow, 10:00 AM" 
                />
                <TimelineItem 
                   title="Program Week 4 Begins" 
                   date="Oct 24, 2023" 
                />
                <TimelineItem 
                   title="Lab Blood Work" 
                   date="Oct 28, 2023" 
                   last
                />
             </div>

             <button className="w-full mt-6 py-2.5 bg-white border border-gray-200 text-gray-700 font-bold text-sm rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
               View Full Calendar
             </button>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- Sub-Components ---

function TaskItem({ status, title, meta, icon: Icon, iconColor }: any) {
  const isCompleted = status === 'completed';
  const isActive = status === 'active';

  return (
    <div className={`p-5 flex items-start gap-4 hover:bg-gray-50 transition-colors ${isActive ? 'bg-blue-50/30' : ''}`}>
       <div className={`
          flex-shrink-0 w-6 h-6 rounded-md border flex items-center justify-center transition-colors
          ${isCompleted ? 'bg-[#004e89] border-[#004e89]' : 'border-gray-300 bg-white'}
          ${isActive ? 'border-[#004e89] border-2' : ''}
       `}>
          {isCompleted && <CheckCircle2 size={16} className="text-white" />}
       </div>

       <div className="flex-1">
          <h4 className={`text-sm font-medium mb-1 ${isCompleted ? 'text-gray-400 line-through' : 'text-gray-900 font-bold'}`}>
            {title}
          </h4>
          <div className="flex items-center gap-2">
             {Icon && <Icon size={12} className={iconColor} />}
             <span className={`text-xs ${isActive && Icon ? iconColor + ' font-bold' : 'text-gray-400'}`}>
                {meta}
             </span>
          </div>
       </div>
    </div>
  )
}

function RecommendationCard({ type, badgeColor, icon: Icon, title, color }: any) {
   return (
      <div className={`h-40 rounded-xl overflow-hidden relative group cursor-pointer ${color}`}>
         {/* Placeholder for real image */}
         <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
         
         <div className="absolute top-3 right-3 px-2 py-1 rounded-md text-[10px] font-bold flex items-center gap-1 backdrop-blur-md shadow-sm z-10 bg-white/90 text-gray-800">
            <Icon size={10} />
            {type}
         </div>

         <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/60 to-transparent">
            <h4 className="text-white font-bold text-lg leading-tight">{title}</h4>
            <div className="flex items-center gap-1 text-white/80 text-xs mt-1 font-medium group-hover:text-white transition-colors">
               <span>Watch Now</span>
               <ChevronRight size={12} />
            </div>
         </div>
      </div>
   )
}

function TimelineItem({ active, title, date, last }: any) {
   return (
      <div className={`flex gap-4 relative ${last ? '' : 'pb-8'}`}>
         <div className={`
            z-10 w-5 h-5 rounded-full border-[3px] flex-shrink-0 bg-white
            ${active ? 'border-[#004e89]' : 'border-gray-200'}
         `}></div>
         <div className="-mt-1">
            <h4 className={`text-sm font-bold ${active ? 'text-gray-900' : 'text-gray-500'}`}>
               {title}
            </h4>
            <p className="text-xs text-gray-400 mt-0.5">{date}</p>
         </div>
      </div>
   )
}