'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Search, 
  MapPin, 
  Star, 
  Calendar, 
  Clock, 
  Filter, 
  X, 
  MessageSquare, 
  Phone, 
  Navigation, 
  User, 
  CheckCircle2,
  ChevronRight,
  Smile,
  HeartHandshake
} from 'lucide-react';

export default function BookCompounderPage() {
  // Modal States
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  
  // Mock Data for Booking Modal
  const [selectedPharmacy, setSelectedPharmacy] = useState<string>('');

  // Motivation Phrases Logic
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

  const motivationPhrases = [
    <>Don't fear the injection,<br/> it's just an ant bite! 🐜</>,
    <>Laughter is the best medicine,<br/> but this shot works faster! 💉</>,
    <>Close your eyes and think of pizza...<br/> it will be over in a blink! 🍕</>
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhraseIndex((prevIndex) => (prevIndex + 1) % motivationPhrases.length);
    }, 4000); // Changes every 4 seconds

    return () => clearInterval(interval);
  }, [motivationPhrases.length]);

  const openBooking = (name: string) => {
    setSelectedPharmacy(name);
    setIsBookingOpen(true);
  };

  return (
    <div className="p-6 max-w-[1600px] space-y-8 font-sans text-slate-600 relative">
      
      {/* --- Page Header --- */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mr-16">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Compounder Services</h1>
          <p className="text-gray-500 mt-1">Book sample collection or home care visits from accredited professionals.</p>
        </div>
        
        <button className="flex items-center gap-2 text-[#004e89] font-medium hover:underline bg-white px-4 py-2 rounded-lg border border-transparent hover:border-blue-100 transition-colors">
          <HistoryIcon className="w-4 h-4" />
          View Past Appointments
        </button>
      </header>

      {/* --- Search Section --- */}
      <section className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center">
        {/* Search Input Trigger */}
        <div 
          className="flex-1 relative w-full" 
          onClick={() => setIsSearchOpen(true)}
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search by pharmacy name, service type, or zip code" 
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#004e89]/20 cursor-pointer"
            readOnly
          />
        </div>

        {/* Date Picker Simulator */}
        <button className="flex items-center gap-2 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm text-gray-600 hover:bg-gray-100 transition-colors min-w-[140px]">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span>Any date</span>
        </button>

        {/* Search Button */}
        <button className="px-8 py-3 bg-[#004e89] hover:bg-[#003d6b] text-white font-bold text-sm rounded-xl transition-colors shadow-sm shadow-blue-900/10">
          Search
        </button>
      </section>

      {/* --- Main Content Grid --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Column: Pharmacy List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-gray-900 text-lg">Nearby Providers (4)</h3>
            <div className="flex gap-2">
               <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg"><ListIcon size={18} /></button>
               <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg"><MapIcon size={18} /></button>
            </div>
          </div>

          {/* Provider Card 1 */}
          <PharmacyCard 
            image="/placeholder-pharmacy1.jpg"
            name="Apex Custom Compounds"
            address="123 Health Ave, Suite 100 • 0.8 miles away"
            rating="4.9"
            reviews="210"
            tags={['Hormonal', 'Veterinary']}
            accredited
            onBook={() => openBooking('Apex Custom Compounds')}
          />

          {/* Provider Card 2 */}
          <PharmacyCard 
            image="/placeholder-pharmacy2.jpg"
            name="MediMix Solutions"
            address="450 Wellness Blvd • 2.4 miles away"
            rating="4.6"
            reviews="85"
            tags={['Pediatric', 'Dermatology']}
            trusted
            onBook={() => openBooking('MediMix Solutions')}
          />

          {/* Provider Card 3 */}
          <PharmacyCard 
            image="/placeholder-pharmacy3.jpg"
            name="Elite Rx Compounding"
            address="890 Innovation Dr • 5.1 miles away"
            rating="4.2"
            reviews="42"
            tags={['Pain Management']}
            onBook={() => openBooking('Elite Rx Compounding')}
          />
        </div>

        {/* Right Column: Tracker, Help & Motivation */}
        <div className="space-y-6">
          
          {/* --- Compounder Travel Tracker --- */}
          <div className="bg-white p-0 rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
             <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
               <h3 className="font-bold text-gray-900">Live Tracker</h3>
               <span className="flex items-center gap-1.5 px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full animate-pulse">
                 <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                 En Route
               </span>
             </div>
             
             {/* Map Placeholder */}
             <div className="h-40 bg-blue-50 relative w-full group">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/city-map.png')] opacity-20"></div>
                {/* Path Line */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                   <path d="M 50 150 Q 100 50 250 80" stroke="#004e89" strokeWidth="3" fill="none" strokeDasharray="6 4" />
                </svg>
                {/* Compounder Pin */}
                <div className="absolute top-[65px] right-[60px] w-8 h-8 bg-[#004e89] rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white z-10">
                   <Navigation size={14} className="fill-white" />
                </div>
                {/* Home Pin */}
                <div className="absolute bottom-[20px] left-[40px] w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-md z-10"></div>
             </div>

             <div className="p-5">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden relative border border-gray-100">
                      {/* Avatar */}
                      <Image src="https://i.pravatar.cc/150?u=driver" alt="Driver" fill className="object-cover" />
                   </div>
                   <div>
                      <h4 className="font-bold text-gray-900 text-sm">Michael Ross</h4>
                      <p className="text-xs text-gray-500">Phlebotomist • Arriving in 12 mins</p>
                   </div>
                   <button className="ml-auto w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[#004e89] hover:bg-blue-50 transition-colors">
                      <Phone size={14} />
                   </button>
                </div>

                <div className="space-y-4 relative pl-4 border-l-2 border-gray-100 ml-2">
                   <div className="relative">
                      <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-gray-200 border-2 border-white"></div>
                      <p className="text-xs text-gray-400">Order Confirmed • 10:00 AM</p>
                   </div>
                   <div className="relative">
                      <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-gray-200 border-2 border-white"></div>
                      <p className="text-xs text-gray-400">Departed Lab • 10:30 AM</p>
                   </div>
                   <div className="relative">
                      <div className="absolute -left-[23px] top-0 w-4 h-4 rounded-full bg-[#004e89] border-2 border-white shadow-sm flex items-center justify-center">
                         <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      </div>
                      <p className="text-xs font-bold text-[#004e89]">On the way</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">Estimated arrival: 10:55 AM</p>
                   </div>
                </div>
             </div>
          </div>

          {/* --- Need Help Card --- */}
          <div className="bg-[#004e89] p-6 rounded-2xl shadow-sm text-white">
             <div className="flex items-center gap-3 mb-3">
               <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                  <MessageSquare size={20} className="text-white" />
               </div>
               <div>
                  <h3 className="font-bold text-lg">Need Help?</h3>
                  <p className="text-xs text-blue-200">24/7 Support for your care</p>
               </div>
             </div>
             
             <p className="text-sm text-blue-100 mb-6 leading-relaxed">
               Not sure which service you need? Chat with our care coordinator to find the right specialist.
             </p>

             <button 
               onClick={() => setIsHelpOpen(true)}
               className="w-full py-3 bg-white text-[#004e89] font-bold text-sm rounded-xl hover:bg-blue-50 transition-colors"
             >
                Start Chat
             </button>
          </div>

          {/* --- FUNNY MOTIVATIONS (Rotating) --- */}
          <div className="relative overflow-hidden bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-2xl border border-orange-100 shadow-sm group flex flex-col justify-center">
             {/* Decorative Background Elements */}
             <div className="bg-yellow-200 rounded-full opacity-20 blur-xl"></div>
             <div className="relative z-10 flex flex-col items-center text-center transition-opacity duration-500 ease-in-out">
                
                
                <div className="text-sm text-gray-600 font-medium italic relative px-2 py-2 flex items-center justify-center">
                   <span className="text-2xl text-orange-300 absolute -top-1 -left-1">“</span>
                   <span>{motivationPhrases[currentPhraseIndex]}</span>
                   <span className="text-2xl text-orange-300 absolute -bottom-2 -right-1">”</span>
                </div>

              
             </div>
          </div>

        </div>
      </div>

      {/* --- MODALS --- */}

      {/* 1. Search Modal */}
      <Modal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} title="Search Providers">
        <div className="space-y-4">
           <div className="relative">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
             <input 
               type="text" 
               placeholder="Type to search..." 
               className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#004e89]"
               autoFocus
             />
           </div>
           
           <div>
             <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Recent Searches</h4>
             <div className="space-y-1">
                {['Hormone Replacement', 'Pediatric Compounding', 'Pet Meds'].map((item) => (
                  <button key={item} className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg text-sm text-gray-600 transition-colors group">
                     <span className="flex items-center gap-3">
                        <Clock size={14} className="text-gray-400" />
                        {item}
                     </span>
                     <ChevronRight size={14} className="text-gray-300 group-hover:text-gray-500" />
                  </button>
                ))}
             </div>
           </div>
        </div>
      </Modal>

      {/* 2. Book Compounder Modal */}
      <Modal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} title="Book Appointment">
         <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
               <MapPin className="text-[#004e89] mt-0.5" size={18} />
               <div>
                  <h4 className="text-sm font-bold text-[#004e89]">{selectedPharmacy}</h4>
                  <p className="text-xs text-gray-500 mt-1">Provider selected for visit</p>
               </div>
            </div>

            <div className="space-y-3">
               <label className="text-sm font-bold text-gray-700">Select Service Type</label>
               <div className="grid grid-cols-2 gap-3">
                  <button className="p-3 border-2 border-[#004e89] bg-blue-50 text-[#004e89] rounded-xl text-sm font-bold text-center">
                     Sample Collection
                  </button>
                  <button className="p-3 border border-gray-200 hover:border-gray-300 rounded-xl text-sm font-medium text-gray-600 text-center">
                     Home Care Visit
                  </button>
               </div>
            </div>

            <div className="space-y-3">
               <label className="text-sm font-bold text-gray-700">Preferred Date & Time</label>
               <div className="flex gap-3">
                  <input type="date" className="flex-1 p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#004e89]" />
                  <input type="time" className="flex-1 p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#004e89]" />
               </div>
            </div>

            <button 
              onClick={() => setIsBookingOpen(false)}
              className="w-full py-3.5 bg-[#004e89] hover:bg-[#003d6b] text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-[0.98]"
            >
               Confirm Booking
            </button>
         </div>
      </Modal>

      {/* 3. Need Help Modal */}
      <Modal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} title="Support Chat">
         <div className="h-[300px] flex flex-col">
            <div className="flex-1 bg-gray-50 rounded-xl p-4 overflow-y-auto space-y-4 mb-4 border border-gray-100">
               <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#004e89] flex items-center justify-center flex-shrink-0">
                     <MessageSquare size={14} className="text-white" />
                  </div>
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm text-sm text-gray-600 max-w-[80%]">
                     Hello! I'm the Care Assistant. How can I help you with your booking today?
                  </div>
               </div>
            </div>
            <div className="flex gap-2">
               <input 
                  type="text" 
                  placeholder="Type a message..." 
                  className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#004e89]"
               />
               <button className="px-4 py-2 bg-[#004e89] text-white rounded-xl hover:bg-[#003d6b] transition-colors">
                  <ChevronRight size={20} />
               </button>
            </div>
         </div>
      </Modal>

    </div>
  );
}

// --- SUB-COMPONENTS ---

function PharmacyCard({ image, name, address, rating, reviews, tags, accredited, trusted, onBook }: any) {
   return (
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6">
         {/* Image Section */}
         <div className="w-full md:w-48 h-48 md:h-auto bg-gray-200 rounded-xl relative overflow-hidden flex-shrink-0 group">
             {/* Replace with actual image */}
             <div className="absolute inset-0 bg-gray-300 flex items-center justify-center text-gray-400">
                <span className="text-xs">Pharmacy Image</span>
             </div>
             {/* Use Next Image in real implementation */}
             {/* <Image src={image} alt={name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" /> */}
         </div>

         {/* Content Section */}
         <div className="flex-1 flex flex-col justify-between py-1">
            <div>
               <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-gray-900 text-lg">{name}</h3>
                  {accredited && (
                     <span className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-wide rounded-md border border-green-100">
                        <CheckCircle2 size={12} /> Accredited
                     </span>
                  )}
                  {trusted && (
                     <span className="px-2 py-1 bg-blue-50 text-[#004e89] text-[10px] font-bold uppercase tracking-wide rounded-md border border-blue-100">
                        Trusted
                     </span>
                  )}
               </div>
               
               <p className="text-sm text-gray-500 mb-2">{address}</p>
               
               <div className="flex items-center gap-1 mb-4">
                  <Star className="fill-yellow-400 text-yellow-400 w-4 h-4" />
                  <span className="font-bold text-gray-900 text-sm">{rating}</span>
                  <span className="text-gray-400 text-sm">({reviews} reviews)</span>
               </div>

               <div className="flex flex-wrap gap-2 mb-6">
                  {tags.map((tag: string) => (
                     <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-lg">
                        {tag}
                     </span>
                  ))}
               </div>
            </div>

            <div className="flex gap-3">
               <button 
                  onClick={onBook}
                  className="flex-1 py-2.5 bg-[#004e89] hover:bg-[#003d6b] text-white font-bold text-sm rounded-xl transition-colors shadow-md shadow-blue-900/10"
               >
                  Book Appointment
               </button>
               <button className="px-6 py-2.5 border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold text-sm rounded-xl transition-colors">
                  Details
               </button>
            </div>
         </div>
      </div>
   )
}

function Modal({ isOpen, onClose, title, children }: any) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
         className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
         onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl transform transition-all relative overflow-hidden flex flex-col max-h-[90vh]">
         {/* Header */}
         <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h3 className="font-bold text-gray-900">{title}</h3>
            <button onClick={onClose} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
               <X size={16} />
            </button>
         </div>
         
         {/* Body */}
         <div className="p-6 overflow-y-auto">
            {children}
         </div>
      </div>
    </div>
  );
}

// Icons placeholders for simple use
function HistoryIcon({ className }: { className?: string }) {
   return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.76 9.76 0 0 0-3.38.6"/><path d="M3 6v6h6"/><path d="M12 7v5l4 2"/></svg>
}

function ListIcon({ size }: { size?: number }) {
   return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>
}

function MapIcon({ size }: { size?: number }) {
   return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></svg>
}