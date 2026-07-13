import React from 'react';
import { LayoutDashboard, Users, Accessibility } from 'lucide-react';
import styles from './Sidebar.module.css';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems = [
    { id: 'organizer', label: 'Operations Hub', icon: LayoutDashboard },
    { id: 'fan', label: 'Fan Assistant', icon: Users },
    { id: 'accessibility', label: 'Accessibility Route', icon: Accessibility },
  ];

  return (
    <aside className={`${styles.sidebar} glass`}>
      <div className={styles.logo}>
        <span>VenueSync AI</span>
      </div>

      <nav className={styles.nav}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`${styles.navItem} ${activeTab === item.id ? styles.navItemActive : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className={styles.bottomInfo}>
        <p>FIFA World Cup 2026</p>
        <p>Stadium Intelligence</p>
      </div>
    </aside>
  );
}
