"use client";

import Image, { StaticImageData } from "next/image";
import { useEffect, useRef } from "react";

// How much of the image's overflow is travelled. Lower = slower.
const SPEED = 0.3;

// Vertical position (0 = top, 1 = bottom) of the point of interest in the
// photo, the houseboat. The parallax comes to rest with this point exactly in
// the middle of the frame.
const FOCAL_Y = 0.61;

type TParallaxImageProps = {
  src: StaticImageData;
  alt: string;
  sizes?: string;
};

// A wide frame showing a taller image that slides vertically as the page
// scrolls. The travel is normalised so the image starts slightly higher when
// the frame enters the viewport and settles with the focal point exactly in the
// middle of the frame at the end of the page.
const ParallaxImage = ({ src, alt, sizes }: TParallaxImageProps) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ticking = false;

    const update = () => {
      ticking = false;
      const overflow = image.offsetHeight - frame.offsetHeight;
      if (overflow <= 0) return;

      let progress = 0.5;
      if (!reduceMotion.matches) {
        const vh = window.innerHeight;
        const rect = frame.getBoundingClientRect();
        const maxScroll = document.documentElement.scrollHeight - vh;
        // Where the frame's top will be when the page is scrolled to the end.
        const endTop = rect.top - (maxScroll - window.scrollY);
        const stopTop = Math.max(Math.min(endTop, vh - frame.offsetHeight), 0);
        const range = vh - stopTop;
        progress =
          range > 0 ? Math.min(Math.max((vh - rect.top) / range, 0), 1) : 0.5;
      }
      // The image slides up as you scroll and comes to rest with the focal
      // point centered in the frame (progress 1 = end of the scroll range).
      const rest = Math.min(
        Math.max(image.offsetHeight * FOCAL_Y - frame.offsetHeight / 2, 0),
        overflow,
      );
      const travel = Math.min(overflow * SPEED, rest);
      image.style.transform = `translate3d(0, ${-(rest - (1 - progress) * travel)}px, 0)`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduceMotion.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduceMotion.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <div
      ref={frameRef}
      className="relative w-full aspect-[1174/638] overflow-hidden rounded-xs"
    >
      <div ref={imageRef} className="w-full will-change-transform">
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          placeholder="blur"
          onLoad={() => window.dispatchEvent(new Event("resize"))}
          className="block h-auto w-full dark:grayscale"
        />
      </div>
    </div>
  );
};

export { ParallaxImage };
