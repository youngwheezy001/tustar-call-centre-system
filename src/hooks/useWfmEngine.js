import { useState, useEffect } from 'react';

export const useWfmEngine = () => {
  const [data, setData] = useState({
    forecast: Array.from({ length: 24 }, (_, i) => ({ time: `${i}:00`, expected: 20 + Math.random() * 80, actual: null })),
    aiContainment: 64,
    humanSla: 98.2,
    nudges: []
  });

  useEffect(() => {
    const tick = setInterval(() => {
      setData(prev => {
        const newActual = 20 + Math.random() * 80;
        const lastMinute = new Date().getHours();
        
        let newNudges = [...prev.nudges];
        if (newActual > 85 && prev.humanSla < 95) {
          newNudges.push({
            id: Date.now(),
            type: 'WARNING',
            message: 'SLA BREACH RISK: Drone Support queue capacity at 94%.',
            action: 'REDEPLOY_AGENTS_FROM_CHAT',
            priority: 'HIGH'
          });
        }

        return {
          ...prev,
          forecast: prev.forecast.map((f, i) => i === lastMinute ? { ...f, actual: newActual } : f),
          humanSla: Math.max(90, prev.humanSla + (Math.random() > 0.6 ? 0.1 : -0.2)),
          nudges: newNudges.slice(-3) // Keep only latest 3 nudges
        };
      });
    }, 5000);

    return () => clearInterval(tick);
  }, []);

  const dismissNudge = (id) => {
    setData(prev => ({ ...prev, nudges: prev.nudges.filter(n => n.id !== id) }));
  };

  return { ...data, dismissNudge };
};
