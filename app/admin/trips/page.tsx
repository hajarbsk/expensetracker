'use client';
import { useState, useEffect, useRef } from 'react';
import { 
   MapPinIcon, 
  ClockIcon,
  TrashIcon,
  EyeSlashIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  XCircleIcon,
  PencilSquareIcon,
  XMarkIcon,
  DocumentTextIcon,
  BanknotesIcon,
  HomeIcon,
  TruckIcon,
  TicketIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '@/context/AuthContext';
import RequireAuth from '@/components/RequireAuth';

interface Expense {
  id: string;
  typeHebergement?: string;
  typeTransport?: string;
  commentaire: string;
  categorie: string;
  montant: number;
  dateCreation: string;
}

interface Trip {
  id: string;
  destination: string;
  depart: string;
  date_depart: string;
  date_fin: string;
  modeTransport: string;
  statut?: string;
  budget: string;
  userUUID: string;
  user_nom?: string;
  notes?: any[];
}

interface User {
  id: string;
  nom: string;
  email: string;
}


// Composant Modal pour afficher les notes de frais
function ExpenseModal({ trip, isOpen, onClose }: { trip: Trip; isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  // Fonction pour obtenir l'icône en fonction de la catégorie
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'transport':
        return <TruckIcon className="w-6 h-6 text-blue-500" />;
      case 'hebergement':
        return <HomeIcon className="w-6 h-6 text-green-500" />;
      case 'tours':
        return <TicketIcon className="w-6 h-6 text-purple-500" />;
      default:
        return <BanknotesIcon className="w-6 h-6 text-gray-500" />;
    }
  };

  // Fonction pour obtenir le libellé de la catégorie
  const getCategoryLabel = (category: string) => {
    const categories: { [key: string]: string } = {
      'transport': 'Transport',
      'hebergement': 'Hébergement',
      'tours': 'Tours & Activités',
      'autre': 'Autre'
    };
    return categories[category] || category;
  };

  // Fonction pour formater le montant
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD'
    }).format(amount);
  };

  // Calculer le total des frais
  const totalAmount = trip.notes?.reduce((sum, note) => sum + note.montant, 0) || 0;

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50 p-4 transition-opacity">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden transform transition-transform"> 
        <div className="flex items-center justify-between p-6 border-b border-gray-200">



          <div>
            <h2 className="text-2xl font-bold text-gray-900">Notes de frais</h2>
            <p className="text-gray-600 mt-1">
              Déplacement vers {trip.destination} du {new Date(trip.date_depart).toLocaleDateString()} au {new Date(trip.date_fin).toLocaleDateString()}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <XMarkIcon className="w-8 h-8" />
          </button>
        </div>

        {/* Corps du modal */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {!trip.notes || trip.notes.length === 0 ? (
            <div className="text-center py-12">
              <DocumentTextIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune note de frais</h3>
              <p className="text-gray-500">Aucune dépense n'a été enregistrée pour ce déplacement.</p>
            </div>
          ) : (
            <>
              {/* Résumé des frais */}
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-blue-900">Total des dépenses</h3>
                    <p className="text-blue-700">{trip.notes.length} note(s) de frais</p>
                  </div>
                  <div className="text-2xl font-bold text-blue-900">
                    {formatAmount(totalAmount)}
                  </div>
                </div>
              </div>

              {/* Liste des notes de frais */}
              <div className="space-y-4">
                {trip.notes.map((note, index) => (
                  <div key={note.id || index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          {getCategoryIcon(note.categorie)}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">
                            {getCategoryLabel(note.categorie)}
                          </h4>
                          <p className="text-gray-600 mt-1">
                            {note.categorie === 'transport' && note.typeTransport && `Type: ${note.typeTransport}`}
                            {note.categorie === 'hebergement' && note.typeHebergement && `Type: ${note.typeHebergement}`}
                          </p>
                          {note.commentaire && (
                            <p className="text-gray-700 mt-2">{note.commentaire}</p>
                          )}
                          <p className="text-sm text-gray-500 mt-2">
                            Ajouté le {new Date(note.dateCreation).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-green-600">
                          {formatAmount(note.montant)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Pied du modal */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function AdminTripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [filteredTrips, setFilteredTrips] = useState<Trip[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [usersLoading, setUsersLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [newBudget, setNewBudget] = useState('');
  const { getTripsByAdmin, getUsers, updateTripStatus, sendNotification } = useAuth();
   const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);

  const reportRef = useRef<HTMLDivElement>(null);
  
  const [loadingTripId, setLoadingTripId] = useState<string | null>(null);

  
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Charger les utilisateurs
        console.log('Chargement des utilisateurs...');
        const usersResult = await getUsers();
         console.log('Résultat utilisateurs:', usersResult);
        if (usersResult.ok) {
          setUsers(usersResult.users || []);
        } else {
          setError(usersResult.message || "Erreur lors du chargement des utilisateurs");
        }
        
         console.log('Chargement des déplacements...');
        // Charger tous les déplacements (passer une chaîne vide pour tous les utilisateurs)
        const tripsResult = await getTripsByAdmin('');
        if (tripsResult.ok) {
          // Ajouter le nom d'utilisateur à chaque trip
          const tripsWithUserNames = tripsResult.trips.map(trip => {
            const user = usersResult.users.find(u => u.id === trip.userUUID);
            return {
              ...trip,
              user_nom: user ? user.nom : 'Utilisateur inconnu'
            };
          });
          
          setTrips(tripsWithUserNames);
          setFilteredTrips(tripsWithUserNames);
        } else {
          setError(tripsResult.message || "Erreur lors du chargement des déplacements");
        }
      } catch (err: any) {
        setError("Erreur lors du chargement des données");
        console.error('Erreur fetchData:', err);
      } finally {
        setLoading(false);
        setUsersLoading(false);
      }
    };

    fetchData();
  }, [getTripsByAdmin, getUsers]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Charger les déplacements pour l'utilisateur sélectionné
      const tripsResult = await getTripsByAdmin(selectedUserId);
      if (tripsResult.ok) {
        // Ajouter le nom d'utilisateur à chaque trip
        const tripsWithUserNames = tripsResult.trips.map(trip => {
          const user = users.find(u => u.id === trip.userUUID);
          return {
            ...trip,
            user_nom: user ? user.nom : 'Utilisateur inconnu'
          };
        });
        
        setFilteredTrips(tripsWithUserNames);
      } else {
        setError(tripsResult.message || "Erreur lors de la recherche");
      }
    } catch (err: any) {
      setError("Erreur lors de la recherche");
      console.error('Erreur recherche:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleResetSearch = async () => {
    setSelectedUserId('');
    setLoading(true);
    
    try {
      // Recharger tous les déplacements
      const tripsResult = await getTripsByAdmin('');
      if (tripsResult.ok) {
        // Ajouter le nom d'utilisateur à chaque trip
        const tripsWithUserNames = tripsResult.trips.map(trip => {
          const user = users.find(u => u.id === trip.userUUID);
          return {
            ...trip,
            user_nom: user ? user.nom : 'Utilisateur inconnu'
          };
        });
        
        setTrips(tripsWithUserNames);
        setFilteredTrips(tripsWithUserNames);
      } else {
        setError(tripsResult.message || "Erreur lors du rechargement");
      }
    } catch (err: any) {
      setError("Erreur lors du rechargement");
      console.error('Erreur rechargement:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveTrip = async (tripId: string) => {
    try {
      setLoadingTripId(tripId);
      const result = await updateTripStatus(tripId, 'approuvé');
      if (result.ok) {
        setSuccess('Déplacement approuvé avec succès');
        const updatedTrips = trips.map(trip => 
          trip.id === tripId ? { ...trip, statut: 'approuvé' } : trip
        );
        setTrips(updatedTrips);
        setFilteredTrips(updatedTrips);
        const trip = trips.find(t => t.id === tripId);
        if (trip) {
          const notificationResult = await sendNotification(
          trip.userUUID,
          'Votre déplacement a été approuvé',
          `Votre déplacement de ${trip.depart} à ${trip.destination} a été approuvé par l'administrateur. Cliquez pour voir les détails.`,
          tripId 
        );
        
        if (!notificationResult.ok) {
          console.error('Erreur envoi notification:', notificationResult.message);
        }
      }        
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.message || "Erreur lors de l'approbation");
      }
    } catch (error) {
      setError("Erreur lors de l'approbation");
    } finally {
      setLoadingTripId(null);
    }
  };

  const handleRejectTrip = async (tripId: string) => {
    try {
      setLoadingTripId(tripId);
      const result = await updateTripStatus(tripId, 'refusé');
      if (result.ok) {
        setSuccess('Déplacement refusé avec succès');
        
        // Mettre à jour la liste
        const updatedTrips = trips.map(trip => 
          trip.id === tripId ? { ...trip, statut: 'refusé' } : trip
        );
        setTrips(updatedTrips);
        setFilteredTrips(updatedTrips);
        
        // Envoyer une notification à l'utilisateur
        const trip = trips.find(t => t.id === tripId);
        if (trip) {
          await sendNotification(
            trip.userUUID,
            'Votre déplacement a été refusé',
            `Votre déplacement vers ${trip.destination} du ${new Date(trip.date_depart).toLocaleDateString()} a été refusé par l'administrateur.`
          );
        }
        
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.message || "Erreur lors du refus");
      }
    } catch (error) {
      setError("Erreur lors du refus");
    } finally {
      setLoadingTripId(null);
    }
  };

  const handleEditBudget = (trip: Trip) => {
    setEditingTrip(trip);
    setNewBudget(trip.budget);
  };

  const handleSaveBudget = async () => {
    if (!editingTrip || !newBudget) return;
    
    try {
      const result = await updateTripStatus(editingTrip.id, editingTrip.statut || 'en attente', newBudget);
      if (result.ok) {
        setSuccess('Budget modifié avec succès');
        
        // Mettre à jour la liste
        const updatedTrips = trips.map(trip => 
          trip.id === editingTrip.id ? { ...trip, budget: newBudget } : trip
        );
        setTrips(updatedTrips);
        setFilteredTrips(updatedTrips);
        setEditingTrip(null);
        
        // Envoyer une notification à l'utilisateur
        await sendNotification(
          editingTrip.userUUID,
          'Budget de déplacement modifié',
          `Le budget de votre déplacement vers ${editingTrip.destination} a été modifié à ${newBudget} MAD.`
        );
        
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.message || "Erreur lors de la modification du budget");
      }
    } catch (error) {
      setError("Erreur lors de la modification du budget");
    }
  };

 const handleViewExpenses = (trip: Trip) => {
    setSelectedTrip(trip);
    setIsExpenseModalOpen(true);
  };

  const closeExpenseModal = () => {
    setIsExpenseModalOpen(false);
    setSelectedTrip(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading">Chargement des déplacements...</div>
      </div>
    );
  }

  return (
    <RequireAuth>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Gestion des déplacements</h1>
        </div>
        
       
        
        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}

        {/* Formulaire de recherche */}
        <div className="mb-6 bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-3">Rechercher par utilisateur</h2>
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-end gap-4">
            <div className="flex-grow">
              <label htmlFor="user-select" className="block text-sm font-medium text-gray-700 mb-1">
                Sélectionner un utilisateur
              </label>
              <select
                id="user-select"
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={usersLoading}
              >
                <option value=""></option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.nom} - {user.email}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex gap-2">
              <button 
                type="submit" 
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center"
                disabled={loading}
              >
                <MagnifyingGlassIcon className="w-5 h-5 mr-2" />
                {loading ? 'Recherche...' : 'Rechercher'}
              </button>
              
              {selectedUserId && (
                <button 
                  type="button" 
                  onClick={handleResetSearch}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                  disabled={loading}
                >
                  Réinitialiser
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Modal d'édition du budget */}
        {editingTrip && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-96">
              <h3 className="text-lg font-semibold mb-4">Modifier le budget</h3>
              <input
                type="number"
                value={newBudget}
                onChange={(e) => setNewBudget(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded mb-4"
                placeholder="Nouveau budget"
              />
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setEditingTrip(null)}
                  className="px-4 py-2 bg-gray-500 text-white rounded"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSaveBudget}
                  className="px-4 py-2 bg-blue-500 text-white rounded"
                >
                  Sauvegarder
                </button>
              </div>
            </div>
          </div>
        )}
        
         {selectedTrip && (
            <ExpenseModal 
              trip={selectedTrip} 
              isOpen={isExpenseModalOpen} 
              onClose={closeExpenseModal} 
            />
          )}

        
        <div className="trips-list">
          {filteredTrips.length === 0 ? (
            <div className="text-center py-8 bg-white rounded-lg shadow">
              <p className="text-gray-500">
                {selectedUserId 
                  ? "Aucun déplacement trouvé pour cet utilisateur." 
                  : "Aucun déplacement trouvé."
                }
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto bg-white rounded-lg shadow">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Départ
                    </th>
                    <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Destination
                    </th>
                    <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Dates
                    </th>
                    <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Budget
                    </th>
                    <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Statut
                    </th>
                    <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredTrips.map((trip) => (
                    <tr key={trip.id} className="hover:bg-gray-50">
                      
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <MapPinIcon className="w-4 h-4 mr-1 text-gray-500" />
                          {trip.depart}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <MapPinIcon className="w-4 h-4 mr-1 text-blue-500" />
                          {trip.destination}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <ClockIcon className="w-4 h-4 mr-1 text-gray-500" />
                          {new Date(trip.date_depart).toLocaleDateString()} - {new Date(trip.date_fin).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {trip.modeTransport}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {trip.budget} MAD
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          trip.statut === 'approuvé' 
                            ? 'bg-green-100 text-green-800' 
                            : trip.statut === 'refusé'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {trip.statut || 'en attente'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap space-x-2">
                        <button
                          onClick={() => handleApproveTrip(trip.id)}
                          disabled={trip.statut === 'approuvé' || loadingTripId === trip.id}
                          className={`px-2 py-1 text-sm rounded ${
                            trip.statut === 'approuvé'
                              ? 'bg-green-300 text-white cursor-not-allowed'
                              : 'bg-green-500 text-white hover:bg-green-600'
                          }`}
                          title="Approuver"
                        >
                          <CheckCircleIcon className="w-4 h-4" />
                        </button>
                        
                        <button
                          onClick={() => handleRejectTrip(trip.id)}
                          disabled={trip.statut === 'refusé' || loadingTripId === trip.id}
                          className={`px-2 py-1 text-sm rounded ${
                            trip.statut === 'refusé'
                              ? 'bg-red-300 text-white cursor-not-allowed'
                              : 'bg-red-500 text-white hover:bg-red-600'
                          }`}
                          title="Refuser"
                        >
                          <XCircleIcon className="w-4 h-4" />
                        </button>
                        
                        <button
                          onClick={() => handleEditBudget(trip)}
                          className="px-2 py-1 text-sm bg-yellow-500 text-white rounded hover:bg-yellow-600"
                          title="Modifier le budget"
                        >
                          <PencilSquareIcon className="w-4 h-4" />
                        </button>
                        
                        <button
                          onClick={() => handleViewExpenses(trip)}
                          className="px-2 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                          title="Voir les frais"
                        >
                          
                          <EyeSlashIcon className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </RequireAuth>
  );
}