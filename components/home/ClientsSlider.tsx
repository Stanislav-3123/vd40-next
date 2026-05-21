"use client";
import { useEffect, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import Image from "next/image";
import { AutoPlayPlugin } from "@/lib/slider";
import clsx from "clsx";
import chilli from "./../../assets/affiliates-chillipartners-0 1.png"
import glory from "./../../assets/Glory Partners-0 3.png"
import win from "./../../assets/Group.png"
import betmen from "./../../assets/Betmen Affiliates-0 1.png"
import pinUp from "./../../assets/Pin-up.partners.png"
import b52 from "./../../assets/image 266.png"
import MRBET from "./../../assets/image 270.png"
import gosupartners from "./../../assets/Frame 625702.png"


const items = [
  chilli,
  glory,
  win,
  betmen,
  pinUp,
  b52,
  MRBET,
  gosupartners
];

type ClientsSliderProps = {
  className?: string;
  spacing?: [number, number];
  clients: string[];
};

export function ClientsSlider({
  className,
  spacing = [32, 64]
}: ClientsSliderProps) {
  const [domReady, setDomReady] = useState(false);
  const [sliderRef] = useKeenSlider(
    {
      loop: true,
      mode: "snap",
      slides: { perView: "auto", spacing: spacing[1], origin: "center" },
      breakpoints: {
        "(min-width: 1024px)": {
          slides: { perView: "auto", spacing: spacing[0], origin: "center" },
        },
      },
    },
    [AutoPlayPlugin]
  );

  useEffect(() => {
    setDomReady(true);
  }, []);

  return (
    domReady && (
      <div
        ref={sliderRef}
        className={clsx("keen-slider !overflow-visible", className)}
      >
        {items.map((item, idx) => (
          <div
            key={idx}
            className="keen-slider__slide flex justify-center min-w-max max-w-max"
          >
            <Image
              className="w-auto"
              src={item}
              alt=""
              width={400}
              height={48}
            />
          </div>
        ))}
      </div>
    )
  );
}
