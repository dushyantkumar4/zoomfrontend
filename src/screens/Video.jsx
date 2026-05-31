import { useEffect, useRef } from "react";

const Video = ({ stream }) => {
  const videoRef = useRef();

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <video ref={videoRef} autoPlay muted playsInline width={200} height={100}/>
  );
};

export default Video;
