'use client';
import { useState, useEffect, useRef } from 'react';
import { 
  MapPinIcon, 
  ClockIcon,
  TrashIcon,
  EyeSlashIcon,
  EyeIcon // Nouvelle icône pour activer
} from '@heroicons/react/24/outline';
import { useAuth } from '@/context/AuthContext';
import RequireAuth from '@/components/RequireAuth';

interface User {
  id: string;
  nom: string;
  role: string;
  email: string;
  isActive: boolean;
  date_creation: string;
  date_expired: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { getUsers, desactiveCompte, activeCompte } = useAuth(); // Ajoutez activeCompte à useAuth
  const reportRef = useRef<HTMLDivElement>(null);
   const [toggleLoading, setToggleLoading] = useState<string | null>(null);
  const handleToggleCompte = async (id: string, isCurrentlyActive: boolean) => {
    try {
      setToggleLoading(id); 
      setError('');
      let result;
      
      if (isCurrentlyActive) {
        // Désactiver le compte
        result = await desactiveCompte(id);
      } else {
        // Activer le compte - vous devrez ajouter cette fonction à votre AuthContext
        result = await activeCompte(id);
      }
      
      if (result.ok) {
        setUsers(users.map(user => 
          user.id === id ? {...user, isActive: !isCurrentlyActive} : user
        ));
        setError('');
      } else {
        setError(result.message || `Erreur lors de ${isCurrentlyActive ? 'la désactivation' : "l'activation"}`);
      }
    } catch (err: any) {
      setError(`Erreur lors de ${isCurrentlyActive ? 'la désactivation' : "l'activation"}`);
      console.error('Toggle compte error:', err);
    }finally{
      setToggleLoading(null);
    }
  };



  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const result = await getUsers();
        
        if (result.ok) {
          setUsers(result.users || []);
        } else {
          setError(result.message || "Erreur lors du chargement des utilisateurs");
        }
      } catch (err: any) {
        setError("Erreur lors du chargement des utilisateurs");
        console.error('Erreur fetchUsers:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [getUsers]);

  if (loading) {
    return <div className="loading">Chargement des utilisateurs...</div>;
  }

  return (
    <RequireAuth>
      <div className="user-header">
        <h1 className="text-3xl font-bold drop-shadow-md">List of Users:</h1>
      </div>
      
    

      <div className="users-list space-y-4">
        {users.length === 0 ? (
          <div className="no-users text-center py-8">
            <p className="text-gray-500">Aucun utilisateur trouvé.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nom
                  </th>
                  <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rôle
                  </th>
                  <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date création
                  </th>
                  <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date expiration
                  </th>
                  <th className="px-6 py-3 border-b border-gray-200 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      {user.nom}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {user.role}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        user.isActive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {user.isActive ? 'Actif' : 'Inactif'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {user.date_creation}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {user.date_expired}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap space-x-2">
                      <button
                        onClick={() => handleToggleCompte(user.id, user.isActive)}
                        className={`px-3 py-1 text-sm rounded flex items-center ${
                          user.isActive
                            ? 'bg-orange-500 text-white hover:bg-orange-600'
                            : 'bg-green-500 text-white hover:bg-green-600'
                        }`}
                      >
                        {user.isActive ? (
                          <>
                            <EyeSlashIcon className="w-4 h-4 mr-1" />
                            Désactiver
                          </>
                        ) : (
                          <>
                            <EyeIcon className="w-4 h-4 mr-1" />
                            Activer
                          </>
                        )}
                      </button>
                      
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="report-content" ref={reportRef}>
        {/* Contenu du rapport */}
      </div>
    </RequireAuth>
  );
}