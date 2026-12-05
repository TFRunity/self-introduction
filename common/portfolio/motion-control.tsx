"use client";

import { useEffect, useRef } from "react";
import { connectSceneMotion } from "./scene-motion";

export function MotionControl({ className }: { className: string }) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    const scene = button?.closest<HTMLElement>("[data-motion-scene]");
    if (scene && button) return connectSceneMotion(scene, button);
  }, []);

  return (
    <button className={className} type="button" ref={buttonRef} data-motion-toggle hidden>
      Pause motion
    </button>
  );
}
