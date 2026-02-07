"use client";

import React from 'react';
import {
  Users,
  DollarSign,
  Activity,
  ScanFace,
  ArrowUpRight,
  ArrowDownRight,
  Package,
  MoreHorizontal
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// --- MOCK DATA (Replace with Prisma/API calls later) ---

const revenueData = [
  { name: 'Mon', total: 1200 },
  { name: 'Tue', total: 2100 },
  { name: 'Wed', total: 800 },
  { name: 'Thu', total: 1600 },
  { name: 'Fri', total: 2400 },
  { name: 'Sat', total: 3200 },
  { name: 'Sun', total: 2800 },
];

const faceShapeData = [
  { name: 'Oval', value: 35, color: '#3b82f6' },   // blue-500
  { name: 'Square', value: 25, color: '#10b981' }, // emerald-500
  { name: 'Round', value: 20, color: '#f59e0b' },  // amber-500
  { name: 'Heart', value: 20, color: '#ec4899' },  // pink-500
];

const recentOrders = [
  { id: "ORD-001", client: "Amine Harit", status: "Completed", amount: "1,200 MAD", shape: "Oval", date: "2 mins ago" },
  { id: "ORD-002", client: "Salma Bennani", status: "Processing", amount: "3,400 MAD", shape: "Round", date: "15 mins ago" },
  { id: "ORD-003", client: "Youssef Idrissi", status: "Pending", amount: "850 MAD", shape: "Square", date: "1 hour ago" },
  { id: "ORD-004", client: "Karim Tazi", status: "Processing", amount: "2,100 MAD", shape: "Heart", date: "3 hours ago" },
];

// --- SUB-COMPONENTS ---

interface KpiCardProps {
  title: string;
  value: string;
  subtext: string;
  icon: React.ComponentType<{ className?: string }>;
  trend: 'up' | 'down';
}

const KpiCard = ({ title, value, subtext, icon: Icon, trend }: KpiCardProps) => (
  <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
      </div>
      <div className="p-3 bg-blue-50 rounded-lg">
        <Icon className="w-6 h-6 text-blue-600" />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      {trend === 'up' ? (
        <span className="text-green-600 flex items-center font-medium bg-green-50 px-2 py-0.5 rounded">
          <ArrowUpRight className="w-4 h-4 mr-1" /> +12.5%
        </span>
      ) : (
        <span className="text-red-600 flex items-center font-medium bg-red-50 px-2 py-0.5 rounded">
          <ArrowDownRight className="w-4 h-4 mr-1" /> -2.4%
        </span>
      )}
      <span className="text-gray-400 ml-2">{subtext}</span>
    </div>
  </div>
);

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50/50 p-8 space-y-8">

      {/* 1. HEADER SECTION */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Overview of store performance and AI analytics.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
            Export Report
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm">
            + New Sale
          </button>
        </div>
      </div>

      {/* 2. KPI GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard
          title="Total Revenue"
          value="MAD 45,231"
          subtext="vs last month"
          trend="up"
          icon={DollarSign}
        />
        <KpiCard
          title="Active Clients"
          value="573"
          subtext="vs last month"
          trend="up"
          icon={Users}
        />
        <KpiCard
          title="AI Consultations"
          value="128"
          subtext="Face scans this week"
          trend="up"
          icon={ScanFace}
        />
        <KpiCard
          title="Pending Orders"
          value="12"
          subtext="Requires technician"
          trend="down"
          icon={Package}
        />
      </div>

      {/* 3. CHARTS SECTION (The PFE "Brain") */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-gray-900">Revenue Analytics</h3>
            <select className="text-sm border-gray-200 rounded-lg text-gray-500 bg-gray-50 p-1">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9ca3af', fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9ca3af', fontSize: 12 }}
                  tickFormatter={(value) => `${value}DH`}
                />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#2563eb"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Face Shape Distribution */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
          <h3 className="font-semibold text-gray-900 mb-2">AI Face Morphology</h3>
          <p className="text-sm text-gray-500 mb-6">Client distribution by detected face shape.</p>

          <div className="flex-1 min-h-[200px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={faceShapeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {faceShapeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text Overlay */}
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
              <span className="text-3xl font-bold text-gray-900">128</span>
              <span className="text-xs text-gray-500 uppercase font-medium">Scans</span>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {faceShapeData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-medium text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. RECENT ACTIVITY TABLE */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-semibold text-gray-900">Recent AI Consultations & Orders</h3>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500 font-medium">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">AI Detection</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                        {order.client.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-gray-700">{order.client}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-100">
                      <ScanFace className="w-3 h-3 mr-1" />
                      {order.shape}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${order.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-100' :
                        order.status === 'Processing' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                          'bg-gray-50 text-gray-600 border-gray-200'
                      }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900 font-medium">{order.amount}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}