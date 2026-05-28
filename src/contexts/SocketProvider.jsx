import { createContext, useMemo, useContext } from "react";
import { io } from "socket.io-client";

const SocketContxt = createContext(null);

export const useSocket = () => {
  const socket = useContext(SocketContxt);
  return socket;
};

const SocketProvider = ({ children }) => {
  const socket = useMemo(() => io("localhost:8080"), []);

  const data = { socket };
  return <SocketContxt.Provider value={data}>{children}</SocketContxt.Provider>;
};

export default SocketProvider;
