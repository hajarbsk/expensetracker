'use client';
import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { 
  UserIcon,
  DocumentTextIcon,
  ChartBarIcon,
  CogIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';
import { FiLogOut } from 'react-icons/fi';
import Navbar from '@/components/Navbar';
const navItems = [
  { icon: UserIcon, label: 'Dashboard', path: '/user' },
  { icon: DocumentTextIcon, label: 'Trips', path: '/user/trips' },
  { icon: ChartBarIcon, label: 'Statistics', path: '/user/stats' },
  { icon: UserCircleIcon, label: 'Profile', path: '/user/profil' },
];

export default function UserLayout({ children }: { children: ReactNode }) {
  const { logout } = useAuth();
  const router = useRouter();
   const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path;
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-icons">
          {navItems.map((item, index) => (
             <Link 
              href={item.path} 
              key={index} 
              className={`icon-container ${isActive(item.path) ? 'bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a] text-white' : ''}`}
            >
              <item.icon className="sidebar-icon" />
              <span className="tooltip">{item.label}</span>
            </Link>
          ))}
          <button 
            onClick={handleLogout}
            className="icon-container"
          >
            <FiLogOut className="sidebar-icon" />
            <span className="tooltip">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <Navbar />
        <div className="user-container">
          {children}
        </div>
      </div>
      
    </div>
  );
}