'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  PlusIcon, 
  MapPinIcon, 
  ClockIcon,
  PencilIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '@/context/AuthContext';
import RequireAuth from '@/components/RequireAuth';

interface Trip {
  id: string;
  destination: string;
  depart: string;
  date_depart: string;
  date_fin: string;
  modeTransport: string;
  statut?: string;
  budget: string;
  notes: Expense[]; // Added notes directly in the Trip object
}

interface Expense {
  id: string;
  categorie: string;
  typeTransport: string;
  typeHebergement: string;
  toursID: string;
  commentaire: string;
  montant: number;
  dateCreation: string;
}

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { getTripsWithExpenses, deleteTrip } = useAuth();

  const handleDeleteTrip = async (id: string) => {
    try {
      const result = await deleteTrip(id);
      
      if (result.ok) {
        setTrips(trips.filter(trip => trip.id !== id));
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError("Error during deletion"); // Translated from "Erreur lors de la suppression"
      console.error('Delete error:', err);
    }
  };

  useEffect(() => {
    const fetchTrips = async () => {
      const result = await getTripsWithExpenses();
      
      if (result.ok) {
        setTrips(result.trips || []);
      } else {
        setError(result.message);
      }
      setLoading(false);
    };

    fetchTrips();
  }, [getTripsWithExpenses]);

  if (loading) {
    return <div className="loading">Loading trips...</div>; // Translated from "Chargement des déplacements..."
  }
  return (
    <RequireAuth>
      <div className="user-header">
        <h1 style={{ fontSize: "30px",marginLeft:"0",marginRight:"0",width:"100%",justifyContent:"flex-start"}}><strong>My Trips</strong></h1> 
        <Link href="/user/trips/create" className="add-trip-btn">
          <PlusIcon className="icon" />
          New Trip 
        </Link>
      </div>

      <div className="trips-list">
        {trips.length === 0 ? (
          <div className="no-trips">
            <p>No trips found.</p> 
          </div>
        ) : (
          trips.map((trip) => {
            const expenses = trip.notes || [];
            const totalAmount = expenses.reduce((sum, expense) => sum + expense.montant, 0);
            
            return (
              <div key={trip.id} className="trip-card">
                <div className="trip-header">
                  <div className="trip-route">
                    <MapPinIcon className="icon" />
                    <span>{trip.depart} → {trip.destination}</span>
                  </div>
                  <div className="trip-dates">
                    <ClockIcon className="icon" />
                    <span>{trip.date_depart} to {trip.date_fin}</span> {/* Translated "au" to "to" */}
                  </div>
                </div>
                
                <div className="trip-purpose">
                    <p><strong>Description:</strong> {trip.modeTransport}</p>
                    <p><strong>Budget:</strong> {trip.budget} MAD</p>
                  
                  <div className='statusBtn'>
                    {trip.statut && <p><strong>Status:</strong> {trip.statut}</p>} 
                  </div>
                </div>
                
                {/* Expense notes display */}
                <div className="expenses-section">
                  <h3>Expense Notes</h3> {/* Translated from "Notes de frais" */}
                  {expenses.length === 0 ? (
                    <p className="no-expenses">No expense notes for this trip</p> 
                  ) : (
                    <div className="expenses-list">
                      {expenses.map((expense) => (
                        <div key={expense.id} className="expense-item">
                          <div className="expense-info">
                            <h4>{expense.categorie}</h4>
                            {expense.typeTransport && <p>Transport: {expense.typeTransport}</p>}
                            {expense.typeHebergement && <p>Accommodation: {expense.typeHebergement}</p>}
                            {expense.toursID && <p>Tour ID: {expense.toursID}</p>}
                            <p className="expense-comment">{expense.commentaire}</p>
                            <p className="expense-date">
                              Creation date: {expense.dateCreation} 
                            </p>
                          </div>
                          <div className="expense-amount">
                            {expense.montant.toFixed(2)} MAD
                          </div>
                        </div>
                      ))}
                      <div className="expense-total">
                        <strong>Total expenses: {totalAmount.toFixed(2)} MAD</strong> 
                      </div>
                    </div>
                  )}
                  
                  <Link 
                    href={`/user/trips/${trip.id}/expenses`}
                    className="add-expense-btn"
                  >
                    + Add expenses 
                  </Link>
                </div>
                
                <div className="trip-actions">
                  <Link 
                    href={`/user/trips/${trip.id}/edit`}
                    className="action-btn edit"
                  >
                    <PencilIcon className="icon" />
                    Edit 
                  </Link>
                  <button
                    onClick={() => handleDeleteTrip(trip.id)}
                    className="action-btn delete"
                  >
                    <TrashIcon className="icon" />
                    Delete 
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <style jsx>{`
        .user-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .add-trip-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: #3b82f6;
          color: white;
          text-decoration: none;
          border-radius: 6px;
          font-weight: 500;
        }
        
        .trip-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          margin-bottom: 20px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .trip-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }
        
        .trip-route, .trip-dates {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .icon {
          width: 18px;
          height: 18px;
        }
        
        .trip-purpose {
          margin-bottom: 20px;
        }
        
        .expenses-section {
          margin-bottom: 20px;
          padding: 15px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .expenses-section h3 {
          margin-bottom: 15px;
          color: #374151;
        }
        
        .expense-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .expense-info h4 {
          margin: 0 0 5px 0;
          text-transform: capitalize;
          color: #111827;
        }
        
        .expense-comment {
          margin: 0 0 5px 0;
          color: #6b7280;
          font-size: 14px;
        }
        
        .expense-date {
          margin: 0;
          color: #9ca3af;
          font-size: 12px;
        }
        
        .expense-amount {
          font-weight: 600;
          color: #059669;
        }
        
        .expense-total {
          padding: 10px;
          border-top: 2px solid #e5e7eb;
          text-align: right;
          font-size: 16px;
          margin-top: 10px;
        }
        
        .no-expenses {
          text-align: center;
          color: #6b7280;
          padding: 20px 0;
        }
        
        .add-expense-btn {
          display: inline-block;
          padding: 8px 16px;
          background: #10b981;
          color: white;
          text-decoration: none;
          border-radius: 6px;
          margin-top: 10px;
        }
        
        .trip-actions {
          display: flex;
          gap: 10px;
        }
        
        .action-btn {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 8px 16px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
        }
        
        .action-btn.edit {
          background: #e0e7ff;
          color: #3730a3;
        }
        
        .action-btn.delete {
          background: #fee2e2;
          color: #dc2626;
        }
        
        .loading {
          text-align: center;
          padding: 40px;
          font-size: 18px;
        }
        
        .error-message {
          background: #fee2e2;
          color: #dc2626;
          padding: 12px;
          border-radius: 6px;
          margin-bottom: 20px;
        }
      `}</style>
    </RequireAuth>
  );
}