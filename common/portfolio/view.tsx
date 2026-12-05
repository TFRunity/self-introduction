import Image from "next/image";
import type { ImageProps } from "next/image";
import styles from "./wind-cloud.module.css";

export type SceneImageProps = Pick<ImageProps, "src" | "className" | "width" | "height" | "sizes" | "preload" | "loading" | "unoptimized">;

export function SceneImage(props: SceneImageProps) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const src =
    typeof props.src === "string" && props.src.startsWith("/assets/")
      ? `${basePath}${props.src}`
      : props.src;

  return (
    <Image
      {...props}
      src={src}
      className={`scene-image ${props.className ?? ""}`}
      alt=""
      aria-hidden="true"
    />
  );
}

export function Clouds({ className, sizes = "100vw" }: { className: string; sizes?: string }) {
  return (
    <SceneImage
      src="/assets/backgrounds/clouds.webp"
      className={`scene-clouds ${className}`}
      width={2172}
      height={724}
      sizes={sizes}
    />
  );
}

export function WindCloud({ className, sizes = "clamp(360px, 46vw, 880px)" }: { className: string; sizes?: string }) {
  return <Clouds className={`${styles.windCloud} ${className}`} sizes={sizes} />;
}
