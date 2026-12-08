import { useCallback, useEffect, useMemo, useState } from "react";
import type { VideoCaptionTrack } from "../types";

type FullscreenVideoElement = HTMLVideoElement & {
  webkitDisplayingFullscreen?: boolean;
  webkitEnterFullscreen?: () => void;
  webkitExitFullscreen?: () => void;
  webkitPresentationMode?: string;
};

interface UseVideoPlayerControllerOptions {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  muted: boolean;
  captionTracks: VideoCaptionTrack[];
  sourceKey: string;
}

export const useVideoPlayerController = ({
  videoRef,
  containerRef,
  muted,
  captionTracks,
  sourceKey,
}: UseVideoPlayerControllerOptions) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(muted);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPictureInPicture, setIsPictureInPicture] = useState(false);
  const [canPictureInPicture, setCanPictureInPicture] = useState(false);
  const [volume, setVolumeState] = useState(1);
  const [activeCaptionTrack, setActiveCaptionTrack] = useState<string | null>(
    null,
  );
  const [hasError, setHasError] = useState(false);
  const [controlError, setControlError] = useState("");

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video) return;

    const syncVolume = () => {
      setIsMuted(video.muted);
      setVolumeState(video.volume);
    };
    const syncFullscreen = () => {
      const fullscreenVideo = video as FullscreenVideoElement;
      setIsFullscreen(
        document.fullscreenElement === container ||
          fullscreenVideo.webkitDisplayingFullscreen === true ||
          fullscreenVideo.webkitPresentationMode === "fullscreen",
      );
    };
    const syncPictureInPicture = () => {
      setIsPictureInPicture(document.pictureInPictureElement === video);
      setCanPictureInPicture(
        document.pictureInPictureEnabled &&
          typeof video.requestPictureInPicture === "function",
      );
    };

    video.addEventListener("volumechange", syncVolume);
    document.addEventListener("fullscreenchange", syncFullscreen);
    video.addEventListener("webkitbeginfullscreen", syncFullscreen);
    video.addEventListener("webkitendfullscreen", syncFullscreen);
    video.addEventListener("enterpictureinpicture", syncPictureInPicture);
    video.addEventListener("leavepictureinpicture", syncPictureInPicture);
    syncFullscreen();
    syncPictureInPicture();

    return () => {
      video.removeEventListener("volumechange", syncVolume);
      document.removeEventListener("fullscreenchange", syncFullscreen);
      video.removeEventListener("webkitbeginfullscreen", syncFullscreen);
      video.removeEventListener("webkitendfullscreen", syncFullscreen);
      video.removeEventListener("enterpictureinpicture", syncPictureInPicture);
      video.removeEventListener("leavepictureinpicture", syncPictureInPicture);
    };
  }, [videoRef, containerRef]);

  useEffect(() => {
    const video = videoRef.current;
    if (video) video.muted = muted;
    setIsMuted(muted);
  }, [muted, videoRef]);

  useEffect(() => {
    setHasError(false);
    setControlError("");
  }, [sourceKey]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const selectedTrack =
      activeCaptionTrack !== null &&
      captionTracks.some((track) => track.src === activeCaptionTrack)
        ? activeCaptionTrack
        : null;

    if (selectedTrack !== activeCaptionTrack) {
      setActiveCaptionTrack(selectedTrack);
    }

    Array.from(video.querySelectorAll("track")).forEach((element) => {
      if (element.kind !== "captions" && element.kind !== "subtitles") return;
      element.track.mode =
        element.getAttribute("src") === selectedTrack ? "showing" : "disabled";
    });
  }, [captionTracks, activeCaptionTrack, videoRef]);

  const handlePlay = useCallback(() => setIsPlaying(true), []);
  const handlePause = useCallback(() => setIsPlaying(false), []);
  const handleEnded = useCallback(() => setIsPlaying(false), []);
  const handleError = useCallback(() => setHasError(true), []);

  const togglePlayPause = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    setControlError("");
    try {
      if (video.paused) {
        await video.play();
      } else {
        video.pause();
      }
    } catch {
      setControlError("Playback could not be started.");
    }
  }, [videoRef]);

  const seek = useCallback((time: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(time)) return;
    video.currentTime = Math.max(0, Math.min(time, video.duration || 0));
  }, [videoRef]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted && video.volume === 0) {
      video.volume = 1;
      setVolumeState(1);
    }
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, [videoRef]);

  const setVolume = useCallback((nextVolume: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(nextVolume)) return;
    video.volume = Math.max(0, Math.min(nextVolume, 1));
    video.muted = video.volume === 0;
    setVolumeState(video.volume);
    setIsMuted(video.muted);
  }, [videoRef]);

  const toggleFullscreen = useCallback(async () => {
    const container = containerRef.current;
    const video = videoRef.current as FullscreenVideoElement | null;
    if (!container || !video) return;

    setControlError("");
    try {
      if (document.fullscreenElement === container) {
        await document.exitFullscreen();
      } else if (
        video.webkitDisplayingFullscreen ||
        video.webkitPresentationMode === "fullscreen"
      ) {
        video.webkitExitFullscreen?.();
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      } else {
        await container.requestFullscreen();
      }
    } catch {
      setControlError("Fullscreen is not available.");
    }
  }, [containerRef, videoRef]);

  const togglePictureInPicture = useCallback(async () => {
    const video = videoRef.current;
    if (!video || !canPictureInPicture) return;

    setControlError("");
    try {
      if (document.pictureInPictureElement === video) {
        await document.exitPictureInPicture();
      } else {
        await video.requestPictureInPicture();
      }
    } catch {
      setControlError("Picture-in-picture is not available.");
    }
  }, [canPictureInPicture, videoRef]);

  const setCaptionTrack = useCallback(
    (src: string | null) => {
      setActiveCaptionTrack(src);
      const video = videoRef.current;
      if (!video) return;

      Array.from(video.querySelectorAll("track")).forEach((element) => {
        if (element.kind !== "captions" && element.kind !== "subtitles") return;
        element.track.mode =
          element.getAttribute("src") === src ? "showing" : "disabled";
      });
    },
    [videoRef],
  );

  const state = useMemo(
    () => ({
      isPlaying,
      isMuted,
      isFullscreen,
      isPictureInPicture,
      canPictureInPicture,
      volume,
      activeCaptionTrack,
      hasError,
      controlError,
    }),
    [
      isPlaying,
      isMuted,
      isFullscreen,
      isPictureInPicture,
      canPictureInPicture,
      volume,
      activeCaptionTrack,
      hasError,
      controlError,
    ],
  );
  const handlers = useMemo(
    () => ({
      handlePlay,
      handlePause,
      handleEnded,
      handleError,
      togglePlayPause,
      seek,
      toggleMute,
      setVolume,
      toggleFullscreen,
      togglePictureInPicture,
      setCaptionTrack,
    }),
    [
      handlePlay,
      handlePause,
      handleEnded,
      handleError,
      togglePlayPause,
      seek,
      toggleMute,
      setVolume,
      toggleFullscreen,
      togglePictureInPicture,
      setCaptionTrack,
    ],
  );

  return { state, handlers };
};
