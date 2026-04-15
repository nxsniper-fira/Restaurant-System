import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

export default function useSocket(event, handler) {
  const socketRef = useRef(null);

  useEffect(() => {
    if (!socketRef.current) socketRef.current = io(SOCKET_URL);
    if (event && handler) socketRef.current.on(event, handler);
    // Cleanup
    return () => {
      if (event && handler) socketRef.current.off(event, handler);
    };
  }, [event, handler]);

  return socketRef.current;
}