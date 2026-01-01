'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Phone, 
  MapPin, 
  Share2, 
  X, 
  AlertCircle, 
  User, 
  Activity, 
  Copy,
  Navigation,
  Siren,
  Bell
} from 'lucide-react';

export default function CallAmbulancePage() {
  // Simulator state for the ambulance movement
  const [eta, setEta] = useState(8);
  const [progress, setProgress] = useState(30);

  // Simulate ambulance getting closer
  useEffect(() => {
    const timer = setInterval(() => {
      setEta((prev) => (prev > 1 ? prev - 1 : 1));
      setProgress((prev) => (prev < 90 ? prev + 5 : 90));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p-6 max-w-[1600px] space-y-6 font-sans text-slate-600">
      
      {/* --- Page Header --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-bold text-gray-900">Emergency Assistance</h1>
           <div className="flex items-center gap-2 mt-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <p className="text-sm font-bold text-red-600 uppercase tracking-wide">Ambulance Dispatched • En Route</p>
           </div>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 font-bold text-sm rounded-lg hover:bg-gray-50 transition-colors">
           <X size={16} />
           Exit Emergency Mode
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* --- Left Column: Map & Location --- */}
        <div className="lg:col-span-2 space-y-6">
           
           {/* 1. Live Tracking Map (Replaces Call 911 Button) */}
           <div className="bg-white p-1 rounded-3xl border border-gray-200 shadow-sm overflow-hidden relative h-[400px] group">
              {/* Map Background Layer */}
              <div className="absolute inset-0 bg-blue-50">
                 {/* Map Pattern Overlay */}
                 <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/city-map.png')]"></div>
                 
                 {/* Roads / Path Simulation */}
                 <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <path 
                      d="M -50 200 Q 150 150 400 200 T 800 250" 
                      fill="none" 
                      stroke="#cbd5e1" 
                      strokeWidth="20" 
                      strokeLinecap="round"
                    />
                    <path 
                      d="M -50 200 Q 150 150 400 200 T 800 250" 
                      fill="none" 
                      stroke="#ef4444" 
                      strokeWidth="4" 
                      strokeDasharray="10 10"
                      className="animate-pulse"
                    />
                 </svg>

                 {/* Destination Pin (User) */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white px-3 py-1 rounded-full shadow-md text-xs font-bold text-gray-800 whitespace-nowrap">
                       Your Location
                    </div>
                 </div>

                 {/* Ambulance Icon (Moving) */}
                 <div 
                    className="absolute top-[45%] z-20 transition-all duration-[3000ms] ease-linear flex flex-col items-center"
                    style={{ left: `${progress}%` }}
                 >
                    <div className="w-12 h-12 bg-white rounded-full border-4 border-red-500 shadow-xl flex items-center justify-center relative">
                       <Siren className="text-red-500 fill-red-500 animate-pulse" size={20} />
                       {/* Radar Effect */}
                       <div className="absolute inset-0 rounded-full border-2 border-red-500 opacity-50 animate-ping"></div>
                    </div>
                    <div className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 shadow-sm">
                       Unit 42
                    </div>
                 </div>
              </div>

              {/* Map Status Overlay (Top Left) */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-sm border border-gray-100 max-w-xs z-30">
                 <h3 className="text-sm font-bold text-gray-900 mb-1">Arriving in {eta} min</h3>
                 <p className="text-xs text-gray-500 mb-3">Unit #42 • Paramedic Team A</p>
                 <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                 </div>
              </div>

              {/* Driver/Contact Overlay (Bottom Right) */}
              <div className="absolute bottom-4 right-4 bg-white p-3 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-3 z-30">
                 <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 relative overflow-hidden">
                     {/* Placeholder for driver */}
                     <div className="absolute inset-0 flex items-center justify-center text-[8px] text-gray-500">Photo</div>
                 </div>
                 <div>
                    <p className="text-xs font-bold text-gray-900">John D.</p>
                    <p className="text-[10px] text-gray-500">Lead Paramedic</p>
                 </div>
                 <button className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center hover:bg-green-600 transition-colors shadow-sm">
                    <Phone size={14} />
                 </button>
              </div>
           </div>

           {/* 2. Current Location Details */}
           <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-6 items-center">
              <div className="w-full md:w-1/3 h-32 bg-gray-100 rounded-xl relative overflow-hidden">
                 {/* Mini Map Static Placeholder */}
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/city-map.png')] opacity-40"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-white/80 px-2 py-1 rounded text-[10px] font-bold text-gray-500">Live Tracking Active</span>
                 </div>
              </div>
              
              <div className="flex-1 w-full">
                 <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2 text-[#004e89] font-bold text-xs uppercase tracking-wide">
                       <Navigation size={14} />
                       Current Location
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400">
                       <Share2 size={16} /> {/* Changed from Pencil to Share/Edit logic */}
                    </button>
                 </div>
                 
                 <h2 className="text-xl font-bold text-gray-900 mb-1">123 Main Street, Apt 4B</h2>
                 <p className="text-gray-500 mb-4">New York, NY 10001</p>
                 
                 <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                    <code className="text-xs text-gray-600 font-mono flex-1">Lat: 40.7128° N, Long: 74.0060° W</code>
                    <button className="p-1.5 hover:bg-gray-200 rounded text-gray-500">
                       <Copy size={14} />
                    </button>
                 </div>

                 <button className="w-full mt-4 py-3 bg-[#004e89] text-white font-bold text-sm rounded-xl hover:bg-[#003d6b] transition-colors shadow-md shadow-blue-900/10">
                    Share Location Update
                 </button>
              </div>
           </div>
        </div>

        {/* --- Right Column: Medical ID & Contacts --- */}
        <div className="space-y-6">
           
           {/* Medical ID Card (Dark Blue) */}
           <div className="bg-[#004e89] rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                 <div className="flex items-center gap-2 font-bold text-sm">
                    <Activity size={18} />
                    Medical ID
                 </div>
                 <span className="px-2 py-1 bg-white/10 rounded-md text-[10px] font-mono border border-white/20">
                    ID #8492-A
                 </span>
              </div>

              <div className="flex items-center gap-4 mb-6">
                 <div className="w-16 h-16 rounded-full border-2 border-white/30 p-0.5">
                    <div className="w-full h-full rounded-full bg-gray-300 relative overflow-hidden">
                       {/* Placeholder for User Image */}
                       <Image src="https://i.pravatar.cc/150?u=alex" alt="John Doe" fill className="object-cover" />
                    </div>
                 </div>
                 <div>
                    <h2 className="text-xl font-bold">John Doe</h2>
                    <p className="text-blue-200 text-sm">Male • 42 Years • 185 lbs</p>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                 <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                    <p className="text-[10px] text-blue-200 uppercase tracking-wider mb-1">Blood Type</p>
                    <p className="text-lg font-bold">O+</p>
                 </div>
                 <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                    <p className="text-[10px] text-blue-200 uppercase tracking-wider mb-1">Donor Status</p>
                    <p className="text-lg font-bold">Yes</p>
                 </div>
              </div>

              <div className="mb-4">
                 <p className="text-[10px] text-blue-200 uppercase tracking-wider mb-2">Critical Allergies</p>
                 <div className="flex gap-2">
                    <span className="px-3 py-1.5 bg-red-500/20 border border-red-500/50 text-red-100 text-xs font-bold rounded-lg flex items-center gap-1">
                       <AlertCircle size={12} /> Penicillin
                    </span>
                    <span className="px-3 py-1.5 bg-red-500/20 border border-red-500/50 text-red-100 text-xs font-bold rounded-lg flex items-center gap-1">
                       <AlertCircle size={12} /> Peanuts
                    </span>
                 </div>
              </div>

              <div>
                 <p className="text-[10px] text-blue-200 uppercase tracking-wider mb-2">Conditions</p>
                 <div className="flex gap-2 flex-wrap">
                    <span className="px-3 py-1.5 bg-white/10 text-white text-xs font-medium rounded-lg">Type 1 Diabetes</span>
                    <span className="px-3 py-1.5 bg-white/10 text-white text-xs font-medium rounded-lg">Hypertension</span>
                 </div>
              </div>
           </div>

           {/* Emergency Contacts */}
           <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                 <User size={18} className="text-gray-400" />
                 Emergency Contacts
              </h3>

              <div className="space-y-4">
                 <ContactItem 
                    name="Jane Doe" 
                    relation="Wife • ICE" 
                    image="https://i.pravatar.cc/150?u=jane"
                    isNotify 
                 />
                 <ContactItem 
                    name="Michael Doe" 
                    relation="Brother" 
                    image="https://i.pravatar.cc/150?u=mike"
                 />
                 <ContactItem 
                    name="Dr. Sarah Smith" 
                    relation="Cardiologist" 
                    isDoctor 
                 />
              </div>

              <button className="w-full mt-6 py-3 border border-dashed border-gray-300 text-gray-500 font-bold text-sm rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-colors">
                 + Add Emergency Contact
              </button>
           </div>

        </div>
      </div>

      {/* --- Bottom Instructions Banner --- */}
      <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-start">
         <div className="flex items-center gap-2 text-orange-600 font-bold shrink-0">
            <AlertCircle size={20} />
            While you wait for help:
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <InstructionStep num="1" text="Unlock your front door and turn on outside lights." />
            <InstructionStep num="2" text="Gather any current medications or insurance cards." />
            <InstructionStep num="3" text="Keep pets secured in a separate room." />
         </div>
      </div>

    </div>
  );
}

// --- Sub-Components ---

function ContactItem({ name, relation, image, isNotify, isDoctor }: any) {
   return (
      <div className="flex items-center justify-between">
         <div className="flex items-center gap-3">
            {isDoctor ? (
               <div className="w-10 h-10 rounded-full bg-blue-50 text-[#004e89] flex items-center justify-center font-bold text-xs border border-blue-100">
                  DR
               </div>
            ) : (
               <div className="w-10 h-10 rounded-full bg-gray-200 relative overflow-hidden border border-gray-100">
                  <Image src={image} alt={name} fill className="object-cover" />
               </div>
            )}
            <div>
               <p className="text-sm font-bold text-gray-900">{name}</p>
               <p className="text-xs text-gray-500">{relation}</p>
            </div>
         </div>
         <div className="flex gap-2">
            {isNotify && (
               <button className="w-8 h-8 rounded-full bg-blue-50 text-[#004e89] flex items-center justify-center hover:bg-blue-100 transition-colors">
                  <Bell size={14} />
               </button>
            )}
            <button className="w-8 h-8 rounded-full bg-gray-50 text-gray-600 flex items-center justify-center hover:bg-gray-100 transition-colors border border-gray-200">
               <Phone size={14} />
            </button>
         </div>
      </div>
   )
}

function InstructionStep({ num, text }: { num: string, text: string }) {
   return (
      <div className="flex gap-3">
         <span className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-100 text-orange-600 font-bold text-xs flex items-center justify-center mt-0.5">
            {num}
         </span>
         <p className="text-sm text-gray-600 leading-snug">{text}</p>
      </div>
   )
}