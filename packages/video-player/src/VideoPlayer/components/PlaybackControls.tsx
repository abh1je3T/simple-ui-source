import React from "react";
import {
  IconBackward,
  IconForward,
  IconPause,
  IconPlay,
} from "../icons/ControlIcons";
import {
  useVideoPlayerContext,
  useVideoPlayerTime,
} from "../context/VideoPlayerContext";
import type { VideoControlProps } from "../types/controls";

const formatTime = (time: number): string => {
  if (!Number.isFinite(time) || time < 0) return "00:00";

  const totalSeconds = Math.floor(time);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (value: number) => value.toString().padStart(2, "0");

  return hours > 0
    ? `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
    : `${pad(minutes)}:${pad(seconds)}`;
};

export const PlayPause: React.FC<VideoControlProps> = ({ className }) => {
  const { isPlaying, togglePlayPause } = useVideoPlayerContext();

  return (
    <button
      type="button"
      className={["sui-videocontrols__button", className]
        .filter(Boolean)
        .join(" ")}
      onClick={() => void togglePlayPause()}
      aria-label={isPlaying ? "Pause video" : "Play video"}
    >
      {isPlaying ? (
        <IconPause />
      ) : (
        <IconPlay />
      )}
    </button>
  );
};

export const Seek: React.FC<VideoControlProps> = ({ className }) => {
  const { currentTime, duration } = useVideoPlayerTime();
  const { seek } = useVideoPlayerContext();
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className={["sui-videocontrols__seek-control", className]
        .filter(Boolean)
        .join(" ")}
      style={{ "--sui-video-progress": `${progress}%` } as React.CSSProperties}
    >
      <input
        type="range"
        className="sui-videocontrols__seek"
        min={0}
        max={duration || 0}
        step={0.1}
        value={Math.min(currentTime, duration || 0)}
        onChange={(event) => seek(Number(event.target.value))}
        aria-label="Seek video"
        aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
        disabled={duration <= 0}
      />
      <span className="sui-videocontrols__seek-track" aria-hidden="true" />
    </div>
  );
};

const Skip: React.FC<
  VideoControlProps & { direction: "backward" | "forward" }
> = ({ className, direction }) => {
  const { currentTime, duration } = useVideoPlayerTime();
  const { seek } = useVideoPlayerContext();
  const isBackward = direction === "backward";

  return (
    <button
      type="button"
      className={[
        "sui-videocontrols__button",
        "sui-videocontrols__skip",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={() => seek(currentTime + (isBackward ? -10 : 10))}
      aria-label={isBackward ? "Back 10 seconds" : "Forward 10 seconds"}
      disabled={duration <= 0}
    >
      {isBackward ? (
        <IconBackward />
      ) : (
        <IconForward />
      )}
      <span aria-hidden="true">10</span>
    </button>
  );
};

export const Previous: React.FC<VideoControlProps> = (props) => (
  <Skip {...props} direction="backward" />
);

export const Next: React.FC<VideoControlProps> = (props) => (
  <Skip {...props} direction="forward" />
);

export const Time: React.FC<VideoControlProps> = ({ className }) => {
  const { currentTime, duration } = useVideoPlayerTime();

  return (
    <span
      className={["sui-videocontrols__time", className]
        .filter(Boolean)
        .join(" ")}
      aria-label={`${formatTime(currentTime)} of ${formatTime(duration)}`}
    >
      <span>{formatTime(currentTime)}</span>
      <span aria-hidden="true"> / </span>
      <span>{formatTime(duration)}</span>
    </span>
  );
};
