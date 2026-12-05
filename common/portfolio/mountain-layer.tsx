import { SceneImage } from "./view";

type MountainLayerProps = {
  className: string;
  plane: "distant" | "foreground";
  sizes: string;
};

export function MountainLayer({ className, plane, sizes }: MountainLayerProps) {
  return (
    <div className={`scene-art mountain-layer ${className}`} data-plane={plane} aria-hidden="true">
      <SceneImage
        src="/assets/illustrations/footer-mountains.webp"
        width={1536}
        height={272}
        sizes={sizes}
      />
    </div>
  );
}
