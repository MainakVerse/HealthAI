'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Plus, 
  Pill, 
  Clock, 
  User, 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle, 
  X,
  MapPin,
  Calendar,
  FileText
} from 'lucide-react';

// --- Types ---
type ActiveMed = {
  id: number;
  name: string;
  dosage: string;
  form: string;
  frequency: string;
  doctor: string;
  pillsRemaining: number;
  totalPills: number;
  status: 'Active' | 'Low Stock';
  refillStatus: 'Available' | 'Too Early' | 'Urgent';
};

type HistoryItem = {
  id: number;
  name: string;
  details: string;
  date: string;
  doctor: string;
  status: 'Ready for Pickup' | 'Archived' | 'Processing';
};

export default function PrescriptionsPage() {
  // --- State ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  
  // Modals
  const [isRefillModalOpen, setIsRefillModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedMed, setSelectedMed] = useState<ActiveMed | null>(null);

  // --- Mock Data ---
  const activeRegimen: ActiveMed[] = [
    {
      id: 1, name: 'Lisinopril', dosage: '10mg', form: 'Tablet',
      frequency: 'Take 1x Daily (Morning)', doctor: 'Dr. Sarah Jenkins',
      pillsRemaining: 12, totalPills: 30, status: 'Active', refillStatus: 'Available'
    },
    {
      id: 2, name: 'Metformin', dosage: '500mg', form: 'Tablet',
      frequency: 'Take 2x Daily (with meals)', doctor: 'Dr. Mark Lee',
      pillsRemaining: 45, totalPills: 60, status: 'Active', refillStatus: 'Too Early'
    },
    {
      id: 3, name: 'Atorvastatin', dosage: '20mg', form: 'Tablet',
      frequency: 'Take 1x Daily (Evening)', doctor: 'Dr. Sarah Jenkins',
      pillsRemaining: 3, totalPills: 30, status: 'Low Stock', refillStatus: 'Urgent'
    }
  ];

  // Generate 12 history items for pagination demo
  const historyData: HistoryItem[] = [
    { id: 1, name: 'Amoxicillin', details: '500mg • Antibiotic', date: 'Oct 24, 2023', doctor: 'Dr. Mark Lee', status: 'Ready for Pickup' },
    { id: 2, name: 'Robitussin AC', details: '10ml • Syrup', date: 'Sep 12, 2023', doctor: 'Dr. Sarah Jenkins', status: 'Archived' },
    { id: 3, name: 'Ibuprofen', details: '800mg • Tablet', date: 'Aug 05, 2023', doctor: 'Dr. Mark Lee', status: 'Archived' },
    { id: 4, name: 'Hydrocortisone', details: '1% • Cream', date: 'Jun 20, 2023', doctor: 'Dr. Emily Chen', status: 'Archived' },
    { id: 5, name: 'Azithromycin', details: '250mg • Tablet', date: 'May 15, 2023', doctor: 'Dr. Mark Lee', status: 'Archived' },
    { id: 6, name: 'Prednisone', details: '10mg • Tablet', date: 'Apr 02, 2023', doctor: 'Dr. Sarah Jenkins', status: 'Archived' },
    { id: 7, name: 'Lisinopril', details: '10mg • Tablet', date: 'Mar 10, 2023', doctor: 'Dr. Sarah Jenkins', status: 'Archived' },
    { id: 8, name: 'Metformin', details: '500mg • Tablet', date: 'Feb 22, 2023', doctor: 'Dr. Mark Lee', status: 'Archived' },
    { id: 9, name: 'Vitamin D3', details: '5000IU • Capsule', date: 'Jan 05, 2023', doctor: 'Dr. Emily Chen', status: 'Archived' },
    { id: 10, name: 'Albuterol', details: '90mcg • Inhaler', date: 'Dec 12, 2022', doctor: 'Dr. Sarah Jenkins', status: 'Archived' },
    { id: 11, name: 'Omeprazole', details: '20mg • Capsule', date: 'Nov 28, 2022', doctor: 'Dr. Mark Lee', status: 'Archived' },
    { id: 12, name: 'Gabapentin', details: '300mg • Capsule', date: 'Oct 15, 2022', doctor: 'Dr. Emily Chen', status: 'Archived' },
  ];

  // --- Pagination Logic ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = historyData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(historyData.length / itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleRefillRequest = (med?: ActiveMed) => {
    if (med) setSelectedMed(med);
    setIsRefillModalOpen(true);
  };

  return (
    <div className="p-6 max-w-[1600px] space-y-8 font-sans text-slate-600">
      
      {/* --- Header --- */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mr-16">
        <h1 className="text-2xl font-bold text-gray-900">Prescriptions</h1>
        
        <div className="flex items-center gap-4 flex-1 md:flex-none">
           <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search medications..." 
                className="w-full pl-9 pr-4 py-2.5 bg-gray-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-[#004e89] outline-none"
              />
           </div>
           
           <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
           </button>
           
           <button 
             onClick={() => handleRefillRequest()}
             className="flex items-center gap-2 bg-[#004e89] hover:bg-[#003d6b] text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm whitespace-nowrap"
           >
              <Plus className="w-5 h-5" />
              Request New Refill
           </button>
        </div>
      </header>

      {/* --- Active Regimen Grid --- */}
      <section>
        <div className="flex justify-between items-end mb-4">
           <h2 className="text-lg font-bold text-gray-900">Active Regimen</h2>
           <button className="text-sm font-medium text-[#004e89] hover:underline">View Schedule</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeRegimen.map((med) => (
             <ActiveMedCard 
               key={med.id} 
               med={med} 
               onRefill={() => handleRefillRequest(med)} 
             />
          ))}
        </div>
      </section>

      {/* --- Refill Ready Banner --- */}
      <section className="bg-blue-50 border border-blue-100 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
         <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#004e89] rounded-lg flex items-center justify-center text-white shadow-md">
               <Pill size={20} />
            </div>
            <div>
               <h3 className="font-bold text-[#004e89] text-base">Refill Ready for Pickup</h3>
               <p className="text-sm text-gray-600">Your prescription for <span className="font-bold">Amoxicillin (500mg)</span> is ready at CVS Pharmacy #4392.</p>
            </div>
         </div>
         <button 
           onClick={() => setIsDetailsModalOpen(true)}
           className="text-sm font-bold text-[#004e89] hover:underline px-4 py-2"
         >
            View Details
         </button>
      </section>

      {/* --- Prescription History Table --- */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
         <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">Prescription History</h3>
            <div className="flex gap-2">
               <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-2 outline-none focus:border-[#004e89]">
                  <option>Last 6 Months</option>
                  <option>Last Year</option>
                  <option>All Time</option>
               </select>
            </div>
         </div>

         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="text-xs font-bold text-gray-400 uppercase border-b border-gray-50">
                     <th className="px-6 py-4">Medication</th>
                     <th className="px-6 py-4">Prescribed Date</th>
                     <th className="px-6 py-4">Doctor</th>
                     <th className="px-6 py-4">Status</th>
                     <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
               </thead>
               <tbody className="text-sm">
                  {currentItems.map((item) => (
                     <tr key={item.id} className="hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0 group">
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                                 <Pill size={14} />
                              </div>
                              <div>
                                 <p className="font-bold text-gray-900">{item.name}</p>
                                 <p className="text-xs text-gray-500">{item.details}</p>
                              </div>
                           </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{item.date}</td>
                        <td className="px-6 py-4 text-gray-600">{item.doctor}</td>
                        <td className="px-6 py-4">
                           <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                              item.status === 'Ready for Pickup' 
                                 ? 'bg-blue-50 text-[#004e89] border-blue-100'
                                 : item.status === 'Processing'
                                 ? 'bg-orange-50 text-orange-600 border-orange-100'
                                 : 'bg-gray-100 text-gray-500 border-gray-200'
                           }`}>
                              {item.status}
                           </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <button className="text-gray-400 hover:text-[#004e89] p-1 rounded-md hover:bg-gray-100 transition-colors">
                              <MoreVertical size={16} />
                           </button>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>

         {/* Pagination Controls */}
         <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
            <span className="text-xs text-gray-500 font-medium">
               Showing <span className="font-bold text-gray-900">{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, historyData.length)}</span> of <span className="font-bold text-gray-900">{historyData.length}</span> items
            </span>
            
            <div className="flex items-center gap-2">
               <button 
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5 border border-gray-200 bg-white rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
               >
                  Previous
               </button>
               <div className="flex gap-1">
                  {[...Array(totalPages)].map((_, i) => (
                     <button 
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-bold transition-all ${
                           currentPage === i + 1 
                              ? 'bg-[#004e89] text-white shadow-sm' 
                              : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                     >
                        {i + 1}
                     </button>
                  ))}
               </div>
               <button 
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1.5 border border-gray-200 bg-white rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
               >
                  Next
               </button>
            </div>
         </div>
      </section>

      {/* --- MODALS --- */}

      {/* 1. Request Refill Modal */}
      <Modal isOpen={isRefillModalOpen} onClose={() => setIsRefillModalOpen(false)} title="Request Refill">
         <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-4">
               <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#004e89] shadow-sm flex-shrink-0">
                  <Pill size={20} />
               </div>
               <div>
                  <h4 className="font-bold text-[#004e89]">{selectedMed ? selectedMed.name : 'Select Medication'}</h4>
                  <p className="text-xs text-gray-600 mt-1">
                     {selectedMed ? `${selectedMed.dosage} • ${selectedMed.frequency}` : 'Choose a med from the list below'}
                  </p>
               </div>
            </div>

            {!selectedMed && (
               <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">Select Medication</label>
                  <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#004e89]">
                     <option>Lisinopril (10mg)</option>
                     <option>Metformin (500mg)</option>
                     <option>Atorvastatin (20mg)</option>
                  </select>
               </div>
            )}

            <div className="space-y-2">
               <label className="text-xs font-bold text-gray-500 uppercase">Select Pharmacy</label>
               <div className="p-3 border border-gray-200 rounded-xl flex justify-between items-center hover:border-[#004e89] cursor-pointer transition-colors bg-white">
                  <div className="flex items-center gap-3">
                     <MapPin size={18} className="text-gray-400" />
                     <div className="text-sm">
                        <p className="font-bold text-gray-900">CVS Pharmacy #4392</p>
                        <p className="text-xs text-gray-500">123 Main St • 0.8 miles away</p>
                     </div>
                  </div>
                  <CheckCircle2 size={18} className="text-[#004e89]" />
               </div>
            </div>

            <button 
               onClick={() => setIsRefillModalOpen(false)}
               className="w-full py-3.5 bg-[#004e89] hover:bg-[#003d6b] text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-[0.98]"
            >
               Confirm Request
            </button>
         </div>
      </Modal>

      {/* 2. Details Modal */}
      <Modal isOpen={isDetailsModalOpen} onClose={() => setIsDetailsModalOpen(false)} title="Prescription Details">
         <div className="space-y-6">
            <div className="flex justify-between items-start">
               <div>
                  <h3 className="text-xl font-bold text-gray-900">Amoxicillin</h3>
                  <p className="text-sm text-gray-500">500mg • Capsule</p>
               </div>
               <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                  Ready for Pickup
               </span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
               <div className="p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">Prescribed By</p>
                  <p className="font-bold text-gray-900">Dr. Mark Lee</p>
               </div>
               <div className="p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">Date Prescribed</p>
                  <p className="font-bold text-gray-900">Oct 24, 2023</p>
               </div>
               <div className="p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">Rx Number</p>
                  <p className="font-bold text-gray-900">#8392011</p>
               </div>
               <div className="p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">Quantity</p>
                  <p className="font-bold text-gray-900">30 Capsules</p>
               </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
               <h4 className="font-bold text-gray-900 text-sm mb-2">Pickup Location</h4>
               <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#004e89] mt-0.5" />
                  <div>
                     <p className="text-sm font-bold text-gray-800">CVS Pharmacy #4392</p>
                     <p className="text-xs text-gray-500">123 Main St, Springfield, IL</p>
                     <p className="text-xs text-[#004e89] mt-1 font-bold cursor-pointer hover:underline">Get Directions</p>
                  </div>
               </div>
            </div>

            <button 
               className="w-full py-3 border border-gray-200 text-gray-700 font-bold text-sm rounded-xl hover:bg-gray-50 transition-colors"
               onClick={() => setIsDetailsModalOpen(false)}
            >
               Close
            </button>
         </div>
      </Modal>

    </div>
  );
}

// --- SUB-COMPONENTS ---

function ActiveMedCard({ med, onRefill }: { med: ActiveMed, onRefill: () => void }) {
   const percentage = (med.pillsRemaining / med.totalPills) * 100;
   const isLow = percentage < 25;

   return (
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-full">
         <div>
            <div className="flex justify-between items-start mb-4">
               <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isLow ? 'bg-yellow-50 text-yellow-600' : 'bg-blue-50 text-[#004e89]'}`}>
                     <Pill size={20} />
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-900">{med.name}</h3>
                     <p className="text-xs text-gray-500">{med.dosage} • {med.form}</p>
                  </div>
               </div>
               <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${isLow ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                  {med.status}
               </span>
            </div>

            <div className="space-y-2 mb-6">
               <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Clock size={14} className="text-gray-400" />
                  {med.frequency}
               </div>
               <div className="flex items-center gap-2 text-xs text-gray-600">
                  <User size={14} className="text-gray-400" />
                  {med.doctor}
               </div>
            </div>

            <div className="mb-6">
               <div className="flex justify-between text-xs font-medium mb-1.5">
                  <span className={isLow ? 'text-yellow-600 font-bold' : 'text-gray-500'}>
                     {med.pillsRemaining} pills remaining
                  </span>
                  <span className="text-gray-400">{med.refillStatus}</span>
               </div>
               <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                     className={`h-full rounded-full transition-all duration-500 ${isLow ? 'bg-yellow-400' : 'bg-[#004e89]'}`} 
                     style={{ width: `${percentage}%` }}
                  ></div>
               </div>
            </div>
         </div>

         {med.refillStatus === 'Too Early' ? (
            <button disabled className="w-full py-2.5 bg-gray-100 text-gray-400 font-bold text-sm rounded-xl cursor-not-allowed">
               Refill too early
            </button>
         ) : med.refillStatus === 'Urgent' ? (
            <button onClick={onRefill} className="w-full py-2.5 bg-[#004e89] hover:bg-[#003d6b] text-white font-bold text-sm rounded-xl transition-colors shadow-md shadow-blue-900/10">
               Request Refill
            </button>
         ) : (
            <button onClick={onRefill} className="w-full py-2.5 border border-gray-200 text-gray-700 font-bold text-sm rounded-xl hover:bg-gray-50 transition-colors">
               Refill Now
            </button>
         )}
      </div>
   );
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