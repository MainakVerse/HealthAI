'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Calendar,
  Plus,
  Flame,
  Droplet,
  Wheat,
  Cookie,
  MoreHorizontal,
  Check,
  Sparkles,
  GlassWater,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

export default function DietaryDirectionsPage() {
  // Mock state for shopping list items
  const [shoppingItems, setShoppingItems] = useState([
    { id: 1, label: 'Almond Milk (Unsweetened)', checked: false },
    { id: 2, label: 'Spinach (Fresh)', checked: false },
    { id: 3, label: 'Greek Yogurt', checked: true },
    { id: 4, label: 'Chicken Breast (1kg)', checked: false },
    { id: 5, label: 'Avocados (3 pack)', checked: false },
  ]);

  const toggleShoppingItem = (id: number) => {
    setShoppingItems(items =>
      items.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  return (
    <div className="p-6 max-w-[1600px] space-y-8 font-sans text-slate-600">
      
      {/* --- Page Header --- */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dietary Directions</h1>
          <p className="text-gray-500 mt-1">Good Morning, Alex! Stay on track with your nutrition.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-xl font-medium transition-colors hover:bg-gray-50 shadow-sm">
            <Calendar className="w-4 h-4 text-gray-500" />
            Today, Oct 24
          </button>
          <button className="flex items-center gap-2 bg-[#004e89] hover:bg-[#003d6b] text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm shadow-blue-900/10">
            <Plus className="w-5 h-5" />
            Log Meal
          </button>
          {/* Placeholder User Avatar */}
          <div className="w-10 h-10 rounded-full bg-orange-100 border-2 border-white shadow-sm overflow-hidden relative">
             <Image src="https://i.pravatar.cc/150?u=alex" alt="User" fill className="object-cover" />
          </div>
        </div>
      </header>

      {/* --- Macro Summary Cards --- */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MacroCard 
          icon={Flame} iconColor="text-orange-500" iconBg="bg-orange-50"
          label="Daily Calories" value="1,250" target="2,000" unit=""
          progress={62.5} progressColor="bg-orange-500"
          badge="+2% vs yst" badgeColor="bg-green-100 text-green-700"
        />
        <MacroCard 
          icon={Droplet} iconColor="text-blue-500" iconBg="bg-blue-50"
          label="Protein" value="85g" target="150g" unit=""
          progress={56.6} progressColor="bg-blue-500"
        />
        <MacroCard 
          icon={Wheat} iconColor="text-yellow-500" iconBg="bg-yellow-50"
          label="Carbs" value="120g" target="250g" unit=""
          progress={48} progressColor="bg-yellow-500"
        />
        <MacroCard 
          icon={Cookie} iconColor="text-red-500" iconBg="bg-red-50"
          label="Fats" value="45g" target="65g" unit=""
          progress={69} progressColor="bg-red-500"
        />
      </section>

      {/* --- Main Grid Content --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Column (Hydration, Meal Plan, AI Insight) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* 1. Hydration Tracker (Moved to Top) */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center justify-between">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center">
                   <Droplet className="text-sky-500 w-6 h-6 fill-sky-500" />
                </div>
                <div>
                   <h3 className="text-lg font-bold text-gray-900">Hydration Tracker</h3>
                   <p className="text-sm text-gray-500">5 of 8 glasses (1.2L / 2L)</p>
                </div>
             </div>

             <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                   {[...Array(8)].map((_, i) => (
                      <GlassWater key={i} size={20} className={i < 5 ? "text-sky-500 fill-sky-500" : "text-gray-200"} />
                   ))}
                </div>
                <button className="w-8 h-8 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center hover:bg-sky-200 transition-colors">
                   <Plus size={16} strokeWidth={3} />
                </button>
             </div>
          </section>

          {/* 2. Today's Meal Plan (Moved Below Hydration) */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Today's Meal Plan</h3>
                <button className="text-sm font-medium text-[#004e89] hover:underline">Edit Plan</button>
             </div>

             <div className="space-y-4">
                {/* Breakfast */}
                <MealCard 
                  image="/placeholder-oatmeal.jpg" // Ensure you have this image in public folder
                  type="BREAKFAST" time="08:00 AM"
                  title="Oatmeal with Berries & Nuts"
                  calories="350 kcal" macros="12g Protein • 45g Carbs"
                  isLogged={true}
                />
                
                {/* Lunch */}
                <MealCard 
                  image="/placeholder-salad.jpg" // Ensure you have this image in public folder
                  type="LUNCH" time="12:30 PM"
                  title="Grilled Chicken Caesar Salad"
                  calories="450 kcal" macros="35g Protein • 12g Carbs"
                  isLogged={false}
                />

                {/* Dinner */}
                <MealCard 
                  image="/placeholder-salmon.jpg" // Ensure you have this image in public folder
                  type="DINNER" time="07:00 PM"
                  title="Baked Salmon with Asparagus"
                  calories="520 kcal" macros="42g Protein • 5g Carbs"
                  isLogged={false} hideButton
                />
             </div>
          </section>

          {/* 3. AI Insight (Moved Here as Horizontal Panel) */}
          <div className="bg-[#0f4c81] p-8 rounded-2xl shadow-sm text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
             {/* Background Sparkles */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
             
             <div className="relative z-10 flex-1">
                <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="text-yellow-400 w-5 h-5 fill-yellow-400" />
                    <h3 className="font-bold text-sm uppercase tracking-wider">AI Insight</h3>
                </div>
                <p className="text-blue-100 text-sm leading-relaxed max-w-2xl">
                    Based on your last 3 days, your protein intake is slightly below goal. Try adding a protein shake or Greek yogurt as an afternoon snack today to hit your target.
                </p>
             </div>

             <button className="flex-shrink-0 px-6 py-3 bg-white/10 text-white font-bold text-sm rounded-xl hover:bg-white/20 transition-colors flex items-center gap-2 relative z-10 whitespace-nowrap">
                View Snack Ideas
                <ChevronRight size={14} />
             </button>
          </div>

        </div>

        {/* Right Column (Macros, Shopping) */}
        <div className="space-y-6">
          
          {/* Macro Distribution Card */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center">
             <h3 className="text-lg font-bold text-gray-900 mb-6 w-full text-left">Macro Distribution</h3>
             
             {/* Donut Chart Simulation */}
             <div className="relative w-48 h-48 rounded-full mb-8" style={{
                background: `conic-gradient(
                  #3b82f6 0% 35%,   /* Protein 35% */
                  #ef4444 35% 60%,  /* Fats 25% */
                  #eab308 60% 100%  /* Carbs 40% */
                )`
             }}>
                <div className="absolute inset-4 bg-white rounded-full flex flex-col items-center justify-center">
                   <span className="text-sm text-gray-400 font-medium uppercase tracking-wider">Remaining</span>
                   <span className="text-3xl font-bold text-gray-900">750</span>
                   <span className="text-sm text-gray-500">kcal</span>
                </div>
             </div>

             <div className="w-full space-y-3">
                <LegendItem color="bg-blue-500" label="Protein" value="35%" />
                <LegendItem color="bg-red-500" label="Fats" value="25%" />
                <LegendItem color="bg-yellow-500" label="Carbs" value="40%" />
             </div>
          </div>

          {/* Shopping List Card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Shopping List</h3>
                <button className="text-gray-400 hover:text-gray-600">
                   <MoreHorizontal size={20} />
                </button>
             </div>

             <div className="space-y-3 mb-6">
                {shoppingItems.map((item) => (
                   <div key={item.id} className="flex items-center gap-3 group cursor-pointer" onClick={() => toggleShoppingItem(item.id)}>
                      <div className={`
                         w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors
                         ${item.checked ? 'bg-[#004e89] border-[#004e89]' : 'border-gray-300 group-hover:border-[#004e89]'}
                      `}>
                         {item.checked && <Check size={12} className="text-white" strokeWidth={3} />}
                      </div>
                      <span className={`text-sm font-medium ${item.checked ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                         {item.label}
                      </span>
                   </div>
                ))}
             </div>

             <button className="w-full py-3 border-2 border-dashed border-gray-200 text-gray-500 font-bold text-sm rounded-xl hover:border-[#004e89] hover:text-[#004e89] transition-colors flex items-center justify-center gap-2">
                <Plus size={16} />
                Add Item
             </button>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- Sub-components ---

function MacroCard({ icon: Icon, iconColor, iconBg, label, value, target, unit, progress, progressColor, badge, badgeColor }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-[180px] relative">
      {badge && (
         <span className={`absolute top-6 right-6 px-2 py-1 rounded-md text-[10px] font-bold ${badgeColor}`}>
            {badge}
         </span>
      )}
      <div className={`w-12 h-12 rounded-xl ${iconBg} ${iconColor} flex items-center justify-center mb-4`}>
        <Icon size={24} className={iconColor.includes('orange') ? 'fill-orange-500' : ''} />
      </div>
      
      <div>
         <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
         <div className="flex items-baseline gap-1 mb-3">
            <span className="text-2xl font-bold text-gray-900">{value}</span>
            <span className="text-sm text-gray-400">/ {target}{unit}</span>
         </div>
         <div className="w-full bg-gray-100 rounded-full h-2">
            <div className={`${progressColor} h-2 rounded-full`} style={{ width: `${progress}%` }}></div>
         </div>
      </div>
    </div>
  );
}

function MealCard({ image, type, time, title, calories, macros, isLogged, hideButton }: any) {
   return (
      <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:border-blue-100 transition-colors bg-white shadow-sm">
         <div className="w-20 h-20 rounded-xl bg-gray-200 relative overflow-hidden flex-shrink-0">
            {/* Replace src with actual image path or standard placeholder */}
            <Image src={image} alt={title} fill className="object-cover" />
         </div>

         <div className="flex-1">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
               <span>{type}</span>
               <span>•</span>
               <span>{time}</span>
            </div>
            <h4 className="font-bold text-gray-900 text-lg mb-1">{title}</h4>
            <div className="text-sm text-gray-500 flex items-center gap-3 font-medium">
               <span>{calories}</span>
               <span className="w-1 h-1 rounded-full bg-gray-300"></span>
               <span>{macros}</span>
            </div>
         </div>

         <div>
            {isLogged ? (
               <span className="flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-700 text-xs font-bold rounded-lg">
                  <CheckCircle2 size={14} className="fill-green-700 text-white" />
                  Logged
               </span>
            ) : !hideButton ? (
               <button className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 text-gray-700 text-xs font-bold rounded-lg hover:bg-gray-50 transition-colors">
                  <Plus size={14} />
                  Log
               </button>
            ) : null}
         </div>
      </div>
   )
}

function LegendItem({ color, label, value }: any) {
   return (
      <div className="flex items-center justify-between font-medium text-sm">
         <div className="flex items-center gap-3">
            <span className={`w-3 h-3 rounded-full ${color}`}></span>
            <span className="text-gray-600">{label}</span>
         </div>
         <span className="text-gray-900 font-bold">{value}</span>
      </div>
   )
}