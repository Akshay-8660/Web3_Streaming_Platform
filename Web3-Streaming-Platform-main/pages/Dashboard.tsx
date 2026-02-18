import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Eye, DollarSign, Users, TrendingUp } from 'lucide-react';

const data = [
  { name: 'Mon', views: 4000, earnings: 240 },
  { name: 'Tue', views: 3000, earnings: 139 },
  { name: 'Wed', views: 2000, earnings: 980 },
  { name: 'Thu', views: 2780, earnings: 390 },
  { name: 'Fri', views: 1890, earnings: 480 },
  { name: 'Sat', views: 2390, earnings: 380 },
  { name: 'Sun', views: 3490, earnings: 430 },
];

const StatCard = ({ title, value, icon: Icon, change }: any) => (
  <div className="bg-brand-panel p-6 rounded-xl border border-gray-800">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-gray-400 text-sm font-medium">{title}</p>
        <h3 className="text-2xl font-bold mt-1">{value}</h3>
      </div>
      <div className="p-3 bg-gray-900 rounded-lg text-brand-orange">
        <Icon className="w-5 h-5" />
      </div>
    </div>
    <div className="flex items-center text-sm">
      <span className="text-green-500 font-medium flex items-center gap-1">
        <TrendingUp className="w-3 h-3" />
        {change}
      </span>
      <span className="text-gray-500 ml-2">vs last week</span>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Creator Dashboard</h1>
        <div className="bg-brand-orange/20 text-brand-orange px-4 py-2 rounded-lg font-mono">
           Balance: 4.25 ETH
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Views" value="125.4K" icon={Eye} change="+12.5%" />
        <StatCard title="Superchat Revenue" value="2.8 ETH" icon={DollarSign} change="+5.2%" />
        <StatCard title="Token Sales" value="1.45 ETH" icon={Users} change="+28.4%" />
        <StatCard title="Subscribers" value="12,543" icon={Users} change="+142" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-brand-panel p-6 rounded-xl border border-gray-800">
          <h3 className="text-lg font-bold mb-6">Views Analytics</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" stroke="#666" tick={{fill: '#666'}} />
                <YAxis stroke="#666" tick={{fill: '#666'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="views" fill="#333" radius={[4, 4, 0, 0]} activeBar={{fill: '#FF6A00'}} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-brand-panel p-6 rounded-xl border border-gray-800">
          <h3 className="text-lg font-bold mb-6">Earnings Trend (ETH)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <XAxis dataKey="name" stroke="#666" tick={{fill: '#666'}} />
                <YAxis stroke="#666" tick={{fill: '#666'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="earnings" stroke="#FF6A00" strokeWidth={3} dot={{r: 4, fill: '#FF6A00'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;