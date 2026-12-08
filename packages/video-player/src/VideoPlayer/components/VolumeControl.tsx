import React from "react";
import { IconVolume } from "../icons/icons";
import { useVideoPlayerContext } from "../context/VideoPlayerContext";
import type { VideoControlProps } from "../types/controls";

const VolumeGlyph: React.FC<{ volume: number; muted: boolean }> = ({
  volume,
  muted,
}) => {
  const strands: 1 | 2 | 3 = volume <= 0.33 ? 1 : volume <= 0.66 ? 2 : 3;

  return (
    <span className="sui-videocontrols__volume-icon">
      <IconVolume
        strands={strands}
        muted={muted || volume === 0}
        aria-hidden="true"
      />
    </span>
  );
};

export const Volume: React.FC<VideoControlProps> = ({ className }) => {
  const { isMuted, volume, toggleMute, setVolume } = useVideoPlayerContext();
  const currentVolume = isMuted ? 0 : volume;

  return (
    <div
      className={["sui-videocontrols__volume", className]
        .filter(Boolean)
        .join(" ")}
    >
      <button
        type="button"
        className="sui-videocontrols__button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        aria-pressed={isMuted}
      >
        <VolumeGlyph volume={volume} muted={isMuted} />
      </button>
      <input
        type="range"
        className="sui-videocontrols__volume-slider"
        min={0}
        max={1}
        step={0.01}
        value={currentVolume}
        style={
          {
            "--sui-volume-progress": `${currentVolume * 100}%`,
          } as React.CSSProperties
        }
        onChange={(event) => setVolume(Number(event.target.value))}
        aria-label="Volume"
      />
    </div>
  );
};
