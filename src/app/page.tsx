'use client';

import React, { useState, useEffect, useRef } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar';
import styles from './page.module.css';
import FanView from '@/components/FanView/FanView';
import OrganizerView from '@/components/OrganizerView/OrganizerView';
import { useStadiumStore } from '@/store/useStadiumStore';
import { toast } from 'sonner';

export default function Home() {
  const [activeTab, setActiveTab] = useState('organizer');
  const simulateTick = useStadiumStore((state) => state.simulateTick);
  const congestion = useStadiumStore((state) => state.congestion);
  const lastAlertedGate = useRef<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      simulateTick();
    }, 3000); // Poll every 3 seconds to simulate live WebSocket data
    return () => clearInterval(interval);
  }, [simulateTick]);

  useEffect(() => {
    const criticalGate = congestion.find(c => c.percentage > 90);
    if (criticalGate && lastAlertedGate.current !== criticalGate.gate) {
      toast.error(`Critical Congestion at ${criticalGate.gate}! (${criticalGate.percentage}%)`, {
        description: 'GenAI redirecting traffic flows. Volunteers dispatched.'
      });
      lastAlertedGate.current = criticalGate.gate;
    } else if (!criticalGate) {
      lastAlertedGate.current = null; // reset if things cool down
    }
  }, [congestion]);

  return (
    <div className={styles.container}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <h1 className={styles.title}>
            {activeTab === 'organizer' && 'Stadium Operations Hub'}
            {activeTab === 'fan' && 'GenAI Fan Assistant'}
            {activeTab === 'accessibility' && 'Accessibility Routing'}
          </h1>
          <p className={styles.subtitle}>
            {activeTab === 'organizer' && 'Real-time intelligence and crowd management.'}
            {activeTab === 'fan' && 'Multilingual navigation and live event support.'}
            {activeTab === 'accessibility' && 'Inclusive pathways and accommodations.'}
          </p>
        </header>

        {activeTab === 'organizer' && <OrganizerView />}
        {(activeTab === 'fan' || activeTab === 'accessibility') && <FanView mode={activeTab} />}
      </main>
    </div>
  );
}
