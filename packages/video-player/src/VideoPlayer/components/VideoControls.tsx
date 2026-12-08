import React, { Children, isValidElement } from "react";
import { Captions } from "./CaptionsControl";
import { Fullscreen, PictureInPicture } from "./DisplayControls";
import { Next, PlayPause, Previous, Seek, Time } from "./PlaybackControls";
import { Volume } from "./VolumeControl";
import type {
  VideoControlProps,
  VideoControlsProps,
} from "../types/controls";

const ControlGroup: React.FC<
  VideoControlsProps & { side: "left" | "right" }
> = ({ children, className, side }) => (
  <div
    className={[
      "sui-videocontrols__group",
      `sui-videocontrols__group--${side}`,
      className,
    ]
      .filter(Boolean)
      .join(" ")}
    role="group"
    aria-label={`${side === "left" ? "Primary" : "Secondary"} video controls`}
  >
    {children}
  </div>
);

const ControlsLeft: React.FC<VideoControlsProps> = (props) => (
  <ControlGroup {...props} side="left" />
);

const ControlsRight: React.FC<VideoControlsProps> = (props) => (
  <ControlGroup {...props} side="right" />
);

const VideoControlsRoot: React.FC<VideoControlsProps> = ({
  children,
  className,
}) => (
  <div className="sui-videocontrols" role="group" aria-label="Video controls">
    <div
      className={["sui-videocontrols__panel", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children ?? (
        <>
          <Seek />
          <div className="sui-videocontrols__groups">
            <ControlsLeft>
              <Previous />
              <PlayPause />
              <Next />
              <Volume />
              <Time />
            </ControlsLeft>
            <ControlsRight>
              <Captions />
              <PictureInPicture />
              <Fullscreen />
            </ControlsRight>
          </div>
        </>
      )}
    </div>
  </div>
);

interface VideoControlsComponent
  extends React.NamedExoticComponent<VideoControlsProps> {
  Left: typeof ControlsLeft;
  Right: typeof ControlsRight;
  PlayPause: typeof PlayPause;
  Seek: typeof Seek;
  Volume: typeof Volume;
  Previous: typeof Previous;
  Next: typeof Next;
  Captions: typeof Captions;
  Time: typeof Time;
  PictureInPicture: typeof PictureInPicture;
  Fullscreen: typeof Fullscreen;
}

const VideoControls = Object.assign(React.memo(VideoControlsRoot), {
  Left: ControlsLeft,
  Right: ControlsRight,
  PlayPause,
  Seek,
  Volume,
  Previous,
  Next,
  Captions,
  Time,
  PictureInPicture,
  Fullscreen,
}) as VideoControlsComponent;

export const containsVideoControls = (children: React.ReactNode): boolean =>
  Children.toArray(children).some((child) => {
    if (!isValidElement<{ children?: React.ReactNode }>(child)) return false;
    if (child.type === VideoControls) return true;
    return containsVideoControls(child.props.children);
  });

export type { VideoControlProps, VideoControlsProps };
export default VideoControls;
