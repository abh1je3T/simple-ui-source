import React, { useEffect, useMemo, useState } from "react";
import { VideoPlayerTimeContext } from "./VideoPlayerContext";

interface VideoPlayerTimeProviderProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  isPlaying: boolean;
  children: React.ReactNode;
}

export const VideoPlayerTimeProvider: React.FC<VideoPlayerTimeProviderProps> = ({
  videoRef,
  isPlaying,
  children,
}) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const timeValue = useMemo(
    () => ({ currentTime, duration }),
    [currentTime, duration],
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const syncTime = () => {
      const nextTime = video.currentTime;
      const nextDuration = Number.isFinite(video.duration) ? video.duration : 0;
      setCurrentTime((current) => (current === nextTime ? current : nextTime));
      setDuration((current) =>
        current === nextDuration ? current : nextDuration,
      );
    };

    video.addEventListener("timeupdate", syncTime);
    video.addEventListener("durationchange", syncTime);
    video.addEventListener("loadedmetadata", syncTime);
    video.addEventListener("seeking", syncTime);
    video.addEventListener("seeked", syncTime);
    syncTime();

    return () => {
      video.removeEventListener("timeupdate", syncTime);
      video.removeEventListener("durationchange", syncTime);
      video.removeEventListener("loadedmetadata", syncTime);
      video.removeEventListener("seeking", syncTime);
      video.removeEventListener("seeked", syncTime);
    };
  }, [videoRef]);

  useEffect(() => {
    const video = videoRef.current;
    if (!isPlaying || !video) return;

    let frameId = 0;
    const updateProgress = () => {
      const nextTime = video.currentTime;
      setCurrentTime((current) => (current === nextTime ? current : nextTime));
      frameId = requestAnimationFrame(updateProgress);
    };

    frameId = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, videoRef]);

  return (
    <VideoPlayerTimeContext.Provider value={timeValue}>
      {children}
    </VideoPlayerTimeContext.Provider>
  );
};
