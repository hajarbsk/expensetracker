'use client';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import RequireAuth from '@/components/RequireAuth';

export default function EditTripPage() {
  const router = useRouter();
  const params = useParams();
  const { getTripById, editTrip } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [tripLoading, setTripLoading] = useState(true);

  const [trip, setTrip] = useState({
    departure: '',
    destination: '',
    departureDate: '',
    returnDate: '',
    budget: 0,
    purpose: '',
    statut: 'planned'
  });
  
  // Function to format date for input type="date"
  const formatDateForInput = (dateString: string) => {
    if (!dateString || dateString.includes('00-00') || dateString.includes('0000-00')) {
      return ''; // Return empty if invalid date
    }
    return dateString;
  };

  // Load trip data
  useEffect(() => {
    const loadTrip = async () => {
      if (!params.id) return;
      
      try {
        const result = await getTripById(params.id as string);
        
        if (result.ok && result.trip) {
          setTrip({
            departure: result.trip.depart || '',
            destination: result.trip.destination || '',
            departureDate: result.trip.date_depart || result.trip.date_Debut || '',
            returnDate: formatDateForInput(result.trip.date_fin || result.trip.date_Fin || ''),
            budget: Number(result.trip.budget) || 0,
            purpose: result.trip.modeTransport || result.trip.description || '',
            statut: result.trip.statut || 'planned'
          });
        } else {
          setError(result.message || 'Trip not found');
        }
      } catch (err) {
        setError('Error loading trip');
        console.error('Load trip error:', err);
      } finally {
        setTripLoading(false);
      }
    };

    loadTrip();
  }, [params.id, getTripById]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await editTrip(params.id as string, trip);

      if (result.ok) {
        router.push('/user/trips');
      } else {
        setError(result.message);
      }
    } catch (err) {
      if (err instanceof Error) {
        setError("Error during modification: " + err.message);
      } else {
        setError("Unknown error during modification");
      }
    } finally {
      setLoading(false);
    }
  };

  if (tripLoading) {
    return (
      <RequireAuth>
        <div className="user-header">
          <h1>Edit Trip</h1>
        </div>
        <div className="loading">Loading...</div>
      </RequireAuth>
    );
  }

  return (
    <RequireAuth>
      <div className="user-header">
        <h1>Edit Trip</h1>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="trip-form">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Departure city</label>
              <input 
                type="text" 
                value={trip.departure}
                onChange={(e) => setTrip({...trip, departure: e.target.value})}
                placeholder="Rabat"
                required
              />
            </div>
            <div className="form-group">
              <label>Destination</label>
              <input 
                type="text" 
                value={trip.destination}
                onChange={(e) => setTrip({...trip, destination: e.target.value})}
                placeholder="Tangier"
                required
              />
            </div>
            <div className="form-group">
              <label>Departure date</label>
              <input 
                type="date" 
                value={trip.departureDate}
                onChange={(e) => setTrip({...trip, departureDate: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Return date</label>
              <input 
                type="date" 
                value={trip.returnDate}
                onChange={(e) => setTrip({...trip, returnDate: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Estimated budget (MAD)</label>
              <input 
                type="number" 
                value={trip.budget}
                onChange={(e) => setTrip({...trip, budget: Number(e.target.value) || 0})}
                required
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select 
                value={trip.statut}
                onChange={(e) => setTrip({...trip, statut: e.target.value})}
                required
              >
                <option value="planned">Planned</option>
                <option value="in progress">In progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div className="form-group full-width">
              <label>Trip purpose</label>
              <textarea
                value={trip.purpose}
                onChange={(e) => setTrip({...trip, purpose: e.target.value})}
                placeholder="Mission details..."
                required
                rows={4}
              />
            </div>
          </div>
          <div className="form-actions">
            <Link href="/user/trips" className="cancel-btn">
              Cancel
            </Link>
            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Updating...' : 'Update'}
            </button>
          </div>
        </form>
      </div>
    </RequireAuth>
  );
}