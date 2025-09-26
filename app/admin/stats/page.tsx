'use client';
import { useState, useEffect } from 'react';
import RequireAuth from '@/components/RequireAuth';
import { 
  UsersIcon,
  UserPlusIcon,
  MapPinIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '@/context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

// Fake data pour les charts
const fakeStats = {
  userGrowth: [
    { month: 'août', count: 3 },
    { month: 'sept.', count: 5 },
    { month: 'oct.', count: 0 },
    { month: 'nov', count: 0 },
    { month: 'dec', count: 0 },
    { month: 'jan.', count: 0 },
  ],
  revenueData: [
    { month: 'août', revenue: 1200 },
    { month: 'sept.', revenue: 1710 },
    { month: 'oct.', revenue: 0 },
    { month: 'nov', revenue: 0 },
    { month: 'dec', revenue: 0 },
    { month: 'jan.', revenue: 0 },
  ]
};

interface AdminStats {
  totalUsers: number;
  totalTrips: number;
  totalRevenue: number;
  activeUsers: number;
  topCities: { name: string; value: number }[];
  expenseStats: {
    average: number;
    min: number;
    max: number;
    median: number;
  };
}

interface QuickStat {
  title: string;
  value: string | number;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: 'blue' | 'green' | 'orange' | 'purple';
  change: string;
  trend: 'up' | 'down' | 'warning';
}

export default function AdminStatsPage() {
  const { user, getAdminStatistics } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<AdminStats | null>(null);

 const defaultStats: AdminStats = {
  totalUsers: 12,
  totalTrips: 25,
  totalRevenue: 4500,
  activeUsers: 5,
  topCities: [
    { name: 'Paris', value: 10 },
    { name: 'Lyon', value: 8 },
    { name: 'Marseille', value: 5 }
  ],
  expenseStats: {
    average: 150,
    min: 50,
    max: 500,
    median: 120
  }
};

useEffect(() => {
  const loadAdminData = async () => {
    try {
      setLoading(true);
      const res = await getAdminStatistics();
      if (res.ok && res.statistics) {
        setStats(res.statistics);
      } else {
        console.warn('API failed, using default stats');
        setStats(defaultStats);
      }
    } catch (error) {
      console.error('Error loading admin data:', error);
      setStats(defaultStats); // fallback
    } finally {
      setLoading(false);
    }
  };

  if (user?.role === 'admin') loadAdminData();
}, [user, getAdminStatistics]);

  if (loading) {
    return (
      <RequireAuth>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-gray-600">Loading admin statistics...</div>
        </div>
      </RequireAuth>
    );
  }

  if (!stats) {
    return (
      <RequireAuth>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-red-600">Failed to load statistics</div>
        </div>
      </RequireAuth>
    );
  }

  // Quick Stats
  const quickStats: QuickStat[] = [
    { title: 'Total Users', value: stats.totalUsers, icon: UsersIcon, color: 'blue', change: 'All users', trend: 'up' },
    { title: 'Total Trips', value: stats.totalTrips, icon: MapPinIcon, color: 'green', change: 'All trips', trend: 'up' },
    { title: 'Total Revenue', value: `${stats.totalRevenue.toLocaleString()} MAD`, icon: CurrencyDollarIcon, color: 'purple', change: 'Total revenue', trend: 'up' },
    { title: 'Active Users', value: stats.activeUsers, icon: UserGroupIcon, color: 'orange', change: 'Currently active', trend: 'up' }
  ];

  return (
    <RequireAuth>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>

          {/* Quick Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {quickStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="bg-white rounded-xl shadow-sm p-6 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className={`text-sm mt-1 ${stat.trend === 'up' ? 'text-green-600' : stat.trend === 'down' ? 'text-red-600' : 'text-orange-600'}`}>
                      {stat.change}
                    </p>
                  </div>
                  <div className={`w-12 h-12 flex items-center justify-center rounded-lg ${
                    stat.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                    stat.color === 'green' ? 'bg-green-100 text-green-600' :
                    stat.color === 'orange' ? 'bg-orange-100 text-orange-600' :
                    'bg-purple-100 text-purple-600'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* User Registrations */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">User Registrations</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={(stats as any).userGrowth}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#3B82F6" radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Monthly Revenue */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Monthly Revenue</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={(stats as any).revenueData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#10B981" radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Top Cities */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
            <h3 className="text-lg font-semibold mb-4">Top Destinations</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.topCities}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {stats.topCities.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} visits`, '']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Expense Statistics */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">Expense Statistics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="text-center bg-blue-50 p-4 rounded-lg">
                <CurrencyDollarIcon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold">{stats?.expenseStats?.average?.toLocaleString()} MAD</p>
                <p className="text-sm text-blue-700">Average per user</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Minimum</p>
                  <p className="font-semibold">{stats?.expenseStats?.min?.toLocaleString()} MAD</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Maximum</p>
                  <p className="font-semibold">{stats?.expenseStats?.max?.toLocaleString()} MAD</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </RequireAuth>
  );
}
