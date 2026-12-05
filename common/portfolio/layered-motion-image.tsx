import type { CSSProperties } from "react";
import { SceneImage, type SceneImageProps } from "./view";
import styles from "./layered-motion-image.module.css";

type MovingLayer = {
  id: string;
  className?: string;
  clip: CSSProperties["clipPath"];
  origin: CSSProperties["transformOrigin"];
  intensity?: "gentle";
  duration?: CSSProperties["animationDuration"];
};

type LayeredMotionImageProps = {
  image: Pick<SceneImageProps, "src" | "width" | "height" | "sizes" | "preload">;
  stillMask?: CSSProperties["maskImage"];
  stillClip?: CSSProperties["clipPath"];
  movingLayers: readonly MovingLayer[];
};

export function LayeredMotionImage({ image, stillMask, stillClip, movingLayers }: LayeredMotionImageProps) {
  return (
    <>
      {movingLayers.map(({ id, className, clip, origin, intensity, duration }) => (
        <div
          key={id}
          className={className ? `${styles.moving} ${className}` : styles.moving}
          data-intensity={intensity}
          style={{ clipPath: clip, transformOrigin: origin, animationDuration: duration }}
        >
          <SceneImage {...image} className="scene-poster" preload={false} loading={image.preload ? "eager" : undefined} />
        </div>
      ))}
      <div className={styles.still} style={{ maskImage: stillMask, clipPath: stillClip }}>
        <SceneImage {...image} className="scene-poster" />
      </div>
    </>
  );
}
