"use client";
import { Fade } from "react-awesome-reveal";
import { useEffect, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import clsx from "clsx";
import Image from "next/image";
import { useMediaQuery } from "usehooks-ts";

type RestingProps = {
  mainTitle: string
  items: { title: string, image: string }[]
}

export function Resting({ items, mainTitle, }: RestingProps) {
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const [domReady, setDomReady] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderReady, setSliderReady] = useState(false);
  const [sliderRef] = useKeenSlider({
    mode: "snap",
    slides: { perView: "auto", spacing: 16, origin: "center" },
    breakpoints: {
      "(min-width: 1024px)": {
        slides: { perView: "auto", spacing: 32 },
      },
    },
    created() {
      setSliderReady(true);
    },
    slideChanged(s) {
      setCurrentSlide(s.track.details.rel);
    },
  });

  useEffect(() => {
    setDomReady(true);
  }, []);
  console.log(isMobile, sliderReady);

  return (
    <Fade direction="up" triggerOnce={true}>
      <div className="flex flex-col gap-16">
        <h2 className="text-2xl lg:text-3xl">{mainTitle}</h2>
        {domReady && (
          <div className="flex flex-col gap-6">
            <div ref={sliderRef} className="keen-slider !overflow-visible">
              {items.map((item, idx) => (
                <Card key={idx} className="keen-slider__slide" {...item} />
              ))}
            </div>
            {isMobile && sliderReady && (
              <div className="flex justify-center">
                {items.map((_, idx) => {
                  return (
                    <div
                      key={idx}
                      className={clsx(
                        "m-2 w-2 h-2 rounded-xs bg-accent transition-[width_0.3s]",
                        currentSlide === idx && "w-8"
                      )}
                    />
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </Fade>
  );
}

type CardProps = {
  className?: string;
  title?: string;
  image: string;
};

function Card({ className, title, image }: CardProps) {
  return (
    <div className={clsx("flex flex-col gap-6 min-w-max", className)}>
      <Image
        className="h-[180px] lg:h-[270px] w-auto rounded-lg bg-[#9D7FB3]"
        src={image}
        alt={title || ""}
        width={480}
        height={270}
      />
      <h3>{title}</h3>
    </div>
  );
}
