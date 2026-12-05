import { LayeredMotionImage } from "@/common/portfolio/layered-motion-image";
import { GlassesGlint } from "./effects";
import styles from "./view.module.css";

const portrait = {
  src: "/assets/illustrations/hero-portrait.webp",
  width: 1536,
  height: 1024,
  sizes: "(max-width: 516px) 118vw, (max-width: 639px) 610px, (max-width: 1199px) 74vw, (max-width: 1703px) 920px, (max-width: 2074px) 54vw, 1120px",
  preload: true,
};

// The smaller holes leave an overlap inside the fixed hair roots and the tie.
const tieHole = "10% 58%, 28% 58%, 28% 64%, 25% 68%, 16% 83%, 10% 83%, 10% 58%";
const hairHole = "32% 0, 65% 0, 65% 15.5%, 60% 16%, 57.5% 13%, 54% 8.5%, 51% 6.5%, 46% 6.5%, 42% 8.4%, 36% 12%, 32% 12%, 32% 0";

export function HeroPortrait() {
  return (
    <>
      <LayeredMotionImage
        image={portrait}
        stillMask="linear-gradient(90deg, #000 72%, transparent 79%)"
        stillClip={`polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${hairHole}, 0 0, ${tieHole}, 0 0)`}
        movingLayers={[
          { id: "cape", clip: "inset(0 0 0 70%)", origin: "71% 44%" },
          {
            id: "tie",
            className: styles.heroTie,
            clip: "polygon(10% 57%, 30% 57%, 30% 63%, 29% 65%, 25% 69%, 16% 84%, 10% 84%)",
            origin: "29% 62%",
            duration: "3.6s",
          },
          {
            id: "hair",
            clip: "polygon(32% 0, 65% 0, 65% 18%, 59.5% 19%, 56% 13.5%, 53.5% 9.5%, 50% 7.5%, 46% 8%, 41% 10.5%, 36% 14%, 32% 14%)",
            origin: "48% 10.5%",
            intensity: "gentle",
            duration: "4.8s",
          },
        ]}
      />
      <GlassesGlint />
    </>
  );
}
