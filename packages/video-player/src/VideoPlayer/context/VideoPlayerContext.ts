import { createContext, useContext } from "react";
import type { VideoCaptionTrack } from "../types";

export type { VideoCaptionTrack } from "../types";

export interface VideoPlayerTimeValue {
  currentTime: number;
  duration: number;
}

export interface VideoPlayerContextValue {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  isPlaying: boolean;
  isMuted: boolean;
  isFullscreen: boolean;
  isPictureInPicture: boolean;
  canPictureInPicture: boolean;
  volume: number;
  captionTracks: VideoCaptionTrack[];
  activeCaptionTrack: string | null;
  togglePlayPause: () => Promise<void>;
  seek: (time: number) => void;
  toggleMute: () => void;
  setVolume: (volume: number) => void;
  toggleFullscreen: () => Promise<void>;
  togglePictureInPicture: () => Promise<void>;
  setCaptionTrack: (src: string | null) => void;
}

export const VideoPlayerTimeContext =
  createContext<VideoPlayerTimeValue | null>(null);

export const VideoPlayerContext =
  createContext<VideoPlayerContextValue | null>(null);

export const useVideoPlayerContext = (): VideoPlayerContextValue => {
  const context = useContext(VideoPlayerContext);

  if (!context) {
    throw new Error(
      "VideoPlayer compound components must be rendered within VideoPlayer.",
    );
  }

  return context;
};

export const useVideoPlayerTime = (): VideoPlayerTimeValue => {
  const context = useContext(VideoPlayerTimeContext);

  if (!context) {
    throw new Error(
      "VideoPlayer time controls must be rendered within VideoPlayer.",
    );
  }

  return context;
};
