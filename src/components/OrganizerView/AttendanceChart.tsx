import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useStadiumStore } from '@/store/useStadiumStore';

export default function AttendanceChart() {
  const data = useStadiumStore((state) => state.attendanceHistory);

  return (
    <div style={{ width: '100%', height: 100, marginTop: '1rem' }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="time" hide />
          <YAxis domain={['dataMin - 1000', 'dataMax + 1000']} hide />
          <Tooltip 
            contentStyle={{ backgroundColor: '#111', border: '1px solid #FF4500', borderRadius: '0' }}
            itemStyle={{ color: '#FF4500' }}
          />
          <Line 
            type="monotone" 
            dataKey="count" 
            stroke="#FF4500" 
            strokeWidth={3} 
            dot={false}
            animationDuration={300}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
