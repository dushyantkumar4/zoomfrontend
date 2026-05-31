import React, { useEffect, useCallback, useState } from "react";
import { useSocket } from "../contexts/SocketProvider";
import ReactPlayer from "react-player";
import Video from "./Video.jsx";

const Room = () => {
  const [remoteSocketId, setRemoteSocketId] = useState(null);
  const [myStream, setMyStream] = useState();

  const { socket } = useSocket();

  const handleUserJoined = useCallback(({ email, id }) => {
    console.log(`Email ${email} joined room`);
    setRemoteSocketId(id);
  }, []);

  const handleCallUser = useCallback(async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    setMyStream(stream);
  }, []);

  useEffect(() => {
    socket.on("user:joined", handleUserJoined);
    return () => {
      socket.off("user:joined", handleUserJoined);
    };
  }, [socket, handleUserJoined]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-5 justify-center items-center">
        <h1 className="text-4xl font-bold">Room</h1>
        <h4 className="text-xl font-semibold">
          {remoteSocketId ? "Connected" : "No one in the room"}
        </h4>
        {remoteSocketId && (
          <button
            onClick={handleCallUser}
            className="border px-5 py-2 bg-gray-200 rounded-lg"
          >
            Call
          </button>
        )}
      </div>
      <div>
        <h1 className="text-4xl font-bold text-center">My Stream</h1>
        <Video stream={myStream} />
      </div>
    </div>
  );
};

export default Room;
