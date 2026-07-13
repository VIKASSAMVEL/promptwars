import { create } from 'zustand';
import { type UIMessage } from 'ai';

interface StadiumState {
  attendance: number;
  attendanceHistory: { time: string; count: number }[];
  congestion: { gate: string; percentage: number }[];
  chatHistory: UIMessage[];
  setChatHistory: (messages: UIMessage[]) => void;
  simulateTick: () => void;
}

export const useStadiumStore = create<StadiumState>((set) => ({
  attendance: 68241,
  attendanceHistory: [
    { time: '12:00', count: 45000 },
    { time: '13:00', count: 52000 },
    { time: '14:00', count: 61000 },
    { time: '15:00', count: 68000 },
    { time: '16:00', count: 68241 },
  ],
  congestion: [
    { gate: 'Gate A', percentage: 45 },
    { gate: 'Gate B', percentage: 92 },
    { gate: 'Gate C', percentage: 30 },
    { gate: 'VIP', percentage: 15 },
  ],
  chatHistory: [
    {
      id: 'init',
      role: 'assistant',
      parts: [
        {
          type: 'text',
          text: "Welcome to VenueSync! I'm your GenAI assistant. How can I help you navigate the stadium or find services today?",
        }
      ],
    }
  ],
  setChatHistory: (messages) => set(() => ({ chatHistory: messages })),
  simulateTick: () => set((state) => {
    const diff = Math.floor(Math.random() * 50) - 20; 
    const newAttendance = state.attendance + diff;
    
    // Add to history occasionally or just update the last point to keep chart dynamic
    const newHistory = [...state.attendanceHistory];
    const lastIndex = newHistory.length - 1;
    if (lastIndex >= 0) {
      newHistory[lastIndex] = { ...newHistory[lastIndex], count: newAttendance };
    }

    const newCongestion = state.congestion.map(c => {
      const change = Math.floor(Math.random() * 10) - 4;
      const newPct = Math.max(0, Math.min(100, c.percentage + change));
      return { ...c, percentage: newPct };
    });

    return { 
      attendance: newAttendance,
      attendanceHistory: newHistory,
      congestion: newCongestion 
    };
  })
}));
