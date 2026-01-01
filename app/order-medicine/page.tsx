'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { 
  Search, 
  ShoppingCart, 
  Truck, 
  Upload, 
  Plus, 
  Minus, 
  ChevronRight, 
  Filter,
  Package,
  CreditCard,
  Lock,
  Phone,
  MapPin,
  CheckCircle2,
  Clock
} from 'lucide-react';

// --- Types ---
type Medicine = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'Prescription' | 'OTC' | 'Vitamins';
  tag: 'Rx Req' | 'OTC' | 'Vitamin';
  image: string; // Placeholder path
  rating: number;
};

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  details: string;
};

// --- Mock Data ---
const allMedicines: Medicine[] = [
  { id: 1, name: 'Ibuprofen 200mg', description: 'Pain reliever/fever reducer (NSAID). 100 Coated Tablets.', price: 8.99, category: 'OTC', tag: 'OTC', image: '/placeholder-ibuprofen.jpg', rating: 4.8 },
  { id: 2, name: 'Lipitor 20mg', description: 'Atorvastatin Calcium. Cholesterol lowering medication.', price: 24.50, category: 'Prescription', tag: 'Rx Req', image: '/placeholder-lipitor.jpg', rating: 4.9 },
  { id: 3, name: 'Vitamin C 1000mg', description: 'Immune support supplement. 120 Tablets.', price: 12.99, category: 'Vitamins', tag: 'Vitamin', image: '/placeholder-vitc.jpg', rating: 4.7 },
  { id: 4, name: 'Amoxicillin 500mg', description: 'Antibiotic treatment for bacterial infections.', price: 15.00, category: 'Prescription', tag: 'Rx Req', image: '/placeholder-amox.jpg', rating: 4.5 },
  { id: 5, name: 'Band-Aid Brand', description: 'Flexible Fabric Adhesive Bandages. 100 Count.', price: 6.50, category: 'OTC', tag: 'OTC', image: '/placeholder-bandaid.jpg', rating: 4.9 },
  { id: 6, name: 'Multivitamin Men', description: 'Daily multivitamin for men\'s health. 90 Gummies.', price: 18.99, category: 'Vitamins', tag: 'Vitamin', image: '/placeholder-multi.jpg', rating: 4.6 },
  { id: 7, name: 'Benadryl Allergy', description: 'Diphenhydramine HCl 25 mg. 24 Tablets.', price: 5.99, category: 'OTC', tag: 'OTC', image: '/placeholder-benadryl.jpg', rating: 4.8 },
  { id: 8, name: 'Lisinopril 10mg', description: 'ACE inhibitor for high blood pressure.', price: 9.00, category: 'Prescription', tag: 'Rx Req', image: '/placeholder-lisinopril.jpg', rating: 4.7 },
];

export default function OrderMedicinePage() {
  // --- State ---
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Prescription' | 'OTC' | 'Vitamins'>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Cart State (Mocked Initial Data)
  const [cart, setCart] = useState<CartItem[]>([
    { id: 101, name: 'Hydrocortisone Cream', price: 14.00, quantity: 1, image: '/placeholder-cream.jpg', details: '1 oz Tube' },
    { id: 102, name: 'Band-Aid Brand', price: 6.50, quantity: 1, image: '/placeholder-bandaid.jpg', details: '60 Count, Assorted' }
  ]);

  // --- Filtering & Searching Logic ---
  const filteredMedicines = useMemo(() => {
    return allMedicines.filter(med => {
      const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            med.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || med.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // --- Pagination Logic ---
  const totalPages = Math.ceil(filteredMedicines.length / itemsPerPage);
  const currentItems = filteredMedicines.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // --- Cart Logic ---
  const addToCart = (med: Medicine) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === med.id);
      if (existing) {
        return prev.map(item => item.id === med.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: med.id, name: med.name, price: med.price, quantity: 1, image: med.image, details: med.description.split('.')[0] }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const cartSubtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = cartSubtotal > 35 ? 0 : 5.99;
  const total = cartSubtotal + shipping;

  return (
    <div className="p-6 max-w-[1600px] space-y-8 font-sans text-slate-600">
      
      {/* --- Page Header --- */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mr-16">
        <div>
           <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
              <span>Home</span>
              <ChevronRight size={12} />
              <span className="font-medium text-gray-900">Order Medicine</span>
           </div>
           <h1 className="text-2xl font-bold text-gray-900">Order Medicine</h1>
           <p className="text-gray-500 mt-1">Manage prescriptions, browse OTC medications, and track deliveries.</p>
        </div>
        
        {/* Search Widget */}
        <div className="relative w-full md:w-96">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
           <input 
             type="text" 
             placeholder="Search medicines, brands, symptoms..." 
             value={searchQuery}
             onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
             className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#004e89] shadow-sm"
           />
        </div>
      </header>

      {/* --- KPI Cards --- */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <KPICard 
           label="Active Orders" 
           value="2" 
           icon={Truck} 
           iconColor="text-blue-600" 
           iconBg="bg-blue-50" 
         />
         <KPICard 
           label="Pending Refills" 
           value="4" 
           icon={Package} 
           iconColor="text-orange-600" 
           iconBg="bg-orange-50" 
         />
         <KPICard 
           label="Total Saved" 
           value="$45.00" 
           icon={CreditCard} 
           iconColor="text-green-600" 
           iconBg="bg-green-50" 
         />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* --- Left Column: Main Content --- */}
        <div className="lg:col-span-2 space-y-8">
           
           {/* Upload Banner */}
           <div className="bg-gradient-to-r from-[#004e89] to-[#003d6b] rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
              <div>
                 <h3 className="text-xl font-bold mb-2">Have a Doctor's Prescription?</h3>
                 <p className="text-blue-100 text-sm max-w-lg">
                    Upload your prescription directly and let our pharmacists handle the rest. We verify and prepare your order instantly.
                 </p>
              </div>
              <button className="flex items-center gap-2 bg-white text-[#004e89] px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors shadow-sm whitespace-nowrap">
                 <Upload size={18} />
                 Upload Now
              </button>
           </div>

           {/* Quick Reorder */}
           <section>
              <div className="flex justify-between items-center mb-4">
                 <h3 className="font-bold text-gray-900 text-lg">Quick Reorder</h3>
                 <button className="text-xs font-bold text-[#004e89] hover:underline">View All</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <QuickReorderCard 
                    name="Amoxicillin 500mg" 
                    details="30 Capsules • Prescribed by Dr. Smith" 
                    image="/placeholder-amox.jpg" 
                 />
                 <QuickReorderCard 
                    name="Lisinopril 10mg" 
                    details="90 Tablets • Refill due in 3 days" 
                    image="/placeholder-lisinopril.jpg" 
                 />
              </div>
           </section>

           {/* Browse Medicines */}
           <section>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                 <h3 className="font-bold text-gray-900 text-lg">Browse Medicines</h3>
                 
                 {/* Filters */}
                 <div className="flex p-1 bg-gray-100 rounded-lg">
                    {['All', 'Prescription', 'OTC', 'Vitamins'].map((cat) => (
                       <button
                          key={cat}
                          onClick={() => { setSelectedCategory(cat as any); setCurrentPage(1); }}
                          className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                             selectedCategory === cat 
                                ? 'bg-[#004e89] text-white shadow-sm' 
                                : 'text-gray-500 hover:text-gray-900'
                          }`}
                       >
                          {cat}
                       </button>
                    ))}
                 </div>
              </div>

              {/* Medicine Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                 {currentItems.length > 0 ? (
                    currentItems.map((med) => (
                       <MedicineCard key={med.id} med={med} onAdd={() => addToCart(med)} />
                    ))
                 ) : (
                    <div className="col-span-full py-12 text-center text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                       <p>No medicines found matching your search.</p>
                    </div>
                 )}
              </div>

              {/* Pagination Controls */}
              {filteredMedicines.length > 0 && (
                <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl">
                   <span className="text-xs text-gray-500 font-medium">
                      Showing <span className="font-bold text-gray-900">{(currentPage - 1) * itemsPerPage + 1}-{Math.min(currentPage * itemsPerPage, filteredMedicines.length)}</span> of <span className="font-bold text-gray-900">{filteredMedicines.length}</span> results
                   </span>
                   
                   <div className="flex gap-2">
                      <button 
                         onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                         disabled={currentPage === 1}
                         className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                      >
                         Prev
                      </button>
                      <button 
                         onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                         disabled={currentPage === totalPages}
                         className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                      >
                         Next
                      </button>
                   </div>
                </div>
              )}
           </section>

        </div>

        {/* --- Right Column: Sidebar --- */}
        <div className="space-y-6">
           
           {/* Track Order Widget */}
           <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="font-bold text-gray-900">Track Order #4821</h3>
                 <button className="text-xs font-bold text-[#004e89] hover:underline">Details</button>
              </div>

              {/* Timeline */}
              <div className="relative pl-4 border-l-2 border-gray-100 space-y-8 ml-2 mb-6">
                 {/* Step 1 */}
                 <div className="relative">
                    <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-green-500 border-2 border-white shadow-sm"></div>
                    <p className="text-xs font-bold text-green-600">Order Placed</p>
                    <p className="text-[10px] text-gray-400">Oct 24, 10:30 AM</p>
                 </div>
                 {/* Step 2 (Active) */}
                 <div className="relative">
                    <div className="absolute -left-[23px] top-0 w-4 h-4 rounded-full bg-[#004e89] border-2 border-white shadow-sm flex items-center justify-center">
                       <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    </div>
                    <p className="text-xs font-bold text-[#004e89]">Out for Delivery</p>
                    <p className="text-[10px] text-gray-400">Expected by 4:00 PM Today</p>
                 </div>
                 {/* Step 3 */}
                 <div className="relative">
                    <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-gray-200 border-2 border-white"></div>
                    <p className="text-xs font-medium text-gray-400">Delivered</p>
                 </div>
              </div>

              {/* Courier Info */}
              <div className="bg-gray-50 rounded-xl p-3 flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden relative">
                       {/* Placeholder for courier image */}
                       <div className="absolute inset-0 bg-gray-300 flex items-center justify-center text-[8px] text-gray-500">Img</div>
                    </div>
                    <div>
                       <p className="text-xs font-bold text-gray-900">James D.</p>
                       <p className="text-[10px] text-gray-500">Your Courier</p>
                    </div>
                 </div>
                 <button className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#004e89] hover:bg-blue-50">
                    <Phone size={14} />
                 </button>
              </div>
           </div>

           {/* Cart Widget */}
           <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                 <div className="flex items-center gap-2">
                    <ShoppingCart size={18} className="text-[#004e89]" />
                    <h3 className="font-bold text-gray-900">Your Cart</h3>
                 </div>
                 <span className="bg-blue-50 text-[#004e89] text-[10px] font-bold px-2 py-1 rounded-md">
                    {cart.length} Items
                 </span>
              </div>

              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
                 {cart.map((item) => (
                    <div key={item.id} className="flex gap-3">
                       <div className="w-12 h-12 bg-gray-100 rounded-lg flex-shrink-0 relative overflow-hidden">
                          {/* Placeholder Image */}
                          <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-[8px]">Img</div>
                       </div>
                       <div className="flex-1">
                          <h4 className="text-xs font-bold text-gray-900 line-clamp-1">{item.name}</h4>
                          <p className="text-[10px] text-gray-500 mb-2">{item.details}</p>
                          
                          <div className="flex items-center justify-between">
                             <div className="flex items-center bg-gray-50 rounded-md border border-gray-100">
                                <button 
                                  onClick={() => updateQuantity(item.id, -1)}
                                  className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-gray-900"
                                >
                                   <Minus size={10} />
                                </button>
                                <span className="text-xs font-medium w-4 text-center">{item.quantity}</span>
                                <button 
                                  onClick={() => updateQuantity(item.id, 1)}
                                  className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-gray-900"
                                >
                                   <Plus size={10} />
                                </button>
                             </div>
                             <span className="text-xs font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>

              {/* Summary */}
              <div className="space-y-2 pt-4 border-t border-gray-100 text-xs text-gray-500 mb-6">
                 <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium text-gray-900">${cartSubtotal.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-medium text-green-600">{shipping === 0 ? 'Free' : `$${shipping}`}</span>
                 </div>
                 <div className="flex justify-between text-sm font-bold text-gray-900 pt-2">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                 </div>
              </div>

              <button className="w-full py-3 bg-[#004e89] hover:bg-[#003d6b] text-white font-bold text-sm rounded-xl transition-colors shadow-lg shadow-blue-900/10 flex items-center justify-center gap-2">
                 Checkout
                 <ChevronRight size={16} />
              </button>
              
              <div className="flex justify-center gap-2 mt-4 text-[10px] text-gray-400">
                 <Lock size={12} />
                 Secure Payment with SSL
              </div>
           </div>

        </div>
      </div>
    </div>
  );
}

// --- Sub-components ---

function KPICard({ label, value, icon: Icon, iconColor, iconBg }: any) {
   return (
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
         <div>
            <p className="text-xs text-gray-500 font-medium mb-1">{label}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
         </div>
         <div className={`w-10 h-10 rounded-xl ${iconBg} ${iconColor} flex items-center justify-center`}>
            <Icon size={20} />
         </div>
      </div>
   )
}

function QuickReorderCard({ name, details, image }: any) {
   return (
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 hover:border-blue-100 transition-colors">
         <div className="w-12 h-12 bg-gray-100 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
             {/* Placeholder */}
             <span className="text-[8px] text-gray-400">Img</span>
         </div>
         <div className="flex-1">
            <h4 className="font-bold text-sm text-gray-900">{name}</h4>
            <p className="text-xs text-gray-500 mb-2">{details}</p>
            <button className="px-3 py-1 bg-blue-50 text-[#004e89] text-xs font-bold rounded-md hover:bg-blue-100 transition-colors">
               Reorder
            </button>
         </div>
      </div>
   )
}

function MedicineCard({ med, onAdd }: { med: Medicine, onAdd: () => void }) {
   return (
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col h-full hover:shadow-md transition-shadow">
         <div className="flex justify-between items-start mb-3">
             <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                med.tag === 'Rx Req' ? 'bg-red-50 text-red-600' : 
                med.tag === 'Vitamin' ? 'bg-yellow-50 text-yellow-600' : 'bg-blue-50 text-blue-600'
             }`}>
                {med.tag}
             </span>
         </div>
         
         <div className="w-full h-32 bg-gray-50 rounded-xl mb-4 flex items-center justify-center overflow-hidden relative group">
             {/* Placeholder */}
             <div className="absolute inset-0 bg-gray-100 flex items-center justify-center text-gray-400 text-xs">Product Image</div>
             {/* Use Next/Image in production */}
             {/* <Image src={med.image} alt={med.name} fill className="object-contain p-4" /> */}
         </div>

         <div className="flex-1">
            <h4 className="font-bold text-gray-900 mb-1">{med.name}</h4>
            <p className="text-xs text-gray-500 line-clamp-2 mb-3">{med.description}</p>
         </div>

         <div className="flex items-center justify-between pt-3 border-t border-gray-50">
            <span className="font-bold text-gray-900 text-lg">${med.price.toFixed(2)}</span>
            <button 
               onClick={onAdd}
               className="flex items-center gap-1.5 px-3 py-1.5 border border-[#004e89] text-[#004e89] rounded-lg text-xs font-bold hover:bg-[#004e89] hover:text-white transition-colors"
            >
               <ShoppingCart size={14} />
               Add
            </button>
         </div>
      </div>
   )
}