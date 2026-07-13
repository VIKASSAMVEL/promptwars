import React from 'react';
import { motion, Variants } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import styles from './OrganizerView.module.css';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtext: string;
  icon: LucideIcon;
  dangerText?: boolean;
  itemVariants: Variants;
  children?: React.ReactNode;
}

export default function MetricCard({ title, value, subtext, icon: Icon, dangerText, itemVariants, children }: MetricCardProps) {
  return (
    <motion.div variants={itemVariants} className={styles.card}>
      <h3 className={styles.cardTitle}>
        <Icon size={18} /> {title}
      </h3>
      <div className={styles.cardValue}>{value}</div>
      <div className={`${styles.cardSubtext} ${dangerText ? styles.dangerText : ''}`}>
        {subtext}
      </div>
      {children}
    </motion.div>
  );
}
