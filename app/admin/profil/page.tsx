'use client';
import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  UserCircleIcon,
  CameraIcon,
  ExclamationTriangleIcon,
  TrashIcon,
  EyeSlashIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowLeftIcon,
  EnvelopeIcon,
  PhoneIcon,
  CalendarDaysIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  created_at: string;
  expires_at?: string;
  role: string;
  isActive: boolean;
  avatar?: string;
}

export default function UserProfilePage() {
  const { user } = useAuth();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [avatarPreview, setAvatarPreview] = useState('');

  useEffect(() => {
    if (user) {
      setUserProfile({
        id: user.UUID || '',
        name: user.nom || '',
        email: user.email || '',
        created_at: user.date_creation || new Date().toISOString(),
        role: user.role || 'user',
        isActive: user.isActive !== false
      });
    }
  }, [user]);

  const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Check file type and size
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file');
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) { // 5MB max
        setError('Image must not exceed 5MB');
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatarPreview(e.target?.result as string);
        // Here you would normally send the image to the server
        setSuccess('Image uploaded successfully!');
        setTimeout(() => setSuccess(''), 3000);
      };
      reader.readAsDataURL(file);
    }
  };


  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!userProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-gray-600">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-6">
            <button
              onClick={() => router.back()}
              className="mr-4 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeftIcon className="w-6 h-6" />
            </button>
            <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg flex items-center">
            <XCircleIcon className="w-5 h-5 mr-2" />
            {error}
          </div>
        )}
        
        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg flex items-center">
            <CheckCircleIcon className="w-5 h-5 mr-2" />
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Photo & Basic Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="text-center">
                <div className="relative inline-block mb-4">
                  {avatarPreview ? (
                    <Image
                      src={avatarPreview}
                      alt="Profile"
                      className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-white shadow-lg"
                    />
                  ) : userProfile.avatar ? (
                    <Image
                      src={userProfile.avatar}
                      alt="Profile"
                      className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-white shadow-lg"
                    />
                  ) : (
                    <UserCircleIcon className="w-32 h-32 text-gray-400 mx-auto" />
                  )}
                  
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-2 right-2 bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors shadow-md"
                  >
                    <CameraIcon className="w-4 h-4" />
                  </button>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </div>
                
                <h2 className="text-xl font-semibold text-gray-900 mb-1">
                  {userProfile.name}
                </h2>
                
                <p className="text-gray-600 mb-3">{userProfile.email}</p>
                
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  userProfile.isActive 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {userProfile.isActive ? 'Active Account' : 'Account Deactivated'}
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <ShieldCheckIcon className="w-5 h-5 mr-2 text-blue-500" />
                Account Security
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Last login</span>
                  <span className="text-sm font-medium">Today</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Account status</span>
                  <span className={`text-sm font-medium ${
                    userProfile.isActive ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {userProfile.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Member since</span>
                  <span className="text-sm font-medium">{formatDate(userProfile.created_at)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Account Information & Actions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Account Information */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Account Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                    <UserCircleIcon className="w-4 h-4 mr-2 text-gray-400" />
                    Full Name
                  </label>
                  <p className="text-gray-900 font-medium">{userProfile.name}</p>
                </div>
                
                <div className="space-y-1">
                  <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                    <EnvelopeIcon className="w-4 h-4 mr-2 text-gray-400" />
                    Email Address
                  </label>
                  <p className="text-gray-900 font-medium">{userProfile.email}</p>
                </div>
                
                <div className="space-y-1">
                  <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                    <ShieldCheckIcon className="w-4 h-4 mr-2 text-gray-400" />
                    Account Role
                  </label>
                  <p className="text-gray-900 font-medium capitalize">{userProfile.role}</p>
                </div>
                
                <div className="space-y-1">
                  <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                    <CalendarDaysIcon className="w-4 h-4 mr-2 text-gray-400" />
                    Member Since
                  </label>
                  <p className="text-gray-900 font-medium">{formatDate(userProfile.created_at)}</p>
                </div>
                
                {userProfile.phone && (
                  <div className="space-y-1">
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <PhoneIcon className="w-4 h-4 mr-2 text-gray-400" />
                      Phone Number
                    </label>
                    <p className="text-gray-900 font-medium">{userProfile.phone}</p>
                  </div>
                )}
                
                {userProfile.expires_at && (
                  <div className="space-y-1">
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <CalendarDaysIcon className="w-4 h-4 mr-2 text-gray-400" />
                      Subscription Ends
                    </label>
                    <p className="text-gray-900 font-medium">{formatDate(userProfile.expires_at)}</p>
                  </div>
                )}
              </div>
            </div>

           
          </div>
        </div>
      </div>

     
    </div>
  );
}