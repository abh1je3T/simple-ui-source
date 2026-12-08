import React, { useEffect, useRef, useState } from "react";
import { IconCaptions } from "../icons/ControlIcons";
import { useVideoPlayerContext } from "../context/VideoPlayerContext";
import type { VideoControlProps } from "../types/controls";

export const Captions: React.FC<VideoControlProps> = ({ className }) => {
  const { captionTracks, activeCaptionTrack, setCaptionTrack } =
    useVideoPlayerContext();
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  if (captionTracks.length === 0) return null;

  const chooseTrack = (src: string | null) => {
    setCaptionTrack(src);
    setIsOpen(false);
  };

  return (
    <div
      className={["sui-videocontrols__captions", className]
        .filter(Boolean)
        .join(" ")}
      ref={rootRef}
      onBlur={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsOpen(false);
        }
      }}
    >
      <button
        type="button"
        className="sui-videocontrols__button"
        ref={triggerRef}
        onClick={() => setIsOpen((open) => !open)}
        aria-label={
          activeCaptionTrack === null ? "Turn captions on" : "Turn captions off"
        }
        aria-pressed={activeCaptionTrack !== null}
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        <IconCaptions off={activeCaptionTrack === null} />
      </button>
      {isOpen && (
        <div
          className="sui-videocontrols__captions-menu"
          role="menu"
          aria-label="Captions"
        >
          <button
            type="button"
            role="menuitemradio"
            aria-checked={activeCaptionTrack === null}
            onClick={() => chooseTrack(null)}
          >
            Off
          </button>
          {captionTracks.map((track) => (
            <button
              type="button"
              key={track.src}
              role="menuitemradio"
              aria-checked={activeCaptionTrack === track.src}
              onClick={() => chooseTrack(track.src)}
            >
              {track.label || track.srcLang || "Captions"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
