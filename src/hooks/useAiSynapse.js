import { useState, useEffect } from 'react';

export const useAiSynapse = (customerId, messageStream = []) => {
  const [sentiment, setSentiment] = useState(72);
  const [suggestions, setSuggestions] = useState([
    { text: "Analyze Order History", type: 'info' },
    { text: "Confirm Drone Telemetry", type: 'info' }
  ]);

  // Process the message stream to update sentiment and suggestions in real-time
  useEffect(() => {
    if (messageStream.length === 0) return;

    const lastMessage = messageStream[messageStream.length - 1];
    if (!lastMessage || lastMessage.sender !== 'CUST') return;

    const text = lastMessage.text.toLowerCase();

    // 1. Sentiment Logic
    if (text.includes("broken") || text.includes("damaged")) {
      setSentiment(prev => Math.max(20, prev - 15));
      setSuggestions(prev => [
        { text: "Issue Full Refund", type: 'action', actionId: 'REFUND' },
        { text: "Replace Package", type: 'action', actionId: 'REPLACE' },
        ...prev.filter(s => s.actionId !== 'REFUND')
      ]);
    }

    if (text.includes("frustrated") || text.includes("unacceptable") || text.includes("hello")) {
      if (text.includes("hello")) {
         setSuggestions(prev => [
           { text: "Greeting Detection: Standard Response", type: 'info' },
           ...prev
         ]);
      } else {
        setSentiment(prev => Math.max(10, prev - 20));
        setSuggestions(prev => [
          { text: "Escalate to Supervisor", type: 'action', actionId: 'ESCALATE' },
          ...prev.filter(s => s.actionId !== 'ESCALATE')
        ]);
      }
    }
  }, [messageStream]);

  return { sentiment, suggestions };
};
