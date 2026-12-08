import type React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export const useControlVisibility = (isPlaying: boolean) => {
  const [controlsVisible, setControlsVisible] = useState(true);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const keyboardFocusRef = useRef(false);
  const hideControlsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const clearControlsTimer = useCallback(() => {
    if (hideControlsTimerRef.current !== null) {
      clearTimeout(hideControlsTimerRef.current);
      hideControlsTimerRef.current = null;
    }
  }, []);

  const scheduleControlsHide = useCallback((afterPointerLeave = false) => {
    clearControlsTimer();
    if (!isPlaying && !afterPointerLeave) return;

    hideControlsTimerRef.current = setTimeout(() => {
      hideControlsTimerRef.current = null;
      if (!keyboardFocusRef.current) {
        setControlsVisible(false);
      }
    }, 2500);
  }, [clearControlsTimer, isPlaying]);

  const handlePointerActivity = useCallback(() => {
    keyboardFocusRef.current = false;
    setKeyboardFocus(false);
    setControlsVisible(true);
    scheduleControlsHide();
  }, [scheduleControlsHide]);

  const handleKeyboardFocus = useCallback((event: React.FocusEvent<HTMLDivElement>) => {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.matches(":focus-visible")) {
      return;
    }

    keyboardFocusRef.current = true;
    setKeyboardFocus(true);
    setControlsVisible(true);
    clearControlsTimer();
  }, [clearControlsTimer]);

  const handleContainerBlur = useCallback((event: React.FocusEvent<HTMLDivElement>) => {
    if (
      event.relatedTarget instanceof Node &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return;
    }

    keyboardFocusRef.current = false;
    setKeyboardFocus(false);
    scheduleControlsHide();
  }, [scheduleControlsHide]);

  useEffect(() => {
    if (!isPlaying) {
      clearControlsTimer();
      keyboardFocusRef.current = false;
      setKeyboardFocus(false);
      setControlsVisible(true);
      return;
    }

    scheduleControlsHide();
    return clearControlsTimer;
  }, [isPlaying, clearControlsTimer, scheduleControlsHide]);

  useEffect(() => clearControlsTimer, []);

  const handlePointerLeave = useCallback(
    () => scheduleControlsHide(true),
    [scheduleControlsHide],
  );

  return useMemo(
    () => ({
      controlsVisible,
      keyboardFocus,
      handlePointerActivity,
      handleKeyboardFocus,
      handleContainerBlur,
      handlePointerLeave,
    }),
    [
      controlsVisible,
      keyboardFocus,
      handlePointerActivity,
      handleKeyboardFocus,
      handleContainerBlur,
      handlePointerLeave,
    ],
  );
};
