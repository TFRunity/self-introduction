import manifest from "@/animation-manifest.json";
import { SceneImage } from "./view";

type SequencePosterProps = {
  sequence: keyof typeof manifest;
  frame?: number;
  preload?: boolean;
};

export function SequencePoster({ sequence, frame = 0, preload }: SequencePosterProps) {
  const { path, width, height } = manifest[sequence];
  const filename = `${String(frame).padStart(2, "0")}.webp`;

  return (
    <SceneImage
      className="scene-poster"
      src={path + filename}
      width={width}
      height={height}
      preload={preload}
      unoptimized
    />
  );
}
