'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { TrashIcon, ArrowLeftIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface Trip {
  id: string;
  departure: string;
  destination: string;
  date_Debut: string;
  date_Fin: string;
}

export default function DeleteTripPage() {
  const { id } = useParams();
  const router = useRouter();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load trip data
  useEffect(() => {
    const fetchTrip = async () => {
      try {
        setIsLoading(true);
        const res = await fetch('http://localhost:8034/rest/$catalog/getDeplacementById', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('exp_token')}`
          },
          body: JSON.stringify(id)
        });

        const data = await res.json();
        
        if (data.result && data.result.success) {
          setTrip({
            id: data.result.deplacement.id,
            departure: data.result.deplacement.depart,
            destination: data.result.deplacement.destination,
            date_Debut: data.result.deplacement.date_Debut,
            date_Fin: data.result.deplacement.date_Fin
          });
        } else {
          setError(data.result?.error || "Trip not found");
        }
      } catch (err) {
        setError("Error loading trip");
        console.error('Fetch trip error:', err);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchTrip();
  }, [id]);

  const handleDelete = async () => {
    if (!trip) return;
    
    try {
      setIsDeleting(true);
      setError(null);

      const res = await fetch('http://localhost:8034/rest/$catalog/deleteDeplacement', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('exp_token')}`
        },
        body: JSON.stringify({
          deplacementId: trip.id
        })
      });

      const data = await res.json();
      
      if (data.result && data.result.success) {
        // Redirect to trips list
        router.push('/user/trips');
      } else {
        setError(data.result?.error || "Error during deletion");
      }
    } catch (err) {
      setError("Network error during deletion");
      console.error('Delete error:', err);
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-lg">Loading...</div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-red-600">{error}</div>
    </div>
  );

  if (!trip) return (
    <div className="min-h-screen flex items-center justify-center">
      <div>Trip not found</div>
    </div>
  );

  return (
    <>
      <div className="user-header">
        <button 
          onClick={() => router.back()} 
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
        >
          <ArrowLeftIcon className="h-5 w-5" />
          Back
        </button>
        <h1 className="mt-4">Confirm Deletion</h1>
      </div>

      <div className="max-w-2xl mx-auto mt-8">
        <div className="bg-white rounded-lg shadow-lg border border-red-200 p-6">
          <div className="text-center mb-6">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100">
              <ExclamationTriangleIcon className="h-10 w-10 text-red-600" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-gray-900">
              Are you sure you want to delete this trip?
            </h2>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <h3 className="font-medium text-red-800 mb-2">Trip details:</h3>
            <div className="space-y-2 text-sm text-red-700">
              <p><span className="font-medium">From:</span> {trip.departure}</p>
              <p><span className="font-medium">To:</span> {trip.destination}</p>
              <p><span className="font-medium">Departure date:</span> {new Date(trip.date_Debut).toLocaleDateString()}</p>
              <p><span className="font-medium">Return date:</span> {new Date(trip.date_Fin).toLocaleDateString()}</p>
            </div>
          </div>

          <p className="text-red-600 text-sm mb-6 text-center">
            ⚠️ This action is irreversible. All associated data will be permanently deleted.
          </p>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <div className="flex justify-center gap-4">
            <button
              onClick={() => router.push('/user/trips')}
              disabled={isDeleting}
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              {isDeleting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Deleting...
                </>
              ) : (
                <>
                  <TrashIcon className="h-4 w-4" />
                  Delete permanently
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}