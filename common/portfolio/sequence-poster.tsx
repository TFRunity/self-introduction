import manifest from "@/animation-manifest.json";
import { SceneImage } from "./view";

type SequencePosterProps = {
  sequence: keyof typeof manifest;
};

export function SequencePoster({ sequence }: SequencePosterProps) {
  const { poster, width, height } = manifest[sequence];

  return (
    <SceneImage
      className="scene-poster"
      src={poster}
      width={width}
      height={height}
      unoptimized
    />
  );
}
