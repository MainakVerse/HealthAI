'use client';

import React, { useState } from 'react';
import { 
  RefreshCw, 
  MessageCircle, 
  Smartphone, 
  Check, 
  Cloud, 
  Wifi, 
  Shield, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';

// --- Types ---
type Category = 'All' | 'Communication' | 'Devices' | 'Accounts';

interface Integration {
  id: string;
  name: string;
  description: string;
  category: Category;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  status: 'connected' | 'disconnected' | 'verified';
  actionType: 'button' | 'toggle' | 'configure';
  isToggleActive?: boolean;
}

// --- Mock Data ---
const integrationsData: Integration[] = [
  {
    id: '1',
    name: 'WhatsApp Notifications',
    description: 'Receive daily medication reminders and appointment alerts directly on WhatsApp.',
    category: 'Communication',
    icon: MessageCircle,
    iconColor: 'text-green-600',
    iconBg: 'bg-green-50',
    status: 'disconnected',
    actionType: 'button'
  },
  {
    id: '2',
    name: 'Mobile Number',
    description: 'Enable SMS notifications for critical health alerts and emergency contacts.',
    category: 'Communication',
    icon: Smartphone,
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-50',
    status: 'verified',
    actionType: 'toggle',
    isToggleActive: true
  },
  {
    id: '3',
    name: 'Google Account',
    description: 'Sync your Google Fit activity data, sleep patterns, and calendar events.',
    category: 'Accounts',
    icon: Cloud,
    iconColor: 'text-gray-700',
    iconBg: 'bg-gray-100',
    status: 'disconnected',
    actionType: 'button'
  },
  {
    id: '4',
    name: 'Smart Home Care',
    description: 'Connect IoT devices like fall detectors, smart pill dispensers, or motion sensors.',
    category: 'Devices',
    icon: Wifi,
    iconColor: 'text-orange-600',
    iconBg: 'bg-orange-50',
    status: 'connected',
    actionType: 'configure'
  }
];

const recentActivity = [
  { id: 1, text: 'Mobile verification complete', time: 'Today, 10:23 AM', color: 'bg-green-500' },
  { id: 2, text: 'Google Fit data synced', time: 'Yesterday, 4:15 PM', color: 'bg-blue-500' },
  { id: 3, text: 'WhatsApp integration paused', time: 'Oct 24, 09:00 AM', color: 'bg-gray-300' },
];

export default function IntegrationsPage() {
  const [activeTab, setActiveTab] = useState<Category>('All');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filter Logic
  const filteredIntegrations = integrationsData.filter(item => 
    activeTab === 'All' || item.category === activeTab
  );

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1500);
  };

  return (
    <div className="p-6 max-w-[1600px] space-y-8 font-sans text-slate-600">
      
      {/* --- Header --- */}
      <header className="flex flex-col md:flex-row md:items-start justify-between gap-4 mr-16">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Integrations</h1>
          <p className="text-gray-500 mt-2 max-w-2xl">
            Connect your devices and accounts to synchronize health data, receive alerts, and automate your workflow.
          </p>
        </div>
        
        <button 
          onClick={handleRefresh}
          className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 font-bold text-sm rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
        >
           <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
           Refresh Status
        </button>
      </header>

      {/* --- Filter Tabs --- */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['All', 'Communication', 'Devices', 'Accounts'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as Category)}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === tab 
                ? 'bg-[#004e89] text-white shadow-md' 
                : 'bg-white text-gray-500 hover:bg-gray-100 border border-transparent'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* --- Left Column: Integration List --- */}
        <div className="lg:col-span-2 space-y-4">
           {filteredIntegrations.map((integration) => (
             <IntegrationCard key={integration.id} data={integration} />
           ))}
        </div>

        {/* --- Right Column: Sidebar Widgets --- */}
        <div className="space-y-6">
           
           {/* Recent Activity */}
           <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="font-bold text-gray-900">Recent Activity</h3>
                 <button className="text-xs font-bold text-[#004e89] hover:underline">View All</button>
              </div>

              <div className="space-y-6 relative pl-2">
                 {/* Vertical Line */}
                 <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-100"></div>

                 {recentActivity.map((activity) => (
                    <div key={activity.id} className="relative pl-6">
                       <div className={`absolute left-0 top-1.5 w-2 h-2 rounded-full ${activity.color} ring-4 ring-white`}></div>
                       <p className="text-sm font-medium text-gray-900">{activity.text}</p>
                       <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                    </div>
                 ))}
              </div>
           </div>

           {/* Privacy Card */}
           <div className="bg-[#004e89] p-6 rounded-2xl shadow-sm text-white">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                 <Shield size={20} className="text-white" />
              </div>
              
              <h3 className="font-bold text-lg mb-2">Your Privacy Matters</h3>
              <p className="text-sm text-blue-100 mb-6 leading-relaxed">
                 We strictly encrypt all data transmitted between services. You can revoke access at any time.
              </p>

              <button className="text-xs font-bold text-white underline hover:text-blue-200 transition-colors flex items-center gap-1">
                 Read Data Policy <ExternalLink size={10} />
              </button>
           </div>

        </div>
      </div>
    </div>
  );
}

// --- Sub-components ---

function IntegrationCard({ data }: { data: Integration }) {
  const [isToggled, setIsToggled] = useState(data.isToggleActive || false);

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center gap-5 hover:border-blue-100 transition-colors">
       {/* Icon */}
       <div className={`w-14 h-14 rounded-full ${data.iconBg} ${data.iconColor} flex items-center justify-center flex-shrink-0`}>
          <data.icon size={24} />
       </div>

       {/* Content */}
       <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
             <h3 className="font-bold text-gray-900 text-lg">{data.name}</h3>
             {data.status === 'verified' && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-bold rounded-full border border-green-100">
                   <div className="w-1 h-1 bg-green-600 rounded-full"></div> Verified
                </span>
             )}
          </div>
          <p className="text-sm text-gray-500 leading-relaxed">{data.description}</p>
       </div>

       {/* Actions */}
       <div className="flex-shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-gray-50 mt-2 md:mt-0">
          {data.actionType === 'toggle' ? (
             <button 
                onClick={() => setIsToggled(!isToggled)}
                className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 ease-in-out ${isToggled ? 'bg-[#004e89]' : 'bg-gray-200'}`}
             >
                <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${isToggled ? 'translate-x-5' : 'translate-x-0'}`}></div>
             </button>
          ) : data.actionType === 'configure' ? (
             <button className="px-5 py-2.5 border border-gray-200 text-gray-700 font-bold text-sm rounded-xl hover:bg-gray-50 transition-colors">
                Configure
             </button>
          ) : (
             <button className="px-5 py-2.5 bg-[#004e89] text-white font-bold text-sm rounded-xl hover:bg-[#003d6b] transition-colors shadow-sm">
                Connect
             </button>
          )}
       </div>
    </div>
  );
}