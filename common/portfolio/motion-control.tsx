"use client";

import { useEffect, useRef } from "react";
import { connectSceneMotion, type MotionLabels } from "./scene-motion";
import styles from "./motion-control.module.css";

export function MotionControl({ labels }: { labels: MotionLabels }) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    const scene = button?.closest<HTMLElement>("[data-motion-scene]");
    if (scene && button) return connectSceneMotion(scene, button, labels);
  }, [labels]);

  return (
    <button className={styles.toggle} type="button" ref={buttonRef} data-motion-toggle hidden>
      {labels.pause}
    </button>
  );
}
