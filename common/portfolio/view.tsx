import Image from "next/image";
import type { ImageProps } from "next/image";

export type SceneImageProps = Pick<ImageProps, "src" | "className" | "width" | "height" | "sizes" | "preload" | "loading" | "unoptimized">;

export function SceneImage(props: SceneImageProps) {
  return <Image {...props} className={`scene-image ${props.className ?? ""}`} alt="" aria-hidden="true" />;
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
