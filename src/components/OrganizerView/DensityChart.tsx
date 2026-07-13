import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useStadiumStore } from '@/store/useStadiumStore';
import styles from './OrganizerView.module.css';

export default function DensityChart() {
  const data = useStadiumStore((state) => state.congestion);

  return (
    <div className={styles.mapContainer} style={{ padding: '2rem' }}>
      <h3 style={{ alignSelf: 'flex-start', marginBottom: '1rem', color: '#FF4500' }}>Live Zone Density</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis type="category" dataKey="gate" stroke="#f5f5f5" tick={{ fill: '#f5f5f5' }} />
          <Tooltip 
            cursor={{ fill: 'rgba(255, 69, 0, 0.1)' }}
            contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '0' }}
          />
          <Bar dataKey="percentage" animationDuration={300}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.percentage > 85 ? '#ef4444' : '#FF4500'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
