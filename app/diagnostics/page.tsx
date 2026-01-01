'use client';

import React, { useState } from 'react';
import { 
  FlaskConical, 
  Plus, 
  Upload, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Clock, 
  ChevronRight, 
  ChevronLeft,
  Calendar,
  MapPin,
  X,
  FileText,
  CheckCircle2,
  Activity,
  AlertCircle
} from 'lucide-react';

// --- Types ---
type TestStatus = 'Processing' | 'Scheduled' | 'Completed';
type ReportStatus = 'Ready to Download' | 'Viewed' | 'Pending';

interface ActiveTest {
  id: number;
  name: string;
  lab: string;
  date: string;
  status: TestStatus;
  progress: number; // percentage
  currentStage: string;
}

interface ReportItem {
  id: number;
  name: string;
  type: string;
  date: string;
  lab: string;
  status: ReportStatus;
}

// --- Mock Data ---
const mockActiveTests: ActiveTest[] = [
  {
    id: 1, name: 'Full Body Checkup', lab: 'Quest Diagnostics', date: 'Oct 26, 2023',
    status: 'Processing', progress: 65, currentStage: 'Analyzing Samples'
  },
  {
    id: 2, name: 'MRI Scan - Knee', lab: 'City Imaging Center', date: 'Nov 02, 2023',
    status: 'Scheduled', progress: 15, currentStage: 'Appointment Confirmed'
  }
];

// Generate 25 history items for pagination testing
const mockReportHistory: ReportItem[] = Array.from({ length: 25 }, (_, i) => {
    const statuses: ReportStatus[] = ['Ready to Download', 'Viewed', 'Pending'];
    const types = ['Blood Test', 'Urine Analysis', 'Imaging'];
    const type = types[i % 3];
    const status = statuses[i % 3];
    
    return {
        id: i + 1,
        name: `Test Report ${i + 1} - ${['CBC', 'Lipid Panel', 'Thyroid', 'Vitamin D'][i%4]}`,
        type: type,
        date: `Oct ${25 - i}, 2023`,
        lab: ['LabCorp', 'Quest Diagnostics', 'Hospital Lab'][i%3],
        status: status
    };
});

// Helper to get mock result details based on type
const getMockResults = (type: string) => {
  if (type === 'Blood Test') return [
    { param: 'Hemoglobin', value: '14.2 g/dL', range: '13.5 - 17.5', status: 'Normal' },
    { param: 'WBC Count', value: '6.5 K/uL', range: '4.5 - 11.0', status: 'Normal' },
    { param: 'Platelets', value: '250 K/uL', range: '150 - 450', status: 'Normal' },
    { param: 'RBC Count', value: '4.8 M/uL', range: '4.5 - 5.9', status: 'Normal' },
  ];
  if (type === 'Urine Analysis') return [
     { param: 'Color', value: 'Pale Yellow', range: '-', status: 'Normal' },
     { param: 'pH', value: '6.0', range: '4.5 - 8.0', status: 'Normal' },
     { param: 'Glucose', value: 'Negative', range: 'Negative', status: 'Normal' },
     { param: 'Protein', value: 'Trace', range: 'Negative', status: 'Attention' },
  ];
   // Default/Imaging
   return [
     { param: 'Finding', value: 'No significant abnormalities detected.', range: '-', status: 'Normal' },
     { param: 'Impression', value: 'Normal study. No acute fractures or dislocations.', range: '-', status: 'Normal' },
   ];
}

export default function DiagnosticsPage() {
  // --- State ---
  // Modals
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  
  // View Report State
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<ReportItem | null>(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // --- Handlers ---
  const handleViewReport = (report: ReportItem) => {
    setSelectedReport(report);
    setIsViewModalOpen(true);
  };

  // --- Pagination Logic ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = mockReportHistory.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(mockReportHistory.length / itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="p-6 max-w-[1600px] space-y-8 font-sans text-slate-600">
      
      {/* --- Header --- */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mr-16">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Diagnostics</h1>
          <p className="text-gray-500 mt-1">Manage your lab tests, view reports, and track status.</p>
        </div>
        
        <div className="flex gap-3">
           <button 
             onClick={() => setIsUploadModalOpen(true)}
             className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-xl font-medium hover:bg-gray-50 transition-colors"
           >
              <Upload className="w-4 h-4" />
              Upload Report
           </button>
           <button 
             onClick={() => setIsBookModalOpen(true)}
             className="flex items-center gap-2 bg-[#004e89] hover:bg-[#003d6b] text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm shadow-blue-900/10"
           >
              <Plus className="w-5 h-5" />
              Book New Test
           </button>
        </div>
      </header>

      {/* --- Active Tests Section --- */}
      <section>
         <h2 className="text-lg font-bold text-gray-900 mb-4">Active Tests</h2>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockActiveTests.map(test => (
               <ActiveTestCard key={test.id} test={test} />
            ))}
            {/* Add a placeholder for booking if needed */}
            <button 
               onClick={() => setIsBookModalOpen(true)}
               className="border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-gray-400 hover:border-[#004e89] hover:text-[#004e89] transition-colors h-[180px]"
            >
               <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center">
                  <Plus size={24} />
               </div>
               <span className="font-medium">Schedule another test</span>
            </button>
         </div>
      </section>

      {/* --- Reports History Table --- */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
         {/* Table Header with Search/Filter */}
         <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between md:items-center gap-4">
            <h3 className="text-lg font-bold text-gray-900">Recent Reports</h3>
            <div className="flex gap-3">
               <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input 
                    type="text" 
                    placeholder="Search reports..." 
                    className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:ring-2 focus:ring-[#004e89] outline-none"
                  />
               </div>
               <button className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100">
                  <Filter size={16} />
                  Filter
               </button>
            </div>
         </div>

         {/* Table Content */}
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="text-xs font-bold text-gray-400 uppercase border-b border-gray-50 bg-gray-50/50">
                     <th className="px-6 py-4">Test Name</th>
                     <th className="px-6 py-4">Date</th>
                     <th className="px-6 py-4">Lab/Center</th>
                     <th className="px-6 py-4">Status</th>
                     <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
               </thead>
               <tbody className="text-sm">
                  {currentItems.map((item) => (
                     <tr key={item.id} className="hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0">
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#004e89] flex items-center justify-center">
                                 <FlaskConical size={18} />
                              </div>
                              <div>
                                 <p className="font-bold text-gray-900">{item.name}</p>
                                 <p className="text-xs text-gray-500">{item.type}</p>
                              </div>
                           </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                           <div className="flex items-center gap-2">
                              <Calendar size={14} className="text-gray-400" />
                              {item.date}
                           </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{item.lab}</td>
                        <td className="px-6 py-4">
                           <ReportStatusBadge status={item.status} />
                        </td>
                        <td className="px-6 py-4 text-right">
                           <div className="flex items-center justify-end gap-2">
                              {item.status === 'Ready to Download' && (
                                 <button className="p-2 text-gray-400 hover:text-[#004e89] hover:bg-blue-50 rounded-lg transition-colors" title="Download PDF">
                                    <Download size={18} />
                                 </button>
                              )}
                              {item.status !== 'Pending' && (
                                 <button 
                                    onClick={() => handleViewReport(item)}
                                    className="p-2 text-gray-400 hover:text-[#004e89] hover:bg-blue-50 rounded-lg transition-colors" 
                                    title="View Report"
                                 >
                                    <Eye size={18} />
                                 </button>
                              )}
                              {item.status === 'Pending' && (
                                 <span className="text-xs text-gray-400 font-medium px-2">Waiting</span>
                              )}
                           </div>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>

         {/* Pagination Controls */}
         <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50/50">
            <span className="text-xs text-gray-500 font-medium">
               Showing <span className="font-bold text-gray-900">{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, mockReportHistory.length)}</span> of <span className="font-bold text-gray-900">{mockReportHistory.length}</span> items
            </span>
            
            <div className="flex items-center gap-2">
               <button 
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5 border border-gray-200 bg-white rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-1"
               >
                  <ChevronLeft size={14} /> Prev
               </button>
               <div className="flex gap-1">
                  {[...Array(totalPages)].map((_, i) => {
                     const pageNum = i + 1;
                     if (pageNum === 1 || pageNum === totalPages || (pageNum >= currentPage -1 && pageNum <= currentPage + 1)) {
                         return (
                            <button 
                               key={i}
                               onClick={() => setCurrentPage(pageNum)}
                               className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold transition-all ${
                                  currentPage === pageNum
                                     ? 'bg-[#004e89] text-white shadow-sm' 
                                     : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                               }`}
                            >
                               {pageNum}
                            </button>
                         );
                     } else if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
                         return <span key={i} className="text-gray-400 px-1">...</span>
                     }
                     return null;
                  })}
               </div>
               <button 
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1.5 border border-gray-200 bg-white rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-1"
               >
                  Next <ChevronRight size={14} />
               </button>
            </div>
         </div>
      </section>

      {/* --- MODALS --- */}

      {/* 1. Book Test Modal */}
      <Modal isOpen={isBookModalOpen} onClose={() => setIsBookModalOpen(false)} title="Book New Diagnostic Test">
         <div className="space-y-6">
            <div className="space-y-2">
               <label className="text-xs font-bold text-gray-700 uppercase">Test Type</label>
               <div className="relative">
                   <select className="w-full p-3 pl-10 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#004e89] appearance-none">
                      <option>Full Body Checkup</option>
                      <option>Blood Test (CBC)</option>
                      <option>Lipid Profile</option>
                      <option>MRI Scan</option>
                      <option>X-Ray</option>
                   </select>
                   <FlaskConical className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
               </div>
            </div>

             <div className="space-y-2">
               <label className="text-xs font-bold text-gray-700 uppercase">Preferred Lab / Center</label>
               <div className="relative">
                   <select className="w-full p-3 pl-10 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#004e89] appearance-none">
                      <option>Quest Diagnostics (0.8 mi)</option>
                      <option>LabCorp (1.2 mi)</option>
                      <option>City Hospital Imaging (2.5 mi)</option>
                   </select>
                   <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-sm font-bold text-gray-700">Preferred Date</label>
               <div className="relative">
                  <input type="date" className="w-full p-3 pl-10 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#004e89]" />
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
               </div>
            </div>

            <button 
              onClick={() => setIsBookModalOpen(false)}
              className="w-full py-3.5 bg-[#004e89] hover:bg-[#003d6b] text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-[0.98]"
            >
               Confirm Booking
            </button>
         </div>
      </Modal>

      {/* 2. Upload Report Modal */}
      <Modal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} title="Upload External Report">
         <div className="space-y-6">
            
            {/* File Drop Zone Visual */}
            <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 flex flex-col items-center justify-center text-center bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
               <div className="w-16 h-16 bg-blue-100 text-[#004e89] rounded-full flex items-center justify-center mb-4">
                  <Upload size={28} />
               </div>
               <p className="font-bold text-gray-900">Click to upload or drag and drop</p>
               <p className="text-xs text-gray-500 mt-1">PDF, JPG, or PNG (Max 5MB)</p>
               <input type="file" className="hidden" />
            </div>

            <div className="space-y-2">
               <label className="text-sm font-bold text-gray-700">Test Name / Description</label>
               <div className="relative">
                  <input type="text" placeholder="e.g., Annual Physical Results" className="w-full p-3 pl-10 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#004e89]" />
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-sm font-bold text-gray-700">Date of Test</label>
               <div className="relative">
                  <input type="date" className="w-full p-3 pl-10 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#004e89]" />
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
               </div>
            </div>

            <button 
              onClick={() => setIsUploadModalOpen(false)}
              className="w-full py-3.5 bg-[#004e89] hover:bg-[#003d6b] text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-[0.98]"
            >
               Upload File
            </button>
         </div>
      </Modal>

      {/* 3. View Report Modal (New) */}
      <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} title="Report Details">
         {selectedReport && (
            <div className="space-y-6">
               {/* Header Summary */}
               <div className="flex justify-between items-start p-4 bg-gray-50 rounded-xl">
                  <div>
                     <h3 className="font-bold text-gray-900">{selectedReport.name}</h3>
                     <p className="text-xs text-gray-500 mt-1">{selectedReport.lab} • {selectedReport.date}</p>
                  </div>
                  <ReportStatusBadge status={selectedReport.status} />
               </div>

               {/* Results Table (Mocked) */}
               <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                     <Activity size={16} className="text-[#004e89]" /> 
                     Results Summary
                  </h4>
                  <div className="border border-gray-200 rounded-xl overflow-hidden">
                     <table className="w-full text-left">
                        <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase">
                           <tr>
                              <th className="px-4 py-3">Parameter</th>
                              <th className="px-4 py-3">Value</th>
                              <th className="px-4 py-3">Ref Range</th>
                              <th className="px-4 py-3 text-right">Status</th>
                           </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-gray-100">
                           {getMockResults(selectedReport.type).map((result, idx) => (
                              <tr key={idx}>
                                 <td className="px-4 py-3 font-medium text-gray-900">{result.param}</td>
                                 <td className="px-4 py-3 text-gray-600">{result.value}</td>
                                 <td className="px-4 py-3 text-gray-400 text-xs">{result.range}</td>
                                 <td className="px-4 py-3 text-right">
                                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                                       result.status === 'Normal' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'
                                    }`}>
                                       {result.status}
                                    </span>
                                 </td>
                              </tr>
                           ))}
                        </tbody>
                     </table>
                  </div>
               </div>
               
               {/* Disclaimer */}
               <div className="flex gap-3 bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <AlertCircle size={20} className="text-[#004e89] shrink-0" />
                  <p className="text-xs text-blue-900 leading-relaxed">
                     This is a digital summary. Please consult your doctor for a detailed interpretation of these results.
                  </p>
               </div>

               <div className="flex gap-3">
                  <button className="flex-1 py-3 border border-gray-200 text-gray-700 font-bold text-sm rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                     <Download size={16} /> Download PDF
                  </button>
                  <button 
                     onClick={() => setIsViewModalOpen(false)}
                     className="flex-1 py-3 bg-[#004e89] text-white font-bold text-sm rounded-xl hover:bg-[#003d6b] transition-colors"
                  >
                     Close
                  </button>
               </div>
            </div>
         )}
      </Modal>

    </div>
  );
}

// --- Sub-Components ---

function ActiveTestCard({ test }: { test: ActiveTest }) {
   const statusColors = {
      'Processing': 'bg-blue-50 text-[#004e89] border-blue-100',
      'Scheduled': 'bg-orange-50 text-orange-600 border-orange-100',
      'Completed': 'bg-green-50 text-green-600 border-green-100'
   };

   const progressColor = test.status === 'Scheduled' ? 'bg-orange-400' : 'bg-[#004e89]';

   return (
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm h-[180px] flex flex-col justify-between">
         <div>
            <div className="flex justify-between items-start mb-3">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500">
                     <FlaskConical size={20} />
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-900 line-clamp-1">{test.name}</h3>
                     <div className="flex items-center gap-2 text-xs text-gray-500">
                        <MapPin size={12} /> {test.lab}
                     </div>
                  </div>
               </div>
               <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${statusColors[test.status]}`}>
                  {test.status}
               </span>
            </div>
         </div>

         <div>
            <div className="flex justify-between text-xs font-medium mb-1.5">
               <span className="text-gray-500">{test.currentStage}</span>
               <span className="font-bold text-gray-900">{test.progress}%</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
               <div 
                  className={`h-full rounded-full transition-all duration-500 ${progressColor}`} 
                  style={{ width: `${test.progress}%` }}
               ></div>
            </div>
            <div className="flex items-center gap-1 mt-3 text-xs text-gray-400">
               <Calendar size={12} />
               {test.status === 'Scheduled' ? 'Scheduled for:' : 'Started on:'} {test.date}
            </div>
         </div>
      </div>
   );
}

function ReportStatusBadge({ status }: { status: ReportStatus }) {
    if (status === 'Ready to Download') {
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-100">
                <CheckCircle2 size={12} /> Ready
            </span>
        );
    } else if (status === 'Viewed') {
         return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#004e89] border border-blue-100">
                <Eye size={12} /> Viewed
            </span>
        );
    } else {
         return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-500 border border-gray-200">
                <Clock size={12} /> Pending
            </span>
        );
    }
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
            <h3 className="font-bold text-gray-900 line-clamp-1">{title}</h3>
            <button onClick={onClose} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors text-gray-500 flex-shrink-0">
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