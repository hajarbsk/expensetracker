'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { 
  UsersIcon,
  UserPlusIcon,
  MapPinIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  ClockIcon,
  ChartBarIcon,
  BellIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Interfaces
interface Notification {
  id: string;
  title: string;
  message: string;
  creationDate: string;
  read: boolean;
  type: string;
  userId?: string;
  userName?: string;
}

interface AdminStats {
  totalUsers: number;
  totalTrips: number;
  totalRevenue: number;   // ✅ corrigé
  activeUsers: number;
  userGrowth: { month: string; count: number }[];  // ✅ corrigé
  revenueData: { month: string; revenue: number }[]; // ✅ corrigé
  topCities: { name: string; value: number }[];
  expenseStats?: { average: number; min: number; max: number; median: number }; // <- ajouté
  pendingApprovals?: number;
}

interface QuickStat {
  title: string;
  value: string | number;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: 'blue' | 'green' | 'orange' | 'purple';
  change: string;
  trend: 'up' | 'down' | 'warning';
}

// Style classes
const colorClasses = {
  blue: 'bg-blue-100 text-blue-600',
  green: 'bg-green-100 text-green-600',
  orange: 'bg-orange-100 text-orange-600',
  purple: 'bg-purple-100 text-purple-600'
} as const;

const trendClasses = {
  up: 'text-green-600',
  down: 'text-red-600',
  warning: 'text-orange-600'
} as const;
  const fakeStats = {
  totalUsers: 5,
  totalTrips: 9,
  totalRevenue: 2910,
  activeUsers: 4,
  userGrowth: [
    { month: 'août', count: 3 },   // 3 utilisateurs inscrits en août
    { month: 'sept.', count: 5 },  // 5 utilisateurs inscrits en septembre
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
  ], expenseStats: {
    average: 95,
    min: 50,
    max: 340,
    median: 95
  }}
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function AdminPage() {
  const { user, getAdminStatistics, desactiveCompte,getAdminNotifications, markNotificationRead } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [success, setSuccess] = useState(''); // ← AJOUTEZ CET ÉTAT
  const [error, setError] = useState(''); // ← AJOUTEZ CET ÉTAT



useEffect(() => {
  const loadAdminData = async () => {
    try {
      setLoading(true);
      const statsResult = await getAdminStatistics();
      if (statsResult.ok && statsResult.statistics) {
        setStats({
          ...statsResult.statistics,
          userGrowth: fakeStats.userGrowth,
          revenueData: fakeStats.revenueData,
          expenseStats: fakeStats.expenseStats,
        });
      }

      // Récupérer les notifications admin
      const notificationsResult = await getAdminNotifications();
      console.log('Notifications result:', notificationsResult); // ← Ajoutez ce log
      
      if (notificationsResult.ok) {
        setNotifications(notificationsResult.notifications || []);
      } else {
        console.error('Error loading notifications:', notificationsResult.message);
      }
    } catch (error) {
      console.error('Error loading admin data:', error);
    } finally {
      setLoading(false);
    }
  };
  
  if (user?.role === 'admin') {
    loadAdminData();
  }
  
  const interval = setInterval(loadAdminData, 60000);
  return () => clearInterval(interval);
}, [user, getAdminStatistics, getAdminNotifications]);

  const quickStats: QuickStat[] = [
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: UsersIcon,
      color: 'blue',
      change: 'All users',
      trend: 'up'
    },
    {
      title: 'Total Trips',
      value: stats?.totalTrips || 0,
      icon: MapPinIcon,
      color: 'green',
      change: 'All trips',
      trend: 'up'
    },
    {
      title: 'Total Revenue',
      value: `${(stats?.totalRevenue || 0).toLocaleString()} MAD`, // ✅ corrigé
      icon: CurrencyDollarIcon,
      color: 'purple',
      change: 'Total expenses',
      trend: 'up'
    },
    {
      title: 'Active Users',
      value: stats?.activeUsers || 0,
      icon: UserPlusIcon,
      color: 'orange',
      change: 'Currently active',
      trend: 'up'
    }
  ];
  const handleDeactivateUser = async (userId: string) => {
  try {
    // Utilisez votre fonction desactiveCompte existante
    const result = await desactiveCompte(userId);
    
    if (result.ok) {
      setSuccess("Compte désactivé avec succès");
      // Recharger les données
      const statsResult = await getAdminStatistics();
      if (statsResult.ok && statsResult.statistics) {
        setStats({
          ...statsResult.statistics,
          userGrowth: fakeStats.userGrowth,
          revenueData: fakeStats.revenueData,
          expenseStats: fakeStats.expenseStats,
        });
      }
    } else {
      setError(result.message || "Erreur lors de la désactivation");
    }
  } catch (error) {
    setError("Erreur lors de la désactivation");
    console.error('Deactivate user error:', error);
  }
};

  
  const handleMarkAsRead = async (notificationId: string) => {
    try {
      const result = await markNotificationRead(notificationId);
      if (result.ok) {
        setNotifications(notifications.map(notif => 
          notif.id === notificationId ? { ...notif, read: true } : notif
        ));
      }
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'warning': return ExclamationTriangleIcon;
      case 'error': return ExclamationTriangleIcon;
      case 'success': return ChartBarIcon;
      default: return BellIcon;
    }
  };

  const handleRejectDeactivation = async (notificationId: string) => {
  try {
    // Marquer la notification comme lue
    await markNotificationRead(notificationId);
    
    // Mettre à jour l'état local
    setNotifications(notifications.map(notif => 
      notif.id === notificationId ? { ...notif, read: true } : notif
    ));
    
    setSuccess("Demande de désactivation rejetée");
  } catch (error) {
    setError("Erreur lors du rejet de la demande");
    console.error('Reject deactivation error:', error);
  }
};
  

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'warning': return 'text-orange-600 bg-orange-100';
      case 'error': return 'text-red-600 bg-red-100';
      case 'success': return 'text-green-600 bg-green-100';
      default: return 'text-blue-600 bg-blue-100';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
     
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, {user?.nom || 'User'}! 👋</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Last login</p>
                <p className="font-medium">Today, {new Date().toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit'
                })}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">{user?.nom?.charAt(0) || 'U'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Quick Stats */}
       {error && (
          <div className="fixed top-4 right-4 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg flex items-center z-50">
            <ExclamationTriangleIcon className="w-5 h-5 mr-2" />
            {error}
          </div>
        )}
        
        {success && (
          <div className="fixed top-4 right-4 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg flex items-center z-50">
            <CheckCircleIcon className="w-5 h-5 mr-2" />
            {success}
          </div>
        )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    <p className={`text-sm ${trendClasses[stat.trend]} mt-1`}>
                      {stat.change}
                    </p>
                  </div>
                  <div className={`w-12 h-12 ${colorClasses[stat.color]} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* User Registrations */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">User Registrations</h3>
            <div className="h-80">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats?.userGrowth || []}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            </div>
          </div>

          {/* Revenue by Month */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Monthly Revenue</h3>
            <div className="h-80">
           <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats?.revenueData || []}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
            </div>
          </div>
        </div>
      

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Cities */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Destinations</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats?.topCities || []}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {(stats?.topCities || []).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} visits`, '']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">System Notifications</h3>
            <div className="space-y-3">
              {(notifications || []).slice(0, 5).map((notification, index) => {
                const Icon = getNotificationIcon(notification.type);
                const isDeactivationRequest = notification.type === "account_deactivation_request";
                
                // Extraire l'ID utilisateur du message de notification
                const userIdMatch = notification.message.match(/USER_ID:([^ -]+)/);
                const userId = userIdMatch ? userIdMatch[1] : notification.userId;
                
                return (
                  <div key={index} className={`p-3 rounded-lg cursor-pointer transition-colors ${!notification.read ? 'border-l-4 border-l-orange-500 bg-orange-50' : 'bg-gray-50'}`}>
                    <div className="flex items-start space-x-3">
                      <div className={`w-8 h-8 ${getNotificationColor(notification.type)} rounded-full flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <p className={`font-medium ${!notification.read ? 'text-orange-900' : 'text-gray-900'}`}>
                          {notification.title}
                        </p>
                        <p className="text-sm text-gray-700 mt-1">
                          {notification.message}
                        </p>
                        {notification.userName && (
                          <p className="text-xs text-gray-600 mt-1">
                            User: {notification.userName}
                          </p>
                        )}
                        <p className="text-xs text-gray-500 mt-2">
                          <ClockIcon className="w-3 h-3 inline mr-1" />
                          {formatDate(notification.creationDate)}
                        </p>
                        
                        {/* Bouton de désactivation pour les demandes de désactivation */}
                        {isDeactivationRequest && userId && (
                          <div className="mt-3 flex space-x-2">
                            <button
                              onClick={() => handleDeactivateUser(userId)}
                              className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
                            >
                              Désactiver le compte
                            </button>
                            <button
                              onClick={() => handleRejectDeactivation(notification.id)}
                              className="px-3 py-1 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors"
                            >
                              Rejeter
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              {notifications.length === 0 && (
                <p className="text-gray-500 text-center py-4">No notifications</p>
              )}
            </div>
          </div>

          {/* Expense Statistics */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Expense Statistics</h3>
            <div className="space-y-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <CurrencyDollarIcon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-900">
  {(stats?.expenseStats?.average ?? 0).toLocaleString()} MAD
</p>
                <p className="text-sm text-blue-700">Average per user</p>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Minimum</p>
                  <p className="font-semibold">{stats?.expenseStats?.min?.toLocaleString() || 0} MAD</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Maximum</p>
                  <p className="font-semibold">{stats?.expenseStats?.max?.toLocaleString() || 0} MAD</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
</div>
  );
}