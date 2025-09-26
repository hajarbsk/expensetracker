'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
   const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false); // ← Ajoutez cet état
  const [error, setError] = useState(''); // ← Ajoutez cet état
  const router = useRouter();

  useEffect(() => {
    // Restaurer depuis le localStorage
    const userData = localStorage.getItem('exp_user');
    const tokenData = localStorage.getItem('exp_token');
    
    if (userData && tokenData) {
      setUser(JSON.parse(userData));
      setToken(tokenData);
    }
  }, []);

const login = async ({ email, password }) => {
    try {
      const res = await fetch('http://localhost:8034/rest/$catalog/authentify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify([{ email, password }])
      });
      
      const data = await res.json();

      if (data.result && data.result.success) {
        const { user, token } = data.result;
        const userObj = { 
          id: user.id || user.email, 
          email: user.email,
          role: user.role || 'user',
          nom: user.nom ,
          UUID: user.id // ← AJOUT IMPORTANT pour 4D
        };
        
        setUser(userObj);
        setToken(token);
        localStorage.setItem('exp_user', JSON.stringify(userObj));
        localStorage.setItem('exp_token', token);
        
        return { ok: true, user: userObj };
      } else {
        return { ok: false, message: data.result?.message || 'Échec de l\'authentification' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { ok: false, message: 'Erreur réseau' };
    }
};

const createTrip = async (tripData) => {
  try {
    const userData = JSON.parse(localStorage.getItem('exp_user'));
    
      if (!userData || !userData.UUID) {
      console.error('User data missing or UUID missing:', userData);
      return { ok: false, message: "Utilisateur non connecté" };
    }

    const tripPayload = {
      user_UUID: userData.UUID,
      depart: tripData.departure,
      destination: tripData.destination,
      date_Debut: tripData.departureDate,
      date_Fin: tripData.returnDate,
      description: tripData.purpose,
      statut: "planifié",
      budget: tripData.budget
    };
    
    console.log('Payload to send:', tripPayload);
    console.log('Token from state:', token); // ← Utilise le state token
    console.log('Token:', localStorage.getItem('exp_token'));

    const res = await fetch('http://localhost:8034/rest/$catalog/saveDeplacement', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('exp_token')}`
      },
      body: JSON.stringify([tripPayload])
    });
     console.log('Response status:', res.status);
     console.log('Response status text:', res.statusText);

    const data = await res.json();
    console.log('Full response:', data);

    if (data.result && data.result.success) {
      return { ok: true, tripId: data.result.deplacementId };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || data.result?.message || "Erreur lors de la création" 
      };
    }
  } catch (err) {
    console.error('Create trip error:', err);
    return { ok: false, message: "Erreur réseau : " + err.message };
  }
};


// Dans votre AuthContext.jsx
const getTripById = async (tripId) => {
  try {
    const res = await fetch('http://localhost:8034/rest/$catalog/getDeplacementById', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('exp_token')}`
      },
      body: JSON.stringify([tripId])
    });

    const data = await res.json();
    
    if (data.result && data.result.success) {
      return { 
        ok: true, 
        trip: data.result.deplacement 
      };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || data.result?.message || "Erreur lors de la récupération" 
      };
    }
  } catch (err) {
    console.error('Get trip error:', err);
    return { ok: false, message: "Erreur réseau : " + err.message };
  }
};

const getTripsByAdmin = async (userId = '') => {
  try {
    const token = localStorage.getItem('exp_token');
    
    // Si userId est une chaîne vide, on envoie null pour récupérer tous les déplacements
    const requestBody = userId === '' ? [null] : [userId];
    
    const response = await fetch('http://localhost:8034/rest/$catalog/getDeplacementsAvecNotes', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });
    
    const data = await response.json();
    
    if (data.result && data.result.success) {
      return { 
        ok: true, 
        trips: data.result.deplacements || [] 
      };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || "Erreur lors de la récupération des déplacements" 
      };
    }
  } catch (error) {
    console.error('Error fetching trips:', error);
    return { ok: false, message: 'Erreur de connexion' };
  }
};


const editTrip = async (tripId, tripData) => {
  try {
    const userData = JSON.parse(localStorage.getItem('exp_user'));
    
    if (!userData || !userData.UUID) {
      return { ok: false, message: "Utilisateur non connecté" };
    }

    const tripPayload = {
      deplacementId: tripId,
      user_UUID: userData.UUID,
      depart: tripData.departure,
      destination: tripData.destination,
      date_Debut: tripData.departureDate,
      date_Fin: tripData.returnDate,
      description: tripData.purpose,
      statut: tripData.statut || "planifié",
      budget: tripData.budget
    };
    
    console.log('Edit payload:', tripPayload);

    const res = await fetch('http://localhost:8034/rest/$catalog/updateDeplacement', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('exp_token')}`
      },
      body: JSON.stringify([JSON.stringify(tripPayload)]) 
    });

    const data = await res.json();
    console.log('Edit response:', data);

    if (data.result && data.result.success) {
      console.log("suuuuuuuuuuuuuccess");
      
      return { ok: true, message: data.result.message };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || data.result?.message || "Erreur lors de la modification" 
      };
    }
  } catch (err) {
    console.error('Edit trip error:', err);
    return { ok: false, message: "Erreur réseau : " + err.message };
  }
};
 


const getUsers = async () => {
  try {
    const userData = JSON.parse(localStorage.getItem('exp_user'));
   const token = localStorage.getItem('exp_token'); 
    if (!userData || !userData.UUID) {
    console.error('User data missing or UUID missing:', userData);
    return { ok: false, message: "Utilisateur non connecté" };
    }
    const res = await fetch('http://localhost:8034/rest/$catalog/getAllUsers', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify([{id:userData.UUID}])
    });
    
    if (!res.ok) {
      throw new Error('Erreur réseau: ' + res.status);
    }
    const data = await res.json();
    
    if (data.result && data.result.success) {
      return { 
        ok: true, 
        users: data.result.users 
      };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || data.result?.message || "Erreur lors de la récupération" 
      };
    }
  } catch (error) {
    console.error('Get users error:', error);
    return { ok: false, message: "Erreur réseau : " + error.message };
  }
};

const desactiveCompte = async (targetUserId) => {
  try {
    const token = localStorage.getItem('exp_token');
    const userData = JSON.parse(localStorage.getItem('exp_user'));

    const response = await fetch('http://localhost:8034/rest/$catalog/desactiveCompte', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify([{id: userData.UUID, targetId: targetUserId}])
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Envoyer une notification à l'utilisateur
      await fetch('http://localhost:8034/rest/$catalog/sendNotification', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([{ 
          userId: targetUserId, 
          title: "Compte désactivé", 
          message: "Votre compte a été désactivé par un administrateur.",
          type: "account_deactivated"
        }])
      });
      
      return { ok: true, message: data.message };
    } else {
      return { 
        ok: false, 
        message: data.error || "Erreur lors de la désactivation" 
      };
    }    
  } catch (error) {
    console.error('Désactivation error:', error);
    return { ok: false, message: "Erreur réseau : " + error.message };
  }
};

const deleteCompte = async (targetUserId) => {
  try {
    const token = localStorage.getItem('exp_token');
    const userData = JSON.parse(localStorage.getItem('exp_user'));

    const response = await fetch('http://localhost:8034/rest/$catalog/deleteCompte', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify([{id:userData.UUID, targetId:targetUserId}])
    });

    const responseText = await response.text();
    let data;
    
    try {
      data = JSON.parse(responseText);
    } catch (parseError) {
      console.error('Erreur parsing JSON:', parseError);
      return { 
        ok: false, 
        message: "Réponse invalide du serveur" 
      };
    }

    // Vérifier la structure de la réponse
    if (data.result && data.result.success) {
      return { ok: true, message: data.result.message };
    } else if (data.success) {
      return { ok: true, message: data.message };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || data.error || "Erreur lors de la suppression" 
      };
    }
  } catch (err) {
    console.error('Delete error:', err);
    return { ok: false, message: "Erreur réseau : " + err.message };
  }
};

const deleteTrip = async (tripId) => {
  try {
     console.log('Envoi de la suppression pour tripId:', tripId);
    const payload = {
      deplacementId: tripId
    };
    console.log('Payload:', payload);

    const response = await fetch('http://localhost:8034/rest/$catalog/deleteDeplacement', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify([tripId ])
    });
    console.log('=== RÉPONSE SERVEUR ===');
    console.log('Status:', response.status);
    console.log('Status text:', response.statusText);
    console.log('Headers:', Object.fromEntries([...response.headers]));

    // Essayer de lire le texte de la réponse d'abord pour debug
    const responseText = await response.text();
    console.log('Response text:', responseText);

      let data;
       try {
      data = JSON.parse(responseText);
      console.log('Data parsed:', data);
    } catch (parseError) {
      console.error('Erreur parsing JSON:', parseError);
      console.log('Response raw:', responseText);
      return { 
        ok: false, 
        message: "Réponse invalide du serveur" 
      };
    }

    if (data.result && data.result.success) {
      // Mettre à jour l'état local
      console.log('=== SUPPRESSION RÉUSSIE ===');
      setTrips(trips.filter(trip => trip.id !== tripId));
      return { ok: true, message: data.result.message };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || "Erreur lors de la suppression" 
      };
    }
  } catch (err) {
    console.error('Delete error:', err);
    return { ok: false, message: "Erreur réseau : " + err.message };
  }
};

const API = 'http://localhost:8034/rest/$catalog';

const updateTripStatus = async (tripId, status, budget) => {
  try {
    const token = localStorage.getItem('exp_token');
    const response = await fetch('http://localhost:8034/rest/$catalog/updateTripStatus', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([{ 
        tripId: tripId, 
        newStatus: status, 
        newBudget: budget || '' 
      }])
    });
    const data = await response.json();
    return { ok: data.result.success, message: data.result.message || data.result.error };
  } catch (e) {
    return { ok: false, message: 'Erreur de connexion' };
  }
};

const sendNotification = async (userId, title, message, tripId) => {
  try {
    const token = localStorage.getItem('exp_token');
    const response = await fetch('http://localhost:8034/rest/$catalog/sendNotification', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([{ 
        userId: userId, 
        title: title, 
        message: message, 
        tripId: tripId || '' 
      }])
    });
    const data = await response.json();
    return { ok: data.result.success, message: data.result.message || data.result.error };
  } catch (e) {
    return { ok: false, message: 'Erreur de connexion' };
  }
};

const getUserNotifications = async (userId) => {
  try {
    const token = localStorage.getItem('exp_token');
    const response = await fetch('http://localhost:8034/rest/$catalog/getUserNotifications', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([userId])
    });
    const data = await response.json();
    return { 
      ok: data.result.success, 
      notifications: data.result.notifications || [],
      message: data.result.error 
    };
  } catch (e) {
    return { ok: false, message: 'Erreur de connexion', notifications: [] };
  }
};


const markNotificationRead = async (notifId) => {
  try {
    const token = localStorage.getItem('exp_token');
    const response = await fetch('http://localhost:8034/rest/$catalog/markNotificationRead', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([{ notifId: notifId }])
    });
    const data = await response.json();
    return { ok: data.result.success, message: data.result.message || data.result.error };
  } catch (e) {
    return { ok: false, message: 'Erreur de connexion' };
  }
};

const getAdminNotifications = async () => {
  try {
    const token = localStorage.getItem('exp_token');
    const userData = JSON.parse(localStorage.getItem('exp_user'));
    
    const response = await fetch('http://localhost:8034/rest/$catalog/getAdminNotifications', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([userData.UUID]) // Send admin user ID
    });
    
    const data = await response.json();
    return { 
      ok: data.result.success, 
      notifications: data.result.notifications || [],
      message: data.result.error 
    };
  } catch (e) {
    return { ok: false, message: 'Connection error', notifications: [] };
  }
};

const getPendingTripsCount = async () => {
  try {
    const token = localStorage.getItem('exp_token');
    const response = await fetch('http://localhost:8034/rest/$catalog/getPendingTripsCount', {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    const data = await response.json();
    return { 
      ok: data.result.success, 
      count: data.result.count || 0,
      message: data.result.error 
    };
  } catch (e) {
    return { ok: false, message: 'Erreur de connexion', count: 0 };
  }
};

// Get user statistics - CORRIGÉ
const getUserStatistics = async (userId) => {
  try {
    const token = localStorage.getItem('exp_token');
    const userData = JSON.parse(localStorage.getItem('exp_user') || '{}');
    
    if (!userData || !userData.UUID) {
      return { ok: false, message: "User not authenticated" };
    }
    
    if (!token) {
      return { ok: false, message: "No authentication token" };
    }
    
    const res = await fetch('http://localhost:8034/rest/$catalog/getUserStatistics', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify([{ userId: userData.UUID }])
    });
    
    if (!res.ok) {
      throw new Error('Network error: ' + res.status);
    }
    
    const data = await res.json();
    
    if (data.result && data.result.success) {
      return { 
        ok: true, 
        statistics: data.result.statistics 
      };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || "Error fetching statistics" 
      };
    }
  } catch (error) {
    console.error('Get user statistics error:', error);
    return { ok: false, message: "Network error: " + error.message };
  }
};



// Get admin statistics
const getAdminStatistics = async () => {
  try {
    const userData = JSON.parse(localStorage.getItem('exp_user') || '{}');
    const token = localStorage.getItem('exp_token');
    
    if (!userData || !userData.UUID) {
      return { ok: false, message: "User not authenticated" };
    }
    
    if (!token) {
      return { ok: false, message: "No authentication token" };
    }
    
    const res = await fetch('http://localhost:8034/rest/$catalog/getAdminStatistics', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify([{ userId: userData.UUID }])
    });
    
    if (!res.ok) {
      throw new Error('Network error: ' + res.status);
    }
    
    const data = await res.json();
    
    if (data.result && data.result.success) {
      return { 
        ok: true, 
        statistics: data.result.statistics 
      };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || "Error fetching admin statistics" 
      };
    }
  } catch (error) {
    console.error('Get admin statistics error:', error);
    return { ok: false, message: "Network error: " + error.message };
  }
};

const getUsersAndTrips = async () => {

  try {
    // Safely get and parse user data
    const userDataStr = localStorage.getItem('exp_user');
    const token = localStorage.getItem('exp_token'); 
    
    if (!userDataStr) {
      console.error('User data not found in localStorage');
      return { ok: false, message: "Utilisateur non connecté" };
    }
    
    let userData;
    try {
      userData = JSON.parse(userDataStr);
    } catch (parseError) {
      console.error('Error parsing user data:', parseError);
      return { ok: false, message: "Données utilisateur corrompues" };
    }
    
    if (!userData || !userData.UUID) {
      console.error('User data missing or UUID missing:', userData);
      return { ok: false, message: "Données utilisateur incomplètes" };
    }
    
    const res = await fetch('http://localhost:8034/rest/$catalog/getUsersAndTrips', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify([{id: userData.UUID}])
    });
    
    if (!res.ok) {
      throw new Error('Erreur réseau: ' + res.status);
    }
    
    const data = await res.json();
    
    if (data.result && data.result.success) {
      return { 
        ok: true, 
        users: data.result.users 
      };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || data.result?.message || "Erreur lors de la récupération" 
      };
    }
  } catch (error) {
    console.error('Get users and trips error:', error);
    return { ok: false, message: "Erreur réseau : " + error.message };
  }
};

const generateReportPDF = async (userId = 'all') => {
  try {
    const userData = JSON.parse(localStorage.getItem('exp_user'));
    const token = localStorage.getItem('exp_token'); 
    
    if (!userData || !userData.UUID) {
      return { ok: false, message: "Utilisateur non connecté" };
    }
    
    const res = await fetch('http://localhost:8034/rest/$catalog/generateReportPDF', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify([{id: userId}])
    });
    
    if (!res.ok) {
      throw new Error('Erreur réseau: ' + res.status);
    }
    
    const blob = await res.blob();
    return { ok: true, blob };
    
  } catch (error) {
    console.error('Generate report error:', error);
    return { ok: false, message: "Erreur lors de la génération du rapport" };
  }
};

const requestAccountDeactivation = async (userId, reason = "") => {
  try {
    const token = localStorage.getItem('exp_token');
    const userData = JSON.parse(localStorage.getItem('exp_user'));

    if (!userData || !userData.UUID) {
      return { ok: false, message: "Utilisateur non connecté" };
    }

    // Utiliser la NOUVELLE fonction findAdmin au lieu de getAllUsers
    const adminResponse = await fetch('http://localhost:8034/rest/$catalog/findAdmin', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify([{ userId: userData.UUID }])
    });
    
    const adminData = await adminResponse.json();
    
    console.log('Admin response:', adminData); // Pour debug
    
    if (!adminData.success) {
      return { ok: false, message: adminData.error || "Impossible de trouver un administrateur" };
    }
    
    // Envoyer une notification à l'admin
    const notificationResponse = await fetch('http://localhost:8034/rest/$catalog/sendNotification', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([{ 
        userId: adminData.admin.id, 
        title: "Demande de désactivation de compte", 
        message: `L'utilisateur ${userData.nom} (${userData.email}) demande la désactivation de son compte. Raison: ${reason || "Non spécifiée"}`,
        type: "account_deactivation_request"
      }])
    });
    
    const notificationData = await notificationResponse.json();
    
    console.log('Notification response:', notificationData); // Pour debug
    
    if (notificationData.success) {
      return { ok: true, message: "Demande envoyée à l'administrateur" };
    } else {
      return { ok: false, message: notificationData.error || "Erreur lors de l'envoi de la demande" };
    }
  } catch (error) {
    console.error('Request deactivation error:', error);
    return { ok: false, message: "Erreur réseau : " + error.message };
  }
};

const activeCompte = async (targetUserId) => {
  try {
    const token = localStorage.getItem('exp_token');
    const userData = JSON.parse(localStorage.getItem('exp_user'));

    const response = await fetch('http://localhost:8034/rest/$catalog/activeCompte', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify([{id:userData.UUID, targetId:targetUserId}])
    });
    
    const data = await response.json();
    
    if (data.success) {
      return { ok: true, message: data.message };
    } else {
      return { 
        ok: false, 
        message: data.error || "Erreur lors de l'activation" 
      };
    }    
  } catch (error) {
    console.error('Activation error:', error);
    return { ok: false, message: "Erreur réseau : " + error.message };
  }
};

// Ajouter une note de frais
const addExpenseNote = async (expenseData) => {
  try {
    const expensePayload = {
      deplacementId: expenseData.deplacementId,
      categorie: expenseData.categorie,
      typeTransport: expenseData.typeTransport,
      typeHebergement: expenseData.typeHebergement,
      toursID: expenseData.toursID,
      commentaire: expenseData.commentaire,
      montant: expenseData.montant,
      dateCreation: expenseData.dateCreation
    };
    
    console.log('Expense payload:', expensePayload);

    const res = await fetch('http://localhost:8034/rest/$catalog/addNoteFrais', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('exp_token')}`
      },
      body: JSON.stringify([expensePayload])  // Notez les crochets autour de expensePayload
    });

    const data = await res.json();
    console.log('Add expense response:', data);

    if (data.result && data.result.success) {
      return { ok: true, message: data.result.message, noteId: data.result.noteId };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || data.result?.message || "Erreur lors de l'ajout de la note de frais" 
      };
    }
  } catch (err) {
    console.error('Add expense error:', err);
    return { ok: false, message: "Erreur réseau : " + err.message };
  }
};


// Dans votre composant admin
const fetchAdminNotifications = async () => {
  try {
    const token = localStorage.getItem('exp_token');
    const userData = JSON.parse(localStorage.getItem('exp_user'));
    
    const response = await fetch('http://localhost:8034/rest/$catalog/getAdminNotifications', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([userData.UUID])
    });
    
    const data = await response.json();
    
    if (data.success) {
      setNotifications(data.notifications || []);
    } else {
      console.error('Error fetching admin notifications:', data.error);
    }
  } catch (error) {
    console.error('Error fetching admin notifications:', error);
  }
};

const getTripsWithExpenses = async () => {
  try {
    const userData = JSON.parse(localStorage.getItem('exp_user'));
    
    if (!userData || !userData.UUID) {
      return { ok: false, message: "Utilisateur non connecté" };
    }

    const res = await fetch('http://localhost:8034/rest/$catalog/getDeplacementsAvecNotes', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('exp_token')}`
      },
      body: JSON.stringify([userData.UUID])
    });
    
    if (!res.ok) {
      throw new Error('Erreur réseau');
    }

    const data = await res.json();
    
    if (data.result && data.result.success) {
      return { 
        ok: true, 
        trips: data.result.deplacements 
      };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || data.result?.message || "Erreur lors de la récupération" 
      };
    }
  } catch (err) {
    console.error('Get trips with expenses error:', err);
    return { ok: false, message: "Erreur réseau : " + err.message };
  }
};

const getExpenseNotes = async (deplacementId) => {
  try {
    const res = await fetch('http://localhost:8034/rest/$catalog/getNotesFrais', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('exp_token')}`
      },
      body: JSON.stringify([deplacementId])
    });

    const data = await res.json();
    
    if (data.result && data.result.success) {
      return { 
        ok: true, 
        notes: data.result.notes 
      };
    } else {
      return { 
        ok: false, 
        message: data.result?.error || data.result?.message || "Erreur lors de la récupération des notes de frais" 
      };
    }
  } catch (err) {
    console.error('Get expense notes error:', err);
    return { ok: false, message: "Erreur réseau : " + err.message };
  }
};

const logout = async () => {
    try {
      // Appel au backend pour invalider le token
      await fetch('http://localhost:8034/rest/$catalog/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Nettoyage côté client
      setUser(null);
      setToken(null);
      localStorage.removeItem('exp_user');
      localStorage.removeItem('exp_token');
      router.push('/login');
    }
  };

  return (
    <AuthContext.Provider value={{ user,createTrip,editTrip,fetchAdminNotifications,getAdminStatistics,requestAccountDeactivation,getAdminNotifications,activeCompte,getUserStatistics,generateReportPDF, getTripById,deleteTrip,getUsers,getUsersAndTrips,markNotificationRead,getUserNotifications,getPendingTripsCount,sendNotification,updateTripStatus,getTripsWithExpenses,getTripsByAdmin,desactiveCompte,deleteCompte,addExpenseNote,getExpenseNotes,token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}


export function useAuth() {
  return useContext(AuthContext);
}