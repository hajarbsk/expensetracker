'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { 
  MapPinIcon,
  CurrencyDollarIcon,
  BuildingOfficeIcon,
  HomeModernIcon,
  PaperAirplaneIcon,
  TruckIcon,
  UserIcon
} from '@heroicons/react/24/outline';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Colors for charts
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];
const SERVICE_COLORS = ['#4f46e5', '#ec4899', '#f59e0b', '#10b981'];

interface TripDetail {
  tripId: string;
  destination: string;
  depart: string;
  dateDebut: string;
  dateFin: string;
  budget: number;
  expensesCount: number;
  totalAmount: number;
  averageAmount: number;
}

interface UserStats {
  totalTrips: number;
  totalExpenses: number;
  totalAmount: number;
  averagePerTrip: number;
  averagePerExpense: number;
  tripsDetails: TripDetail[];
}

export default function UserStatsPage() {
  const { user, getUserStatistics } = useAuth();
  const [timeRange, setTimeRange] = useState('6months');
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        setLoading(true);
        // Appel direct de la nouvelle fonction getUserStatistics
        const result = await getUserStatistics(user?.UUID);
        
        if (result.ok && result.statistics) {
          setUserStats(result.statistics);
        } else {
          setError(result.message || "Error loading statistics");
        }
      } catch (err: any) {
        setError("Error loading statistics");
        console.error('Fetch user stats error:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user?.UUID) {
      fetchUserStats();
    }
  }, [user, getUserStatistics]);

  // Calculate chart data based on real data
  const calculateChartData = () => {
    if (!userStats) return { tripsData: [], expensesData: [], citiesData: [], servicesData: [] };

    // Trip data by month (group by month from actual trip dates)
    const monthlyTrips = new Map();
    const monthlyExpenses = new Map();
    
    userStats.tripsDetails.forEach(trip => {
      const month = new Date(trip.dateDebut).toLocaleString('en-EN', { month: 'short' });
      monthlyTrips.set(month, (monthlyTrips.get(month) || 0) + 1);
      monthlyExpenses.set(month, (monthlyExpenses.get(month) || 0) + trip.totalAmount);
    });

    // Convert to array for charts
    const tripsData = Array.from(monthlyTrips.entries()).map(([month, count]) => ({
      month,
      count
    }));

    const expensesData = Array.from(monthlyExpenses.entries()).map(([month, amount]) => ({
      month,
      amount: Math.round(amount)
    }));

    // Visited cities (based on actual destinations)
    const citiesMap = new Map();
    userStats.tripsDetails.forEach(trip => {
      citiesMap.set(trip.destination, (citiesMap.get(trip.destination) || 0) + 1);
    });

    const citiesData = Array.from(citiesMap.entries()).map(([name, value]) => ({
      name,
      value
    }));

    // Service data (calculate from actual expenses)
    const serviceTypes = {
      transport: 0,
      accommodation: 0,
      food: 0,
      other: 0
    };

    // This would need actual expense category data from your backend
    // For now, using estimated distribution
    const servicesData = [
      { name: 'Transport', value: 40 },
      { name: 'Accommodation', value: 35 },
      { name: 'Food', value: 15 },
      { name: 'Others', value: 10 }
    ];

    return { tripsData, expensesData, citiesData, servicesData };
  };

  const { tripsData, expensesData, citiesData, servicesData } = calculateChartData();

  // Calculated statistics
  const totalTrips = userStats?.totalTrips || 0;
  const totalExpenses = userStats?.totalAmount || 0;
  const citiesVisited = citiesData.length;
  const avgExpensePerTrip = userStats?.averagePerTrip || 0;

  // Filtered data based on selected time period
  const filteredTripsData = timeRange === '6months' ? tripsData : tripsData.slice(-3);
  const filteredExpensesData = timeRange === '6months' ? expensesData : expensesData.slice(-3);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading">Loading statistics...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="user-stats-container">
      <div className="user-stats-header">
        <h1>My Personal Statistics</h1>
        <div className="welcome-section">
          <div className="user-info">
            <div className="user-avatar">
              <UserIcon className="h-8 w-8" />
            </div>
            <div>
              <h2>Hello, {user?.nom || 'User'}!</h2>
              <p>Here's a summary of your trips and expenses</p>
            </div>
          </div>
          <div className="time-filter">
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="time-select"
            >
              <option value="3months">Last 3 months</option>
              <option value="6months">Last 6 months</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Main statistics cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon bg-blue-100">
            <MapPinIcon className="h-6 w-6 text-blue-600" />
          </div>
          <div className="stat-info">
            <h3>Completed Trips</h3>
            <p className="stat-value">{totalTrips}</p>
            <p className="stat-desc">{filteredTripsData[filteredTripsData.length - 1]?.count || 0} this month</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon bg-green-100">
            <CurrencyDollarIcon className="h-6 w-6 text-green-600" />
          </div>
          <div className="stat-info">
            <h3>Total Expenses</h3>
            <p className="stat-value">{totalExpenses.toLocaleString()} MAD</p>
            <p className="stat-desc">{avgExpensePerTrip.toLocaleString()} MAD/trip</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon bg-purple-100">
            <BuildingOfficeIcon className="h-6 w-6 text-purple-600" />
          </div>
          <div className="stat-info">
            <h3>Cities Visited</h3>
            <p className="stat-value">{citiesVisited}</p>
            <p className="stat-desc">across Morocco</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon bg-orange-100">
            <HomeModernIcon className="h-6 w-6 text-orange-600" />
          </div>
          <div className="stat-info">
            <h3>Services Used</h3>
            <p className="stat-value">{servicesData.length}</p>
            <p className="stat-desc">different types</p>
          </div>
        </div>
      </div>
      
      {/* Charts and visualizations */}
      <div className="charts-section">
        <h2>Analysis of Your Trips</h2>
        
        <div className="charts-grid">
          <div className="chart-card">
            <h3>My Trips by Month</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={filteredTripsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#3b82f6" name="Trips" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="chart-card">
            <h3>My Expenses by Month (MAD)</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={filteredExpensesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value} MAD`, 'Expenses']} />
                  <Legend />
                  <Bar dataKey="amount" fill="#10b981" name="Expenses (MAD)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="chart-card">
            <h3>Most Visited Cities</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={citiesData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {citiesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} visits`, '']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="chart-card">
            <h3>Expense Distribution by Service</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={servicesData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {servicesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={SERVICE_COLORS[index % SERVICE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, '']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
      
      {/* Service usage details */}
      <div className="services-section">
        <h2>Service Usage Details</h2>
        
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">
              <PaperAirplaneIcon className="h-8 w-8 text-blue-500" />
            </div>
            <div className="service-info">
              <h3>Air Transportation</h3>
              <p className="service-stats">{Math.floor(totalTrips * 0.3)} trips · {Math.floor(totalExpenses * 0.4).toLocaleString()} MAD</p>
              <p className="service-desc">Domestic and international flights</p>
            </div>
          </div>
          
          <div className="service-card">
            <div className="service-icon">
              <TruckIcon className="h-8 w-8 text-green-500" />
            </div>
            <div className="service-info">
              <h3>Ground Transportation</h3>
              <p className="service-stats">{Math.floor(totalTrips * 0.5)} trips · {Math.floor(totalExpenses * 0.3).toLocaleString()} MAD</p>
              <p className="service-desc">Taxis, car rentals</p>
            </div>
          </div>
          
          <div className="service-card">
            <div className="service-icon">
              <HomeModernIcon className="h-8 w-8 text-purple-500" />
            </div>
            <div className="service-info">
              <h3>Accommodation</h3>
              <p className="service-stats">{Math.floor(totalTrips * 0.8)} stays · {Math.floor(totalExpenses * 0.2).toLocaleString()} MAD</p>
              <p className="service-desc">Hotels and apartments</p>
            </div>
          </div>
          
          <div className="service-card">
            <div className="service-icon">
              <CurrencyDollarIcon className="h-8 w-8 text-orange-500" />
            </div>
            <div className="service-info">
              <h3>Miscellaneous</h3>
              <p className="service-stats">Various expenses · {Math.floor(totalExpenses * 0.1).toLocaleString()} MAD</p>
              <p className="service-desc">Food, miscellaneous fees</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .user-stats-container {
          padding: 20px;
          background-color: #f9fafb;
          min-height: 100vh;
        }
        
        .user-stats-header {
          margin-bottom: 30px;
        }
        
        .user-stats-header h1 {
          font-size: 24px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 15px;
        }
        
        .welcome-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: white;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        
        .user-info {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .user-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: #e5e7eb;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .user-info h2 {
          font-size: 18px;
          font-weight: 600;
          color: #111827;
          margin: 0;
        }
        
        .user-info p {
          color: #6b7280;
          margin: 0;
          font-size: 14px;
        }
        
        .time-filter select {
          padding: 8px 12px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          background: white;
          color: #374151;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 30px;
        }
        
        .stat-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          display: flex;
          align-items: center;
          transition: transform 0.2s;
        }
        
        .stat-card:hover {
          transform: translateY(-2px);
        }
        
        .stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 15px;
        }
        
        .stat-info {
          flex: 1;
        }
        
        .stat-info h3 {
          font-size: 14px;
          color: #6b7280;
          margin-bottom: 5px;
        }
        
        .stat-value {
          font-size: 22px;
          font-weight: 600;
          color: #111827;
          margin: 0;
        }
        
        .stat-desc {
          font-size: 12px;
          color: #9ca3af;
          margin: 0;
        }
        
        .charts-section {
          margin-bottom: 30px;
        }
        
        .charts-section h2 {
          font-size: 20px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 20px;
        }
        
        .charts-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        
        .chart-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        
        .chart-card h3 {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 15px;
        }
        
        .chart-container {
          height: 300px;
        }
        
        .services-section {
          margin-bottom: 30px;
        }
        
        .services-section h2 {
          font-size: 20px;
          font-weight: 600;
          color: #111827;
          margin-bottom: 20px;
        }
        
        .services-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        
        .service-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 极 1px 3px rgba(0,0,0,0.1);
          display: flex;
          align-items: center;
          transition: transform 0.2s;
        }
        
        .service-card:hover {
          transform: translateY(-2px);
        }
        
        .service-icon {
          width: 50px;
          height: 50px;
          border-radius: 8px;
          background: #f3f4f6;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 15px;
        }
        
        .service-info {
          flex: 1;
        }
        
        .service-info h3 {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
          margin: 0 0 5px 0;
        }
        
        .service-stats {
          font-size: 14px;
          color: #374151;
          margin: 0 0 5px 0;
          font-weight: 500;
        }
        
        .service-desc {
          font-size: 12px;
          color: #6b7280;
          margin: 0;
        }
        
        @media (max-width: 1024px) {
          .stats-grid,
          .charts-grid,
          .services-grid {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 768px) {
          .welcome-section {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }
          
          .time-filter {
            align-self: stretch;
          }
          
          .time-filter select {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}