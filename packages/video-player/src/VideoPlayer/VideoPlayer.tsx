import React, { useCallback, useMemo, useRef } from "react";
import "./styles/index.scss";
import VideoControls, { containsVideoControls } from "./components/VideoControls";
import {
  VideoPlayerContext,
} from "./context/VideoPlayerContext";
import { VideoPlayerTimeProvider } from "./context/VideoPlayerTimeProvider";
import { useControlVisibility } from "./hooks/useControlVisibility";
import { useVideoPlayerController } from "./hooks/useVideoPlayerController";
import type {
  VideoCaptionTrack,
  VideoPlayerProps,
  VideoPlayerRef,
  VideoSource,
  VideoTrack,
} from "./types";

export type { VideoPlayerProps, VideoPlayerRef, VideoSource, VideoTrack } from "./types";

const EMPTY_TRACKS: VideoTrack[] = [];
const EMPTY_SOURCES: VideoSource[] = [];

const VideoPlayerRoot = React.forwardRef<VideoPlayerRef, VideoPlayerProps>(
  (
    {
      className,
      children,
      src,
      sources = EMPTY_SOURCES,
      poster,
      title = "Video player",
      width,
      height,
      autoPlay = false,
      muted = false,
      loop = false,
      controls = true,
      tracks = EMPTY_TRACKS,
      onPlay,
      onPause,
      onEnded,
      onError,
      ...videoProps
    },
    forwardedRef,
  ) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const captionTracks = useMemo<VideoCaptionTrack[]>(
      () =>
        tracks.filter(
          (track): track is VideoTrack & { kind: "captions" | "subtitles" } =>
            track.kind === "captions" || track.kind === "subtitles",
        ),
      [tracks],
    );
    const sourceKey = useMemo(
      () =>
        `${src ?? ""}|${sources
          .map((source) => `${source.src}:${source.type ?? ""}`)
          .join("|")}`,
      [src, sources],
    );
    const hasCustomControls = useMemo(
      () => containsVideoControls(children),
      [children],
    );

    const { state, handlers } = useVideoPlayerController({
      videoRef,
      containerRef,
      muted,
      captionTracks,
      sourceKey,
    });
    const visibility = useControlVisibility(state.isPlaying);

    const contextValue = useMemo(
      () => ({
        videoRef,
        ...state,
        captionTracks,
        ...handlers,
      }),
      [videoRef, state, captionTracks, handlers],
    );

    const setVideoRef = useCallback(
      (video: HTMLVideoElement | null) => {
        videoRef.current = video;
        if (typeof forwardedRef === "function") {
          forwardedRef(video);
        } else if (forwardedRef) {
          Object.assign(forwardedRef, { current: video });
        }
      },
      [forwardedRef],
    );
    const handlePlay = useCallback(
      (event: React.SyntheticEvent<HTMLVideoElement>) => {
        handlers.handlePlay();
        onPlay?.(event);
      },
      [handlers, onPlay],
    );
    const handlePause = useCallback(
      (event: React.SyntheticEvent<HTMLVideoElement>) => {
        handlers.handlePause();
        onPause?.(event);
      },
      [handlers, onPause],
    );
    const handleEnded = useCallback(
      (event: React.SyntheticEvent<HTMLVideoElement>) => {
        handlers.handleEnded();
        onEnded?.(event);
      },
      [handlers, onEnded],
    );
    const handleError = useCallback(
      (event: React.SyntheticEvent<HTMLVideoElement>) => {
        handlers.handleError();
        onError?.(event.nativeEvent);
      },
      [handlers, onError],
    );

    const classes = ["sui-videoplayer", className].filter(Boolean).join(" ");

    if (state.hasError) {
      return (
        <div className={`${classes} sui-videoplayer--error`} role="alert">
          <p>Sorry, this video could not be loaded.</p>
        </div>
      );
    }

    return (
      <VideoPlayerTimeProvider videoRef={videoRef} isPlaying={state.isPlaying}>
        <VideoPlayerContext.Provider value={contextValue}>
          <div className={classes}>
            <div
              className="sui-videoplayer__container"
              ref={containerRef}
              data-controls-hidden={
                !(visibility.controlsVisible || !state.isPlaying)
              }
              data-keyboard-focus={visibility.keyboardFocus}
              onPointerEnter={visibility.handlePointerActivity}
              onPointerMove={visibility.handlePointerActivity}
              onPointerDown={visibility.handlePointerActivity}
              onPointerLeave={visibility.handlePointerLeave}
              onFocus={visibility.handleKeyboardFocus}
              onBlur={visibility.handleContainerBlur}
            >
              <video
              {...videoProps}
              ref={setVideoRef}
              className="sui-videoplayer__video"
              poster={poster}
              title={title}
              width={width}
              height={height}
              autoPlay={autoPlay}
              muted={muted}
              loop={loop}
              controls={false}
              playsInline
              onPlay={handlePlay}
              onPause={handlePause}
              onEnded={handleEnded}
              onError={handleError}
              >
                {src && <source src={src} />}
                {sources.map((source) => (
                  <source
                    key={`${source.src}-${source.type ?? ""}`}
                    src={source.src}
                    type={source.type}
                  />
                ))}
                {tracks.map((track) => (
                  <track
                    key={`${track.src}-${track.kind}`}
                    src={track.src}
                    kind={track.kind}
                    srcLang={track.srcLang}
                    label={track.label}
                  />
                ))}
                Your browser does not support HTML5 video.
              </video>
              {children}
              {controls && !hasCustomControls && <VideoControls />}
              {state.controlError && (
                <p className="sui-videoplayer__status" role="status">
                  {state.controlError}
                </p>
              )}
            </div>
          </div>
        </VideoPlayerContext.Provider>
      </VideoPlayerTimeProvider>
    );
  },
);

export interface VideoPlayerComponent
  extends React.ForwardRefExoticComponent<
    VideoPlayerProps & React.RefAttributes<VideoPlayerRef>
  > {
  Controls: typeof VideoControls;
  PlayPause: typeof VideoControls.PlayPause;
  Seek: typeof VideoControls.Seek;
  Volume: typeof VideoControls.Volume;
  Previous: typeof VideoControls.Previous;
  Next: typeof VideoControls.Next;
  Captions: typeof VideoControls.Captions;
  Time: typeof VideoControls.Time;
  PictureInPicture: typeof VideoControls.PictureInPicture;
  Fullscreen: typeof VideoControls.Fullscreen;
}

const VideoPlayer = Object.assign(VideoPlayerRoot, {
  Controls: VideoControls,
  PlayPause: VideoControls.PlayPause,
  Seek: VideoControls.Seek,
  Volume: VideoControls.Volume,
  Previous: VideoControls.Previous,
  Next: VideoControls.Next,
  Captions: VideoControls.Captions,
  Time: VideoControls.Time,
  PictureInPicture: VideoControls.PictureInPicture,
  Fullscreen: VideoControls.Fullscreen,
}) as VideoPlayerComponent;

export default VideoPlayer;
