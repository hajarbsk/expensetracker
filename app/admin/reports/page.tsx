'use client';
import { useState, useEffect } from 'react';
import { 
  DocumentArrowDownIcon,
  UserIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  EyeIcon,
  ArrowDownTrayIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '@/context/AuthContext';
import RequireAuth from '@/components/RequireAuth';
import Image from "next/image";

interface UserReport {
  id: string;
  nom: string;
  email: string;
  date_creation: string;
  date_expired: string;
  isActive: boolean;
  totalTrips: number;
  totalExpenses: number;
  totalAmount: number;
  averagePerTrip: number;
  averagePerExpense: number;
  tripsDetails: TripDetail[];
}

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

// Modal component for report viewing
function ReportModal({ 
  user, 
  isOpen, 
  onClose, 
  onExport 
}: { 
  user: UserReport | null; 
  isOpen: boolean; 
  onClose: () => void;
  onExport: (userId: string) => void;
}) {
  const [exportLoading, setExportLoading] = useState(false);

  if (!isOpen || !user) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-MA', {
      style: 'currency',
      currency: 'MAD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US');
  };

  const handleExport = async () => {
    setExportLoading(true);
    await onExport(user.id);
    setExportLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50 p-4 transition-opacity">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden transform transition-transform">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Detailed Report</h2>
            <p className="text-gray-600 mt-1">
              {user.nom} - {user.email}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <XMarkIcon className="w-8 h-8" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Header with logo and information */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <Image 
                src="/4d-logo.png" 
                alt="4D Logo" 
                width={52} 
                height={52}
                className="h-8 w-auto"
              />
              <h1 className="text-2xl font-bold text-blue-900">Expense Report</h1>
              <p className="text-gray-600">Generated on {new Date().toLocaleDateString('en-US')}</p>
            </div>
            <div className="text-right">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                <DocumentTextIcon className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </div>

          {/* Main statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-600">Trips</p>
              <p className="text-2xl font-bold text-blue-900">{user.totalTrips}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-green-600">Expenses</p>
              <p className="text-2xl font-bold text-green-900">{user.totalExpenses}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <p className="text-sm text-purple-600">Total</p>
              <p className="text-2xl font-bold text-purple-900">{formatCurrency(user.totalAmount)}</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <p className="text-sm text-orange-600">Average/Trip</p>
              <p className="text-极l font-bold text-orange-900">{formatCurrency(user.averagePerTrip)}</p>
            </div>
          </div>

          {/* Trip details */}
          {user.tripsDetails && user.tripsDetails.length > 0 ? (
            <div>
              <h3 className="text-lg font-semibold mb-4">Trip Details</h3>
              <div className="space-y-4">
                {user.tripsDetails.map((trip) => (
                  <div key={trip.tripId} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {trip.depart} → {trip.destination}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {formatDate(trip.dateDebut)} - {formatDate(trip.dateFin)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Budget: {formatCurrency(trip.budget)}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Number of expenses</p>
                        <p className="font-semibold">{trip.expensesCount}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Total spent</p>
                        <p className="font-semibold text-green-600">{formatCurrency(trip.totalAmount)}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Average/expense</p>
                        <p className="font-semibold">{formatCurrency(trip.averageAmount)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No trips found for this user.</p>
            </div>
          )}
        </div>

        {/* Modal footer with export button */}
        <div className="bg-gray-50 px极 py-4 border-t border-gray-200">
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100"
            >
              Close
            </button>
            <button
              onClick={handleExport}
              disabled={exportLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center disabled:opacity-50"
            >
              <ArrowDownTrayIcon className="w-5 h-5 mr-2" />
              {exportLoading ? 'Exporting...' : 'Download PDF'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const [users, setUsers] = useState<UserReport[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<UserReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [exportLoading, setExportLoading] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedUser, setSelectedUser] = useState<UserReport | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { getUsersAndTrips, generateReportPDF } = useAuth();

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        const result = await getUsersAndTrips();
        
        if (result.ok) {
          setUsers(result.users || []);
          setFilteredUsers(result.users || []);
        } else {
          setError(result.message || "Error loading reports");
        }
      } catch (err: any) {
        setError("Error loading reports");
        console.error('Fetch reports error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [getUsersAndTrips]);

  const handleExport = async (userId: string = 'all') => {
    try {
      setExportLoading(userId);
      setError('');
      
      const result = await generateReportPDF(userId);
      
      if (result.ok && result.blob) {
        const url = window.URL.createObjectURL(result.blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;

        const user = users.find(u => u.id === userId);
        const userName = user ? user.nom : 'user';
        
        const fileName = userId === 'all' 
          ? `report_all_users_${new Date().toISOString().split('T')[0]}.pdf`
          : `report_${userName}_${new Date().toISOString().split('T')[0]}.pdf`;
        
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        setSuccess('Report exported successfully');
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.message || "Export error");
      }
    } catch (err: any) {
      setError("Export error");
      console.error('Export error:', err);
    } finally {
      setExportLoading(null);
    }
  };

  const handleViewReport = (user: UserReport) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleModalExport = (userId: string) => {
    handleExport(userId);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-MA', {
      style: 'currency',
      currency: 'MAD'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading">Loading reports...</div>
      </div>
    );
  }

  return (
    <RequireAuth>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">User Reports</h1>
            <p className="text-gray-600 mt-2">
              Detailed statistics of trips and expenses
            </p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => handleExport('all')}
              disabled={exportLoading !== null}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center disabled:opacity-50"
            >
              <DocumentArrowDownIcon className="w-5 h-5 mr-2" />
              {exportLoading === 'all' ? 'Exporting...' : 'Export All'}
            </button>
          </div>
        </div>

        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:极-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <UserIcon className="w-8 h-8 text-blue-500 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Total Users</p>
                <p className="text-2xl font-bold">{users.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <ChartBarIcon className="w-8 h-8 text-green-500 mr-3" />
              <div>
                <p className="text-sm text极-600">Total Trips</p>
                <p className="text-2xl font-bold">
                  {users.reduce((sum, user) => sum + user.totalTrips, 0)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <DocumentTextIcon className="w-8 h-8 text-purple-500 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Total Expenses</p>
                <p className="text-2xl font-bold">
                  {users.reduce((sum, user) => sum + user.totalExpenses, 0)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <CurrencyDollarIcon className="w-8 h-8 text-orange-500 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Total Amount</p>
                <p className="text-2xl font-bold">
                  {formatCurrency(users.reduce((sum, user) => sum + user.totalAmount, 0))}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trips
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Expenses
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Average/Trip
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {user.nom}
                          </div>
                          <div className="text-sm text-gray-500">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{user.totalTrips}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{user.totalExpenses}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {formatCurrency(user.totalAmount)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {formatCurrency(user.averagePerTrip)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <button
                        onClick={() => handleViewReport(user)}
                        className="text-blue-600 hover:text-blue-900 p-1"
                        title="View report"
                      >
                        <EyeIcon className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleExport(user.id)}
                        disabled={exportLoading !== null}
                        className="text-green-600 hover:text-green-900 p-1 disabled:opacity-50"
                        title="Export report"
                      >
                        {exportLoading === user.id ? (
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-green-600"></div>
                        ) : (
                          <ArrowDownTrayIcon className="w-5 h-5" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredUsers.length === 0 && !loading && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <DocumentTextIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No reports available</h3>
            <p className="text-gray-500">No data to display at the moment.</p>
          </div>
        )}

        {/* Report viewing modal */}
        <ReportModal
          user={selectedUser}
          isOpen={isModalOpen}
          onClose={closeModal}
          onExport={handleModalExport}
        />
      </div>
    </RequireAuth>
  );
}