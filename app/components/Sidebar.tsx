'use client';

import React from 'react';

import { useUIStore } from '@/app/store';
import {
  Home,
  Search,
  Heart,
  Plus,
  Menu,
  X,
  Music,
  LogOut,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export const Sidebar: React.FC = () => {
  const router = useRouter();
  const { sidebarOpen, toggleSidebar, currentView, setCurrentView } = useUIStore();

  const handleLogout = () => {
    // Clear token and redirect to login
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-40 p-2 rounded-lg bg-cerulean-accent text-cerulean-dark lg:hidden"
      >
        {sidebarOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-sidebar-width bg-sidebar backdrop-blur-xl border-r border-cerulean-accent/20 z-30 transform transition-transform duration-300 lg:translate-x-0 flex flex-col ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-cerulean-accent/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-cerulean flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cerulean-accent to-cerulean-secondary bg-clip-text text-transparent">
              Cerulean
            </h1>
          </div>
          <p className="text-xs text-white/50">Music Streaming</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
          <NavItem
            icon={<Home className="w-5 h-5" />}
            label="Home"
            active={currentView === 'home'}
            onClick={() => {
              setCurrentView('home');
              router.push('/');
            }}
          />
          <NavItem
            icon={<Search className="w-5 h-5" />}
            label="Search"
            active={currentView === 'search'}
            onClick={() => {
              setCurrentView('search');
              router.push('/search');
            }}
          />
          <NavItem
            icon={<Heart className="w-5 h-5" />}
            label="Liked Songs"
            active={currentView === 'likes'}
            onClick={() => {
              setCurrentView('likes');
              router.push('/liked');
            }}
          />

          {/* Playlists */}
          <div className="pt-4">
            <div className="flex items-center justify-between px-3 py-2 mb-3">
              <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider">
                Playlists
              </h3>
              <button className="p-1 rounded-lg hover:bg-white/10 transition-colors text-cerulean-accent hover:text-cerulean-highlight">
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1 max-h-64 overflow-y-auto">
              {/* Playlists will be loaded here */}
              <div className="px-3 py-2 text-sm text-white/40 hover:text-white/60 cursor-pointer rounded-lg hover:bg-white/5 transition-colors">
                Playlist 1
              </div>
              <div className="px-3 py-2 text-sm text-white/40 hover:text-white/60 cursor-pointer rounded-lg hover:bg-white/5 transition-colors">
                Playlist 2
              </div>
            </div>
          </div>
        </nav>

        {/* User Section */}
        <div className="border-t border-cerulean-accent/20 p-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content shift for sidebar */}
      <div
        className={`transition-all duration-300 ${
          sidebarOpen ? 'lg:ml-sidebar-width' : 'lg:ml-sidebar-collapsed'
        }`}
      />
    </>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
      active
        ? 'bg-cerulean-accent/20 text-cerulean-accent'
        : 'text-white/60 hover:text-white hover:bg-white/10'
    }`}
  >
    {icon}
    <span className="text-sm font-medium">{label}</span>
  </button>
);
