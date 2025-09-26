'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PlusIcon } from '@heroicons/react/24/outline';

// Type pour un déplacement
export interface Trip {
  id: string;
  departure: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  purpose: string;
  expenses: Expense[];
}

// Type pour une dépense
export interface Expense {
  type: 'transport' | 'hotel' | 'restauration' | 'autre';
  amount: number;
  description: string;
  city: string;
}

interface TripListProps {
  trips: Trip[]; // Vous pouvez passer les trips en props ou les fetch dans le composant
  limit?: number;
}

export function TripList({ trips = [], limit }: TripListProps) {
  const displayedTrips = limit ? trips.slice(0, limit) : trips;

  return (
    <div className="trips-list">
      {displayedTrips.length === 0 ? (
        <div className="empty-state">
          <p>Aucun déplacement enregistré</p>
        </div>
      ) : (
        displayedTrips.map((trip) => (
          <TripCard key={trip.id} trip={trip} />
        ))
      )}
    </div>
  );
}

function TripCard({ trip }: { trip: Trip }) {
  return (
    <div className="trip-card">
      <div className="trip-header">
        <h4>{trip.departure} → {trip.destination}</h4>
        <span className="trip-dates">
          Du {formatDate(trip.departureDate)} au {formatDate(trip.returnDate)}
        </span>
      </div>
      <p className="trip-purpose">{trip.purpose}</p>
      <Link href={`/user/trips/${trip.id}`} className="view-details">
        Voir détails
      </Link>
    </div>
  );
}

export function CreateTripButton() {
  return (
    <Link href="/user/trips/create" className="primary-button">
      <PlusIcon className="icon" />
      Nouveau déplacement
    </Link>
  );
}

// Fonction utilitaire pour formater les dates
function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}
export function CreateTripForm() {
  const [trip, setTrip] = useState({
    departure: '',
    destination: '',
    departureDate: '',
    returnDate: '',
    purpose: ''
  });

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Enregistrement API
    router.refresh();
  };

  return (
    <div className="trip-form">
      <h2>Ajouter un déplacement</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        {/* Champs du formulaire */}
        <div className="form-actions">
          <button type="button" onClick={() => router.back()} className="cancel-btn">
            Annuler
          </button>
          <button type="submit" className="submit-btn">
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
}