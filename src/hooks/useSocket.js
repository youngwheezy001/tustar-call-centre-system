import { useState, useEffect } from 'react';

export const useSocketSimulator = () => {
  const [data, setData] = useState({
    calls: 12,
    queue: 4,
    aht: '4m 12s',
    sentiment: 72
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        ...prev,
        queue: Math.max(0, prev.queue + (Math.random() > 0.7 ? 1 : -1)),
        sentiment: Math.min(100, Math.max(0, prev.sentiment + (Math.random() > 0.5 ? 2 : -2)))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return data;
};
