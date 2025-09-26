'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';

// roleAllowed: array of roles, e.g. ['admin'] or ['user','admin']
export default function RequireAuth({ children, roleAllowed = [] }){
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if(user === null){
      // not logged in -> redirect to login
      router.replace('/login');
    } else if(roleAllowed.length > 0 && !roleAllowed.includes(user.role)){
      // logged in but wrong role -> redirect to success or login
      router.replace('/success?email=' + encodeURIComponent(user.email) + '&role=' + encodeURIComponent(user.role));
    }
  }, [user, router, roleAllowed]);

  // while checking, render nothing to avoid flash
  if(!user) return null;
  if(roleAllowed.length > 0 && !roleAllowed.includes(user.role)) return null;

  return children;
}