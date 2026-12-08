import type React from "react";

export interface VideoSource {
  src: string;
  type?: string;
}

export interface VideoTrack {
  src: string;
  kind: "subtitles" | "captions" | "descriptions" | "chapters" | "metadata";
  srcLang?: string;
  label?: string;
}

export interface VideoCaptionTrack {
  src: string;
  kind: "subtitles" | "captions";
  srcLang?: string;
  label?: string;
}

export interface VideoPlayerProps
  extends Omit<
    React.VideoHTMLAttributes<HTMLVideoElement>,
    | "children"
    | "controls"
    | "src"
    | "poster"
    | "title"
    | "width"
    | "height"
    | "autoPlay"
    | "muted"
    | "loop"
    | "onError"
  > {
  className?: string;
  children?: React.ReactNode;
  src?: string;
  sources?: VideoSource[];
  poster?: string;
  title?: string;
  width?: number | string;
  height?: number | string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  tracks?: VideoTrack[];
  onError?: (error: Event) => void;
}

export type VideoPlayerRef = HTMLVideoElement;

export type { VideoControlProps, VideoControlsProps } from "./controls";
