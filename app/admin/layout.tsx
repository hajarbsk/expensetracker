'use client';
import { ReactNode } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { 
  HomeIcon,
  UsersIcon,
  DocumentCheckIcon,
  ChartBarIcon,
  CogIcon,DocumentTextIcon,
  ChartPieIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';
import { FiBarChart, FiLogOut } from 'react-icons/fi';
import { usePathname, useRouter } from 'next/navigation';

const navItems = [
  { icon: HomeIcon, label: 'Dashboard', path: '/admin' },
  { icon: DocumentCheckIcon, label: 'Trips', path: '/admin/trips' },
  { icon: UsersIcon, label: 'Users', path: '/admin/users' },
  { icon: ChartBarIcon, label: 'Reports', path: '/admin/reports' },
  { icon: ChartPieIcon, label: 'Statistics', path: '/admin/stats' },
  { icon: UserCircleIcon, label: 'Profile', path: '/admin/profil' },
  { icon: ArrowRightOnRectangleIcon, label: 'Logout', path: '/login' }
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path;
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
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <Navbar />
        <div className="admin-container">
          {children}
        </div>
      </div>
    </div>
  );
}