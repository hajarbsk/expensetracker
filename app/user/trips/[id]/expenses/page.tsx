'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import RequireAuth from '@/components/RequireAuth';
import Image from 'next/image';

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

export default function ExpensesPage() {
  const params = useParams();
  const router = useRouter();
  const { addExpenseNote, getExpenseNotes } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [categorie, setCategorie] = useState('');
  const [typeTransport, setTypeTransport] = useState('');
  const [typeHebergement, setTypeHebergement] = useState('');
  const [typeSejour, setTypeSejour] = useState('');
  const [nombrePersonnes, setNombrePersonnes] = useState('');
  const [toursID, setToursID] = useState('');
  const [amount, setAmount] = useState('');
  const [comment, setComment] = useState('');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [showAddMore, setShowAddMore] = useState(false);

  const tripId = params.id as string;

  useEffect(() => {
    if (tripId) {
      loadExpenses();
    }
  }, [tripId]);

  const loadExpenses = async () => {
    const result = await getExpenseNotes(tripId);
    if (result.ok) {
      setExpenses(result.notes || []);
    } else {
      setError(result.message || "Error loading expense notes");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Prepare comment with additional details
    let commentaireComplet = comment;
    if (categorie === 'hebergement') {
      if (typeSejour) {
        commentaireComplet += ` | Stay type: ${typeSejour}`;
      }
      if (nombrePersonnes) {
        commentaireComplet += ` | Number of people: ${nombrePersonnes}`;
      }
    }

    try {
      const result = await addExpenseNote({
        deplacementId: tripId,
        categorie: categorie,
        typeTransport: typeTransport,
        typeHebergement: typeHebergement,
        toursID: toursID,
        commentaire: commentaireComplet,
        montant: parseFloat(amount) || 0,
        dateCreation: new Date().toISOString()
      });

      if (result.ok) {
        setSuccess('Expense note added successfully!');
        setAmount('');
        setComment('');
        setTypeTransport('');
        setTypeHebergement('');
        setTypeSejour('');
        setNombrePersonnes('');
        setToursID('');
        setShowAddMore(true);
        loadExpenses();
      } else {
        setError(result.message || "Error adding expense note");
      }
    } catch (error) {
      setError("Error adding expense note: " + error);
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = () => {
    router.push('/user/trips');
  };

  // Function to format amount
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-MA', {
      style: 'currency',
      currency: 'MAD'
    }).format(amount);
  };

  // Function to get category label
  const getCategoryLabel = (category: string) => {
    const categories: { [key: string]: string } = {
      'transport': 'Transport',
      'hebergement': 'Accommodation',
      'tours': 'Tours & Activities',
      'autre': 'Other'
    };
    return categories[category] || category;
  };

  return (
    <RequireAuth>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Expense Notes Management</h1>
            <Link 
              href="/user/trips" 
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              ← Back to trips
            </Link>
          </div>

         
          {success && (
            <div className="mb-6 bg-green-50 border-l-4 border-green-400 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 极 8a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-green-700">{success}</p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-6 pb-2 border-b border-gray-200">Add an expense note</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Expense category</label>
                <select 
                  value={categorie} 
                  onChange={(e) => {
                    setCategorie(e.target.value);
                    setTypeTransport('');
                    setTypeHebergement('');
                    setTypeSejour('');
                    setNombrePersonnes('');
                    setToursID('');
                  }}
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                  required
                >
                  <option value="">Select a category</option>
                  <option value="transport">Transport</option>
                  <option value="hebergement">Accommodation</option>
                </select>
              </div>

              {categorie === 'transport' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Transport type</label>
                  <select 
                    value={typeTransport} 
                    onChange={(e) => setTypeTransport(e.target.value)}
                    className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                    required
                  >
                    <option value="">Select</option>
                    <option value="avion">Plane</option>
                    <option value="train">Train</option>
                    <option value="bus">Bus</option>
                    <option value="taxi">Taxi</option>
                  </select>
                  
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div 
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${typeTransport === 'avion' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
                      onClick={() => setTypeTransport('avion')}
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 mb-2 relative">
                          <Image 
                            src="/avion.png" 
                            alt="plane" 
                            fill
                            className="object-contain"
                          />
                        </div>
                        <span className="text-sm font-medium">Plane</span>
                      </div>
                    </div>
                    
                    <div 
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${typeTransport === 'train' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
                      onClick={() => setTypeTransport('train')}
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 mb-2 relative">
                          <Image 
                            src="/train.png" 
                            alt="Train" 
                            fill
                            className="object-contain"
                          />
                        </div>
                        <span className="text-sm font-medium">Train</span>
                      </div>
                    </div>

                    <div 
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${typeTransport === 'bus' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
                      onClick={() => setTypeTransport('bus')}
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 mb-2 relative">
                          <Image 
                            src="/bus.png" 
                            alt="Bus" 
                            fill
                            className="object-contain"
                          />
                        </div>
                        <span className="text-sm font-medium">Bus</span>
                      </div>
                    </div>

                    <div 
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${typeTransport === 'taxi' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
                      onClick={() => setTypeTransport('taxi')}
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 mb-2 relative">
                          <Image 
                            src="/taxi.png" 
                            alt="Taxi" 
                            fill
                            className="object-contain"
                          />
                        </div>
                        <span className="text-sm font-medium">Taxi</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {categorie === 'hebergement' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">Accommodation type</label>
                    <div className="grid grid-cols-2 gap-4">
                      <div 
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${typeHebergement === 'hotel' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
                        onClick={() => setTypeHebergement('hotel')}
                      >
                        <div className="flex flex-col items-center">
                          <div className="w-12 h-12 mb-2 relative">
                            <Image 
                              src="/hotel.png" 
                              alt="Hotel" 
                              fill
                              className="object-contain"
                            />
                          </div>
                          <span className="text-sm font-medium">Hotel</span>
                        </div>
                      </div>
                      
                      <div 
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${typeHebergement === 'maison' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
                        onClick={() => setTypeHebergement('maison')}
                      >
                        <div className="flex flex-col items-center">
                          <div className="w-12 h-12 mb-2 relative">
                            <Image 
                              src="/dar.png" 
                              alt="Guest house" 
                              fill
                              className="object-contain"
                            />
                          </div>
                          <span className="text-sm font-medium">Guest house</span>
                        </div>
                      </div>
                    </div>
                    <input type="hidden" value={typeHebergement} required />
                  </div>

                  {/* New fields for accommodation */}
                  {typeHebergement && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-4">Stay type</label>
                        <div className="grid grid-cols-2 gap-4">
                          <div 
                            className={`border rounded-lg p-4 cursor-pointer transition-all ${typeSejour === 'seul' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
                            onClick={() => {
                              setTypeSejour('seul');
                              setNombrePersonnes('1'); // Set automatically to 1 for "alone"
                            }}
                          >
                            <div className="flex flex-col items-center">
                              <div className="w-12 h-12 mb-2 relative flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7极 14a7 7 0 00-7-7z" />
                                </svg>
                              </div>
                              <span className="text-sm font-medium">Alone</span>
                            </div>
                          </div>
                          
                          <div 
                            className={`border rounded-lg p-4 cursor-pointer transition-all ${typeSejour === 'couple' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
                            onClick={() => {setTypeSejour('couple');setNombrePersonnes('2');}}
                          >
                            <div className="flex flex-col items-center">
                              <div className="w-12 h-12 mb-2 relative flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-600" fill="none" viewBox="极 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.极 1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                              </div>
                              <span className="text-sm font-medium">Couple</span>
                            </div>
                          </div>
                          
                          <div 
                            className={`border rounded-lg p-4 cursor-pointer transition-all ${typeSejour === 'famille' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
                            onClick={() => setTypeSejour('famille')}
                          >
                            <div className="flex flex-col items-center">
                              <div className="w-12 h-12 mb-2 relative flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/s极" className="h-10 w-10 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 极 z" />
                                </svg>
                              </div>
                              <span className="text-sm font-medium">Family</span>
                            </div>
                          </div>
                          
                          <div 
                            className={`border rounded-lg p-4 cursor-pointer transition-all ${typeSejour === 'groupe' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}
                            onClick={() => setTypeSejour('groupe')}
                          >
                            <div className="flex flex-col items-center">
                              <div className="w-12 h-12 mb-2 relative flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                              </div>
                              <span className="text-sm font-medium">Group</span>
                            </div>
                          </div>
                        </div>
                        <input type="hidden" value={typeSejour} required />
                      </div>

                      {/* Show number of people field only if stay type is not "alone" */}
                      {typeSejour && typeSejour !== 'seul' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Number of people</label>
                          <input
                            type="number"
                            min={typeSejour === 'couple' ? '2' : '1'}
                            value={nombrePersonnes}
                            onChange={(e) => setNombrePersonnes(e.target.value)}
                            placeholder={typeSejour === 'couple' ? 'Ex: 2' : 'Ex: 4'}
                            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                            required={typeSejour !== 'seul'}
                          />
                        </div>
                      )}
                      {typeSejour && typeSejour !== 'couple' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Number of people</label>
                          <input
                            type="number"
                            min={typeSejour === 'couple' ? '2' : '1'}
                            value={nombrePersonnes}
                            onChange={(e) => setNombrePersonnes(e.target.value)}
                            placeholder={typeSejour === 'couple' ? 'Ex: 2' : 'Ex: 4'}
                            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                            required={typeSejour !== 'couple'}
                          />
                        </div>
                      )}
                    </>
                  )}
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount (MAD)</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <input
                    type="number"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm极 sm rounded-md"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="text-gray-500 sm:text-sm">MAD</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Expense details..."
                  rows={3}
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors"
              >
                {loading ? (
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 8a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : null}
                {loading ? 'Adding...' : 'Add expense'}
              </button>
            </form>
          </div>

          {showAddMore && (
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => {
                  setCategorie('');
                  setTypeTransport('');
                  setTypeHebergement('');
                  setTypeSejour('');
                  setNombrePersonnes('');
                  setToursID('');
                  setAmount('');
                  setComment('');
                  setShowAddMore(false);
                  setSuccess('');
                }}
                className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                + Add another expense
              </button>
              <button 
                onClick={handleFinish} 
                className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
              >
                Finish and return to trips
              </button>
            </div>
          )}
        </div>
      </div>
    </RequireAuth>
  );
}