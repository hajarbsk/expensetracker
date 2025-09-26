'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext'; 
import RequireAuth from '@/components/RequireAuth';

export default function CreateTripPage() {
  const router = useRouter();
  const { createTrip } = useAuth(); // ← USING CONTEXT
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();
  console.log("user logged in with: ", user);

  const [trip, setTrip] = useState({
    departure: '',
    destination: '',
    departureDate: '',
    returnDate: '',
    budget: 0,
    purpose: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    // ADD THIS DEBUG BEFORE CALL
    console.log('Trip data:', trip);
    
    try {
      const result = await createTrip(trip);
      if (result.ok) {
        console.log("Created successfully");
        router.push('/user/trips');
      } else {
        setError(result.message);
      }
    } catch (err) {
      if (err instanceof Error) {
        setError("Error during creation: " + err.message);
        console.log("Detailed error:", err);
      } else {
        setError("Unknown error during creation");
        console.log("Unknown error:", err);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <RequireAuth>
      <div className="user-header">
        <h1 ><strong>Create a new trip</strong></h1>
      </div>

     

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
              <label>Estimated budget</label>
              <input 
                type="number" 
                value={trip.budget}
                onChange={(e) => setTrip({...trip, budget: Number(e.target.value) || 0})}
                required
              />
            </div>
            <div className="form-group full-width">
              <label>Trip purpose</label>
              <textarea
                value={trip.purpose}
                onChange={(e) => setTrip({...trip, purpose: e.target.value})}
                placeholder="Mission details..."
                required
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
              {loading ? 'Creating...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </RequireAuth>
  );
}