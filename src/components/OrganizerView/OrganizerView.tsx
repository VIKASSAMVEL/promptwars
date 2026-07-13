import React from 'react';
import { Users, AlertTriangle, BatteryCharging, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './OrganizerView.module.css';
import MetricCard from './MetricCard';
import AttendanceChart from './AttendanceChart';
import DensityChart from './DensityChart';
import { useStadiumStore } from '@/store/useStadiumStore';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } }
};

export default function OrganizerView() {
  const attendance = useStadiumStore((state) => state.attendance);
  const congestion = useStadiumStore((state) => state.congestion);
  
  // Find highest congestion gate
  const highestCongestion = [...congestion].sort((a, b) => b.percentage - a.percentage)[0] || { gate: 'N/A', percentage: 0 };
  const isCritical = highestCongestion.percentage > 85;

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show">
      <div className={styles.grid}>
        <MetricCard 
          title="Total Attendance" 
          value={attendance.toLocaleString()} 
          subtext="Live data stream active" 
          icon={Users} 
          itemVariants={itemVariants} 
        >
          <AttendanceChart />
        </MetricCard>
        
        <MetricCard 
          title="Congestion Alerts" 
          value={highestCongestion.gate} 
          subtext={`Capacity reached (${highestCongestion.percentage}%)`} 
          icon={AlertTriangle} 
          dangerText={isCritical}
          itemVariants={itemVariants} 
        />

        <MetricCard 
          title="Energy Efficiency" 
          value="A+" 
          subtext="AI optimized cooling active" 
          icon={BatteryCharging} 
          itemVariants={itemVariants} 
        />
      </div>

      <motion.div variants={itemVariants}>
        <DensityChart />
      </motion.div>

      <motion.div variants={itemVariants} className={styles.aiSuggestion}>
        <div className={styles.aiTitle}>
          <Zap size={20} /> GenAI Operational Insight
        </div>
        <p className={styles.aiBody}>
          <strong>Analysis:</strong> Heatmap indicates a severe bottleneck at {highestCongestion.gate} due to arriving transit lines. Wait times exceed 15 minutes.
          <br /><br />
          <strong>AI Recommendation:</strong> Divert incoming flow to alternative gates. Dispatch volunteers to assist with wayfinding. Activate digital signage updates immediately.
        </p>
        <motion.button 
          whileHover={{ y: -2 }}
          whileTap={{ y: 0 }}
          className={styles.actionButton}
        >
          Execute AI Recommendation
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
