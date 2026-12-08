import React from "react";
import {
  IconCompress,
  IconExpand,
  IconPictureInPicture,
  IconPictureInPictureExit,
} from "../icons/ControlIcons";
import { useVideoPlayerContext } from "../context/VideoPlayerContext";
import type { VideoControlProps } from "../types/controls";

export const Fullscreen: React.FC<VideoControlProps> = ({ className }) => {
  const { isFullscreen, toggleFullscreen } = useVideoPlayerContext();

  return (
    <button
      type="button"
      className={["sui-videocontrols__button", className]
        .filter(Boolean)
        .join(" ")}
      onClick={() => void toggleFullscreen()}
      aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
      aria-pressed={isFullscreen}
    >
      {isFullscreen ? (
        <IconCompress />
      ) : (
        <IconExpand />
      )}
    </button>
  );
};

export const PictureInPicture: React.FC<VideoControlProps> = ({
  className,
}) => {
  const { canPictureInPicture, isPictureInPicture, togglePictureInPicture } =
    useVideoPlayerContext();

  if (!canPictureInPicture) return null;

  return (
    <button
      type="button"
      className={[
        "sui-videocontrols__button",
        "sui-videocontrols__picture-in-picture",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={() => void togglePictureInPicture()}
      aria-label={
        isPictureInPicture
          ? "Exit picture-in-picture"
          : "Enter picture-in-picture"
      }
      aria-pressed={isPictureInPicture}
    >
      {isPictureInPicture ? (
        <IconPictureInPictureExit />
      ) : (
        <IconPictureInPicture />
      )}
    </button>
  );
};
