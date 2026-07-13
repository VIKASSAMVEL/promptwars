import { useStadiumStore } from '@/store/useStadiumStore';
import { act } from '@testing-library/react';

describe('useStadiumStore', () => {
  beforeEach(() => {
    // Reset state values manually before each test if needed
    // or rely on store initialization
  });

  it('has correct initial state', () => {
    const state = useStadiumStore.getState();
    expect(state.attendance).toBeGreaterThan(0);
    expect(state.attendanceHistory).toHaveLength(5);
    expect(state.congestion).toHaveLength(4);
    expect(state.chatHistory).toHaveLength(1);
    expect(state.chatHistory[0].id).toBe('init');
  });

  it('updates chat history correctly', () => {
    act(() => {
      useStadiumStore.getState().setChatHistory([
        {
          id: 'test',
          role: 'user',
          parts: [{ type: 'text', text: 'Hello World' }],
        },
      ]);
    });

    const state = useStadiumStore.getState();
    expect(state.chatHistory).toHaveLength(1);
    expect(state.chatHistory[0].id).toBe('test');
    expect(state.chatHistory[0].parts[0].text).toBe('Hello World');
  });

  it('simulates operational tick updates', () => {
    const initialState = { ...useStadiumStore.getState() };

    act(() => {
      useStadiumStore.getState().simulateTick();
    });

    const state = useStadiumStore.getState();
    
    // Attendance should change
    expect(state.attendance).not.toBe(initialState.attendance);
    
    // Attendance history last point should match current attendance
    expect(state.attendanceHistory[state.attendanceHistory.length - 1].count).toBe(state.attendance);

    // Congestion values should fluctuate between 0 and 100
    state.congestion.forEach((c) => {
      expect(c.percentage).toBeGreaterThanOrEqual(0);
      expect(c.percentage).toBeLessThanOrEqual(100);
    });
  });
});
