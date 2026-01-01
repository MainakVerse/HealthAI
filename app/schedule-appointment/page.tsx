'use client';

import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  User, 
  MapPin, 
  Video, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Clock, 
  Briefcase,
  Info,
  FileText,
  AlertCircle
} from 'lucide-react';

export default function ScheduleAppointmentPage() {
  // State for selections
  const [consultationType, setConsultationType] = useState('in-person');
  const [selectedDoctor, setSelectedDoctor] = useState(1);
  const [selectedDate, setSelectedDate] = useState(24);
  const [selectedTime, setSelectedTime] = useState('10:00 AM');

  // Mock Doctors Data
  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Smith",
      role: "Senior Cardiologist",
      rating: "4.9",
      reviews: "124 reviews",
    },
    {
      id: 2,
      name: "Dr. James Wilson",
      role: "Cardiology Resident",
      rating: "4.7",
      reviews: "89 reviews",
    }
  ];

  return (
    <div className="p-6 max-w-[1600px] space-y-6 font-sans text-slate-600">
      
      {/* --- Breadcrumbs & Header --- */}
      <div>
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
          <span>Home</span>
          <ChevronRight size={12} />
          <span className="font-medium text-gray-900">Schedule Appointment</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Book a New Appointment</h1>
        <p className="text-gray-500 mt-1">Select a provider, date, and time for your visit.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* --- LEFT COLUMN (Main Form) --- */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Step 1: Department & Visit Type */}
          <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex items-center gap-2 mb-6">
                <span className="w-6 h-6 rounded-full bg-blue-50 text-[#004e89] flex items-center justify-center text-xs font-bold">1</span>
                <h3 className="font-bold text-gray-900">Department & Visit Type</h3>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                   <label className="text-xs font-bold text-gray-500 uppercase">Department / Specialty</label>
                   <div className="relative">
                      <select className="w-full appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#004e89] focus:border-transparent">
                         <option>General Practice</option>
                         <option>Cardiology</option>
                         <option>Dermatology</option>
                         <option>Pediatrics</option>
                      </select>
                      <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-gray-400 pointer-events-none" size={16} />
                   </div>
                </div>

                <div className="space-y-2">
                   <label className="text-xs font-bold text-gray-500 uppercase">Consultation Type</label>
                   <div className="flex gap-3">
                      <button 
                        onClick={() => setConsultationType('in-person')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border transition-all ${consultationType === 'in-person' ? 'border-[#004e89] bg-blue-50 text-[#004e89] font-bold ring-1 ring-[#004e89]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                      >
                         <User size={18} />
                         In-person
                      </button>
                      <button 
                        onClick={() => setConsultationType('video')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border transition-all ${consultationType === 'video' ? 'border-[#004e89] bg-blue-50 text-[#004e89] font-bold ring-1 ring-[#004e89]' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                      >
                         <Video size={18} />
                         Video
                      </button>
                   </div>
                </div>
             </div>
          </section>

          {/* Step 2: Select a Doctor */}
          <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex items-center gap-2 mb-6">
                <span className="w-6 h-6 rounded-full bg-blue-50 text-[#004e89] flex items-center justify-center text-xs font-bold">2</span>
                <h3 className="font-bold text-gray-900">Select a Doctor</h3>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {doctors.map((doc) => (
                   <div 
                      key={doc.id}
                      onClick={() => setSelectedDoctor(doc.id)}
                      className={`
                         flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all
                         ${selectedDoctor === doc.id ? 'border-[#004e89] ring-1 ring-[#004e89] bg-blue-50/30' : 'border-gray-200 hover:border-blue-200'}
                      `}
                   >
                      <div className="w-14 h-14 rounded-full bg-gray-200 overflow-hidden relative flex-shrink-0">
                         {/* Replace with Next/Image */}
                         <div className="absolute inset-0 bg-gray-300 flex items-center justify-center text-xs text-gray-500">Img</div>
                      </div>
                      <div className="flex-1">
                         <h4 className="font-bold text-gray-900">{doc.name}</h4>
                         <p className="text-xs text-gray-500">{doc.role}</p>
                         <div className="flex items-center gap-1 mt-1 text-xs text-yellow-500 font-bold">
                            ★ {doc.rating} <span className="text-gray-400 font-normal">({doc.reviews})</span>
                         </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedDoctor === doc.id ? 'border-[#004e89]' : 'border-gray-300'}`}>
                         {selectedDoctor === doc.id && <div className="w-2.5 h-2.5 rounded-full bg-[#004e89]" />}
                      </div>
                   </div>
                ))}
             </div>
          </section>

          {/* Step 3: Date & Time */}
          <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex items-center gap-2 mb-6">
                <span className="w-6 h-6 rounded-full bg-blue-50 text-[#004e89] flex items-center justify-center text-xs font-bold">3</span>
                <h3 className="font-bold text-gray-900">Date & Time</h3>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Calendar UI Mockup */}
                <div>
                   <div className="flex items-center justify-between mb-4">
                      <span className="font-bold text-gray-900">October 2023</span>
                      <div className="flex gap-1">
                         <button className="p-1 hover:bg-gray-100 rounded"><ChevronLeft size={16} /></button>
                         <button className="p-1 hover:bg-gray-100 rounded"><ChevronRight size={16} /></button>
                      </div>
                   </div>
                   <div className="grid grid-cols-7 text-center text-xs gap-y-4">
                      {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <span key={d} className="text-gray-400 font-medium">{d}</span>)}
                      
                      {[...Array(2)].map((_, i) => <span key={`empty-${i}`} />)}
                      
                      {[...Array(31)].map((_, i) => {
                         const day = i + 1;
                         const isSelected = day === selectedDate;
                         const isToday = day === 12;
                         
                         return (
                            <button 
                               key={day}
                               onClick={() => setSelectedDate(day)}
                               className={`
                                  w-8 h-8 rounded-full flex items-center justify-center mx-auto text-sm transition-colors
                                  ${isSelected ? 'bg-[#004e89] text-white font-bold shadow-md shadow-blue-900/20' : 'hover:bg-gray-100 text-gray-700'}
                                  ${isToday && !isSelected ? 'text-[#004e89] font-bold bg-blue-50' : ''}
                               `}
                            >
                               {day}
                            </button>
                         )
                      })}
                   </div>
                </div>

                {/* Time Slots */}
                <div>
                   <h4 className="text-xs font-bold text-gray-500 uppercase mb-3">Available Time Slots</h4>
                   
                   <div className="space-y-4">
                      <div>
                         <span className="text-xs font-medium text-gray-400 mb-2 block">Morning</span>
                         <div className="grid grid-cols-3 gap-2">
                            {['09:00 AM', '09:30 AM', '10:00 AM', '11:30 AM'].map(time => (
                               <TimeSlot key={time} time={time} selected={selectedTime === time} onClick={() => setSelectedTime(time)} />
                            ))}
                         </div>
                      </div>

                      <div>
                         <span className="text-xs font-medium text-gray-400 mb-2 block">Afternoon</span>
                         <div className="grid grid-cols-3 gap-2">
                            {['02:00 PM', '02:30 PM', '03:30 PM', '04:15 PM'].map(time => (
                               <TimeSlot key={time} time={time} selected={selectedTime === time} onClick={() => setSelectedTime(time)} />
                            ))}
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </section>

        </div>

        {/* --- RIGHT COLUMN (Sidebar) --- */}
        <div className="space-y-6">
          
          {/* Booking Summary */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <h3 className="font-bold text-gray-900 mb-6">Booking Summary</h3>
             
             <div className="space-y-6 mb-8">
                <SummaryItem 
                   icon={User} 
                   label="PROVIDER" 
                   value={doctors[selectedDoctor - 1].name} 
                   sub="Cardiology" 
                />
                <SummaryItem 
                   icon={CalendarIcon} 
                   label="DATE & TIME" 
                   value={`Tue, Oct ${selectedDate}, 2023`} 
                   sub={selectedTime} 
                />
                <SummaryItem 
                   icon={consultationType === 'in-person' ? Briefcase : Video} 
                   label="CONSULTATION TYPE" 
                   value={consultationType === 'in-person' ? "In-person Visit" : "Video Call"} 
                   sub={consultationType === 'in-person' ? "Room 304, Wing B" : "Zoom Link via Email"} 
                />
             </div>

             <button className="w-full py-3.5 bg-[#004e89] hover:bg-[#003d6b] text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-2">
                Confirm Appointment
                <CheckCircle2 size={18} />
             </button>
             <p className="text-[10px] text-center text-gray-400 mt-3">You will receive a confirmation email shortly.</p>
          </div>

          {/* Upcoming Visits */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <h3 className="font-bold text-gray-900 mb-4">Your Upcoming Visits</h3>
             
             <div className="space-y-4">
                <VisitCard 
                   doctor="Dr. Jones" 
                   type="General Checkup" 
                   date="Oct 12, 09:00 AM" 
                   status="Confirmed" 
                   statusColor="text-green-600 bg-green-50"
                />
                <VisitCard 
                   doctor="Lab Work" 
                   type="Blood Test" 
                   date="Nov 05, 08:30 AM" 
                   status="Pending" 
                   statusColor="text-orange-600 bg-orange-50"
                />
             </div>

             <h4 className="text-gray-500 mt-2">Don't miss your appointment with Doctor!</h4>
          </div>

       
        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function TimeSlot({ time, selected, onClick }: any) {
   return (
      <button 
         onClick={onClick}
         className={`
            py-2 px-1 text-xs font-medium rounded-lg border transition-all
            ${selected ? 'bg-[#004e89] text-white border-[#004e89] shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:bg-blue-50'}
         `}
      >
         {time}
      </button>
   )
}

function SummaryItem({ icon: Icon, label, value, sub }: any) {
   return (
      <div className="flex gap-4">
         <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 text-[#004e89]">
            <Icon size={20} />
         </div>
         <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">{label}</p>
            <p className="text-sm font-bold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500">{sub}</p>
         </div>
      </div>
   )
}

function VisitCard({ doctor, type, date, status, statusColor }: any) {
   return (
      <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
         <div className="flex justify-between items-start mb-2">
            <div>
               <h4 className="font-bold text-sm text-gray-900">{doctor}</h4>
               <p className="text-xs text-gray-500">{type}</p>
            </div>
            <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${statusColor}`}>
               {status}
            </span>
         </div>
         
         <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
            <Clock size={12} />
            {date}
         </div>

         <div className="flex gap-3">
            <button className="text-[10px] font-bold text-[#004e89] hover:underline">Reschedule</button>
            <button className="text-[10px] font-bold text-red-500 hover:underline">Cancel</button>
         </div>
      </div>
   )
}

