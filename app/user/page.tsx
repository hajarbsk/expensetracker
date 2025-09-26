'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { 
  PlusIcon,
  MapPinIcon,
  CurrencyDollarIcon,
  ClockIcon,
  ArrowTrendingUpIcon,
  DocumentTextIcon,
  CalendarIcon,
  BellIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

interface Notification {
  id: string;
  title: string;
  message: string;
  creationDate: string;
  read: boolean;
  tripId?: string;
}

interface QuickStat {
  title: string;
  value: string | number;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: 'blue' | 'green' | 'orange' | 'purple';
  change: string;
}

interface QuickAction {
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: 'blue' | 'green' | 'purple';
  action: () => void;
}

interface UserStats {
  totalTrips: number;
  totalExpenses: number;
  totalAmount: number;
  averagePerTrip: number;
  tripsDetails: any[];
}

export default function UserDashboard() {
  const { user, getUserNotifications, markNotificationRead, getUserStatistics } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [upcomingTrips, setUpcomingTrips] = useState<any[]>([]);

  // Load notifications and user statistics
  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        const userData = JSON.parse(localStorage.getItem('exp_user') || '{}');
        
        if (userData && userData.UUID) {
          // Load notifications
          const notificationsResult = await getUserNotifications(userData.UUID);
          
          if (notificationsResult.ok) {
            setNotifications(notificationsResult.notifications || []);
          } else {
            console.error('Error loading notifications:', notificationsResult.message);
          }

          // Load user statistics
          const statsResult = await getUserStatistics(userData.UUID);
          
          if (statsResult.ok && statsResult.statistics) {
            setUserStats(statsResult.statistics);
            
            // Extract upcoming trips (trips in the future)
            const now = new Date();
            const upcoming = statsResult.statistics.tripsDetails
              .filter((trip: any) => new Date(trip.dateDebut) > now)
              .sort((a: any, b: any) => new Date(a.dateDebut).getTime() - new Date(b.dateDebut).getTime())
              .slice(0, 3); // Get next 3 trips
            
            setUpcomingTrips(upcoming);
          } else {
            console.error('Error loading statistics:', statsResult.message);
          }
        }
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();

    // Refresh every 30 seconds
    const interval = setInterval(loadDashboardData, 30000);
    return () => clearInterval(interval);
  }, [getUserNotifications, getUserStatistics]);

  // Calculate quick stats from real data
  const quickStats: QuickStat[] = [
    { 
      title: 'Total Trips',
      value: userStats?.totalTrips || 0, 
      icon: MapPinIcon, 
      color: 'blue',
      change: 'All time'
    },
    { 
      title: 'Pending Expenses',
      value: userStats?.tripsDetails?.reduce((sum, trip) => sum + (trip.expensesCount || 0), 0) || 0, 
      icon: CurrencyDollarIcon, 
      color: 'orange',
      change: 'To be submitted'
    },
    { 
      title: 'Total Spent',
      value: `${(userStats?.totalAmount || 0).toLocaleString()} MAD`,
      icon: ArrowTrendingUpIcon, 
      color: 'green',
      change: 'All expenses'
    },
    { 
      title: 'Upcoming Trips',
      value: upcomingTrips.length,
      icon: CalendarIcon, 
      color: 'purple',
      change: 'Next 30 days'
    }
  ];

  const quickActions: QuickAction[] = [
    { 
      title: 'Create New Trip',
      description: 'Plan a new business trip',
      icon: PlusIcon,
      color: 'blue',
      action: () => router.push('/user/trips/create')
    },
    { 
      title: 'Submit Expenses',
      description: 'Add travel expenses',
      icon: DocumentTextIcon,
      color: 'green',
      action: () => router.push('/user/expenses/new')
    },
    { 
      title: 'View Reports',
      description: 'Check your travel statistics',
      icon: ChartBarIcon,
      color: 'purple',
      action: () => router.push('/user/stats')
    }
  ];

  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    orange: 'bg-orange-100 text-orange-600',
    purple: 'bg-purple-100 text-purple-600'
  };

  const actionColorClasses = {
    blue: 'bg-blue-500 hover:bg-blue-600',
    green: 'bg-green-500 hover:bg-green-600',
    purple: 'bg-purple-500 hover:bg-purple-600'
  };

  // Mark a notification as read
  const handleMarkAsRead = async (notificationId: string) => {
    try {
      const result = await markNotificationRead(notificationId);
      
      if (result.ok) {
        setNotifications(notifications.map(notif => 
          notif.id === notificationId ? { ...notif, read: true } : notif
        ));
      } else {
        console.error('Error marking as read:', result.message);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // Function to navigate to trip details
  const handleViewTripDetails = (tripId: string) => {
    router.push(`/user/trips/${tripId}`);
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Calculate days until trip
  const getDaysUntilTrip = (dateString: string) => {
    const tripDate = new Date(dateString);
    const now = new Date();
    const diffTime = tripDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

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

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-1">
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

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                onClick={action.action}
              >
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 ${colorClasses[action.color]} rounded-lg flex items-center justify-center mr-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{action.title}</h3>
                </div>
                <p className="text-gray-600">{action.description}</p>
                <button className={`mt-4 px-4 py-2 ${actionColorClasses[action.color]} text-white rounded-lg transition-colors`}>
                  Access
                </button>
              </div>
            );
          })}
        </div>

        {/* Notifications Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
            <BellIcon className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {loading ? (
              <p className="text-gray-500">Loading notifications...</p>
            ) : notifications.length === 0 ? (
              <p className="text-gray-500">No notifications</p>
            ) : (
              notifications.map((notification, index) => (
                <div 
                  key={index} 
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    !notification.read ? 'bg-blue-50 border border-blue-200 hover:bg-blue-100' : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                  onClick={() => {
                    if (!notification.read) {
                      handleMarkAsRead(notification.id);
                    }
                    if (notification.tripId) {
                      handleViewTripDetails(notification.tripId);
                    }
                  }}
                >
                  <p className={`font-medium ${
                    !notification.read ? 'text-blue-900' : 'text-gray-900'
                  }`}>
                    {notification.title}
                  </p>
                  <p className="text-sm text-gray-700 mt-1">
                    {notification.message}
                  </p>
                  
                  {notification.tripId && (
                    <p className="text-xs text-blue-600 mt-2">
                      <span className="underline">View trip details</span>
                    </p>
                  )}
                  
                  
                  {!notification.read && (
                    <p className="text-xs text-blue-600 mt-1">
                      Click to mark as read
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Upcoming Trips Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Trips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {loading ? (
              <p className="text-gray-500">Loading upcoming trips...</p>
            ) : upcomingTrips.length === 0 ? (
              <p className="text-gray-500">No upcoming trips</p>
            ) : (
              upcomingTrips.map((trip, index) => {
                const daysUntilTrip = getDaysUntilTrip(trip.dateDebut);
                return (
                  <div key={index} className="text-center p-4 bg-blue-50 rounded-lg">
                    <MapPinIcon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <p className="font-medium text-blue-900">{trip.destination}</p>
                    <p className="text-sm text-blue-700">
                      {formatDate(trip.dateDebut)} - {formatDate(trip.dateFin)}
                    </p>
                    <p className="text-xs text-blue-600">
                      in {daysUntilTrip} day{daysUntilTrip !== 1 ? 's' : ''}
                    </p>
                  </div>
                );
              })
            )}
            
            {/* Additional info cards */}
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <CurrencyDollarIcon className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="font-medium text-green-900">Expense Deadline</p>
              <p className="text-sm text-green-700">Submit receipts</p>
              <p className="text-xs text-green-600">in 5 days</p>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <DocumentTextIcon className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="font-medium text-purple-900">Report Due</p>
              <p className="text-sm text-purple-700">Monthly summary</p>
              <p className="text-xs text-purple-600">in 7 days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}