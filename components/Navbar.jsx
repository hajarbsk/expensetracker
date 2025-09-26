'use client';
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import Image from "next/image";
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout(); // Appel de la fonction de déconnexion
    router.push('/login'); // Redirection vers la page de login
  };

  return (
    <div className="navbar">
      <Image 
        src="/4d-logo.png" 
        alt="4D Logo" 
        width={32} 
        height={32}
        className="h-8 w-auto"
      />
      <div>
        <strong className=" font-bold bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a] bg-clip-text text-transparent drop-shadow-md">ExpenseTracker</strong>
      </div>
      
      
    </div>
  );
}