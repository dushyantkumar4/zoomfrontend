import React, { useState, useCallback } from "react";
import { useSocket } from "../contexts/SocketProvider.jsx";

const Lobby = () => {
  const [email, setEmail] = useState("");
  const [room, setRoom] = useState("");

  const { socket } = useSocket();
  

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      socket.emit("room:join", { email, room });
    },
    [email, room, socket],
  );

  return (
    <div className="">
      <h1 className="font-bold text-2xl">Lobby</h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-10 justify-center items-center"
      >
        <div className="flex flex-col">
          <label htmlFor="email">Email Id</label>
          <input
            type="text"
            id="email"
            placeholder="enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 rounded-lg"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="room">Room Number</label>
          <input
            type="text"
            id="room"
            className="border p-2 rounded-lg"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />
        </div>
        <button type="" className="border px-5 py-2 rounded-lg">
          Join
        </button>
      </form>
    </div>
  );
};

export default Lobby;
