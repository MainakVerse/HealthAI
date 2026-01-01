'use client';

import React, { useState, useMemo } from 'react';
import { 
  Wallet, 
  CreditCard, 
  ShieldCheck, 
  Download, 
  Plus, 
  MoreHorizontal, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  Search,
  FileText
} from 'lucide-react';

export default function FinancesPage() {
  const [timeRange, setTimeRange] = useState<'Yearly' | 'Quarterly' | 'Monthly'>('Yearly');

  // --- Dynamic Graph Data Logic ---
  const graphData = useMemo(() => {
    switch (timeRange) {
      case 'Quarterly':
        return {
          labels: ['Q1', 'Q2', 'Q3', 'Q4'],
          current: [25, 45, 30, 65], // 2023 Data
          prev: [20, 35, 45, 50],    // 2022 Data
        };
      case 'Monthly':
        return {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          current: [15, 35, 25, 60],
          prev: [20, 25, 40, 30],
        };
      case 'Yearly':
      default:
        return {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          current: [10, 25, 20, 45, 40, 60, 55, 75, 70, 65, 80, 90],
          prev: [15, 20, 25, 30, 35, 30, 40, 45, 40, 50, 55, 60],
        };
    }
  }, [timeRange]);

  return (
    <div className="p-6 max-w-[1600px] space-y-8 font-sans text-slate-600">
      
      {/* --- Header --- */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mr-16">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Financial Overview</h1>
          <p className="text-gray-500 mt-1">Track your healthcare spending and insurance coverage.</p>
        </div>
        
        <div className="flex items-center gap-3">
           <div className="flex bg-gray-100 p-1 rounded-xl">
              {(['Yearly', 'Quarterly', 'Monthly'] as const).map((range) => (
                 <button 
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                       timeRange === range ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                    }`}
                 >
                    {range}
                 </button>
              ))}
           </div>
           <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 font-bold text-xs rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
              <Download size={16} />
              Export
           </button>
        </div>
      </header>

      {/* --- KPI Cards --- */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Total Expenditure */}
         <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-40 relative overflow-hidden">
            <div className="absolute right-0 top-0 p-6 opacity-10">
               <Wallet size={64} className="text-[#004e89]" />
            </div>
            <div>
               <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Total Expenditure (YTD)</p>
               <h2 className="text-3xl font-bold text-gray-900">$12,450.00</h2>
            </div>
            <div className="flex items-center gap-2">
               <span className="flex items-center gap-1 text-red-500 text-xs font-bold bg-red-50 px-2 py-1 rounded-md">
                  <ArrowUpRight size={12} /> +12%
               </span>
               <span className="text-xs text-gray-400">vs last year</span>
            </div>
         </div>

         {/* Out of Pocket */}
         <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-40">
            <div className="flex justify-between items-start">
               <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Out of Pocket</p>
                  <h2 className="text-3xl font-bold text-gray-900">$2,100.00</h2>
               </div>
               <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                  <CreditCard size={20} />
               </div>
            </div>
            <div>
               <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2">
                  <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: '17%' }}></div>
               </div>
               <p className="text-xs text-gray-400 font-medium">17% of total spending</p>
            </div>
         </div>

         {/* Insurance Covered */}
         <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-40">
            <div className="flex justify-between items-start">
               <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Insurance Covered</p>
                  <h2 className="text-3xl font-bold text-gray-900">$10,350.00</h2>
               </div>
               <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                  <ShieldCheck size={20} />
               </div>
            </div>
            <div>
               <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2">
                  <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '83%' }}></div>
               </div>
               <p className="text-xs text-gray-400 font-medium">83% of total spending</p>
            </div>
         </div>
      </section>

      {/* --- Charts Section --- */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         
         {/* Line Chart (Center) - NOW DYNAMIC */}
         <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-8">
               <h3 className="text-lg font-bold text-gray-900">Spending Trends ({timeRange})</h3>
               <div className="flex items-center gap-4 text-xs font-medium">
                  <div className="flex items-center gap-2">
                     <span className="w-3 h-3 rounded-full bg-[#004e89]"></span> Current
                  </div>
                  <div className="flex items-center gap-2">
                     <span className="w-3 h-3 rounded-full bg-gray-300"></span> Previous
                  </div>
               </div>
            </div>
            
            {/* Pass the calculated graphData to the chart component */}
            <div className="w-full h-64 relative">
               <ResponsiveLineChart 
                  dataCurrent={graphData.current} 
                  dataPrev={graphData.prev} 
                  labels={graphData.labels} 
               />
            </div>
         </div>

         {/* Breakdown Donut Chart */}
         <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Breakdown</h3>
            
            <div className="flex-1 flex flex-col items-center justify-center mb-6">
               {/* CSS Conic Gradient Donut */}
               <div className="relative w-48 h-48 rounded-full" style={{
                  background: `conic-gradient(
                     #3b82f6 0% 45%,   /* Consultations 45% */
                     #60a5fa 45% 70%,  /* Medication 25% */
                     #93c5fd 70% 90%,  /* Diagnostics 20% */
                     #e2e8f0 90% 100%  /* Others 10% */
                  )`
               }}>
                  {/* Inner Circle for Donut Effect */}
                  <div className="absolute inset-4 bg-white rounded-full flex flex-col items-center justify-center z-10 shadow-inner">
                     <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Top Category</span>
                     <span className="text-lg font-bold text-gray-900">Consultations</span>
                  </div>
               </div>
            </div>

            {/* Custom Legend */}
            <div className="space-y-3">
               <LegendRow color="bg-blue-500" label="Consultations" value="45%" />
               <LegendRow color="bg-blue-400" label="Medication" value="25%" />
               <LegendRow color="bg-blue-300" label="Diagnostics" value="20%" />
               <LegendRow color="bg-gray-200" label="Others" value="10%" />
            </div>
         </div>
      </section>

      {/* --- Transactions Table --- */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
         <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">Recent Transactions</h3>
            <button className="flex items-center gap-2 bg-[#004e89] hover:bg-[#003d6b] text-white px-4 py-2 rounded-xl font-bold text-xs transition-colors shadow-sm">
               <Plus size={16} />
               Add Expense
            </button>
         </div>

         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="text-xs font-bold text-gray-400 uppercase bg-gray-50/50 border-b border-gray-50">
                     <th className="px-6 py-4 w-12">
                        <input type="checkbox" className="rounded border-gray-300 text-[#004e89] focus:ring-[#004e89]" />
                     </th>
                     <th className="px-6 py-4">Date</th>
                     <th className="px-6 py-4">Provider / Description</th>
                     <th className="px-6 py-4">Category</th>
                     <th className="px-6 py-4">Status</th>
                     <th className="px-6 py-4 text-right">Amount</th>
                     <th className="px-6 py-4"></th>
                  </tr>
               </thead>
               <tbody className="text-sm">
                  <TransactionRow 
                     date="Oct 24, 2023" provider="Dr. Sarah Smith" desc="General Checkup"
                     category="Consultation" status="Completed" amount="$150.00"
                  />
                  <TransactionRow 
                     date="Oct 20, 2023" provider="CVS Pharmacy #4392" desc="Prescription Refill - Amoxicillin"
                     category="Medication" status="Completed" amount="$45.50"
                  />
                  <TransactionRow 
                     date="Oct 15, 2023" provider="Quest Diagnostics" desc="Lipid Profile Lab Test"
                     category="Diagnostics" status="Processing" amount="$120.00"
                  />
                  <TransactionRow 
                     date="Sep 28, 2023" provider="City Hospital" desc="Emergency Room Visit"
                     category="Emergency" status="Completed" amount="$500.00"
                  />
                  <TransactionRow 
                     date="Sep 10, 2023" provider="Dr. Mark Lee" desc="Dermatology Consultation"
                     category="Consultation" status="Pending Insurance" amount="$200.00"
                  />
               </tbody>
            </table>
         </div>
      </section>

    </div>
  );
}

// --- Sub-components ---

function LegendRow({ color, label, value }: { color: string, label: string, value: string }) {
   return (
      <div className="flex items-center justify-between text-sm">
         <div className="flex items-center gap-3">
            <span className={`w-3 h-3 rounded-full ${color}`}></span>
            <span className="text-gray-600 font-medium">{label}</span>
         </div>
         <span className="font-bold text-gray-900">{value}</span>
      </div>
   )
}

function TransactionRow({ date, provider, desc, category, status, amount }: any) {
   const statusColor = 
      status === 'Completed' ? 'bg-green-100 text-green-700' :
      status === 'Processing' ? 'bg-blue-100 text-blue-700' :
      'bg-orange-100 text-orange-700';

   return (
      <tr className="hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0 group">
         <td className="px-6 py-4">
            <input type="checkbox" className="rounded border-gray-300 text-[#004e89] focus:ring-[#004e89]" />
         </td>
         <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{date}</td>
         <td className="px-6 py-4">
            <p className="font-bold text-gray-900">{provider}</p>
            <p className="text-xs text-gray-500">{desc}</p>
         </td>
         <td className="px-6 py-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
               {category}
            </span>
         </td>
         <td className="px-6 py-4">
            <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${statusColor}`}>
               {status}
            </span>
         </td>
         <td className="px-6 py-4 text-right font-bold text-gray-900">{amount}</td>
         <td className="px-6 py-4 text-right">
            <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
               <MoreHorizontal size={16} />
            </button>
         </td>
      </tr>
   )
}

// --- Custom SVG Line Chart Component (Dynamic) ---
interface ChartProps {
  dataCurrent: number[];
  dataPrev: number[];
  labels: string[];
}

function ResponsiveLineChart({ dataCurrent, dataPrev, labels }: ChartProps) {
   // Generate SVG path from data points
   const createPath = (data: number[]) => {
      // Assuming data values are 0-100 for simplicity (normalized)
      const width = 100; // viewBox width
      const height = 100; // viewBox height
      
      // Calculate step based on number of data points
      // If only 1 data point, avoid division by zero
      const step = data.length > 1 ? width / (data.length - 1) : width;
      
      const points = data.map((val, i) => {
         const x = i * step;
         const y = height - val; // Invert Y because SVG 0 is top
         return `${x},${y}`;
      });

      if (points.length === 0) return '';

      // Create smooth bezier curve
      let d = `M ${points[0]}`;
      for (let i = 1; i < points.length; i++) {
         const [x0, y0] = points[i - 1].split(',').map(Number);
         const [x1, y1] = points[i].split(',').map(Number);
         // Control points for smooth curve
         const cp1x = x0 + (x1 - x0) / 2;
         const cp2x = x1 - (x1 - x0) / 2;
         d += ` C ${cp1x},${y0} ${cp2x},${y1} ${x1},${y1}`;
      }
      return d;
   };

   return (
      <svg className="w-full h-full overflow-visible transition-all duration-500" viewBox="0 0 100 100" preserveAspectRatio="none">
         {/* Grid Lines */}
         <line x1="0" y1="25" x2="100" y2="25" stroke="#f3f4f6" strokeWidth="0.5" />
         <line x1="0" y1="50" x2="100" y2="50" stroke="#f3f4f6" strokeWidth="0.5" />
         <line x1="0" y1="75" x2="100" y2="75" stroke="#f3f4f6" strokeWidth="0.5" />
         
         {/* Previous Line (Gray) */}
         <path 
            d={createPath(dataPrev)} 
            fill="none" 
            stroke="#cbd5e1" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeDasharray="4 4"
            className="transition-all duration-700 ease-in-out"
         />

         {/* Current Line (Blue - Main) */}
         <path 
            d={createPath(dataCurrent)} 
            fill="none" 
            stroke="#004e89" 
            strokeWidth="2" 
            strokeLinecap="round" 
            className="drop-shadow-md transition-all duration-700 ease-in-out"
         />

         {/* X Axis Labels */}
         <g className="text-[3px] text-gray-400 font-medium" style={{ transform: 'translateY(110px)' }}>
            {labels.map((label, i) => {
               // Calculate position based on data length
               const xPos = labels.length > 1 ? i * (100 / (labels.length - 1)) : 50;
               return (
                  <text key={label} x={`${xPos}%`} textAnchor="middle">{label}</text>
               );
            })}
         </g>
      </svg>
   )
}