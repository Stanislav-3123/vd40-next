"use client";
import {Fade} from "react-awesome-reveal";
import {useEffect, useState} from "react";
import Image from "next/image";
// import {Masonry} from "react-plock";
import {useMediaQuery} from "usehooks-ts";
import {useKeenSlider} from "keen-slider/react";
import {AdaptiveHeightPlugin} from "@/lib/slider";
import clsx from "clsx";
import rest1 from "./../../assets/Photo/photo-1-min.jpg"
import rest2 from "./../../assets/Photo/photo-2-min.jpg"
import rest3 from "./../../assets/Photo/photo-4-min.jpg"
import rest4 from "./../../assets/Photo/photo-3-min.jpg"

type WorkspaceProps = {
    title: string
}

const items = [
    {image: rest1, id:1, style: 'w-[584px] rounded-[40px] h-[720px]'},
    {image: rest2, id:2, style: 'w-[584px] rounded-[40px] h-[400px] object-cover'},
    {image: rest4, id:3, style: 'w-[584px] rounded-[40px] h-[400px]'},
    {image: rest3, id:4, style: 'w-[584px] rounded-[40px] h-[720px]'}
];

export function Workspace({title}: WorkspaceProps) {
    const isMobile = useMediaQuery("(max-width: 1023px)");
    const [domReady, setDomReady] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [sliderReady, setSliderReady] = useState(false);
    const [sliderRef] = useKeenSlider(
        {
            slides: {
                perView: "auto",
                spacing: 16,
            },
            created() {
                setSliderReady(true);
            },
            slideChanged(s) {
                setCurrentSlide(s.track.details.rel);
            },
        },
        [AdaptiveHeightPlugin]
    );

    useEffect(() => {
        setDomReady(true);
    }, []);


    return (
        <Fade direction="up" triggerOnce={true}>
            <div className="flex flex-col gap-8 lg:gap-16">
                <h2 className="text-2xl lg:text-3xl">{title}</h2>
                {isMobile && domReady ? (
                    <div className="flex flex-col gap-2 h-[300px]">
                        <div
                            ref={sliderRef}
                            className="keen-slider !overflow-visible transition-[height_0.3s]"
                        >
                            {items.map((item, idx) => (
                                <Card
                                    className="keen-slider__slide h-[400px]"
                                    key={idx}
                                    {...item}
                                />
                            ))}
                        </div>
                        {sliderReady && (
                            <div className="flex justify-center">
                                {items.map((_, idx) => {
                                    return (
                                        <div
                                            key={idx}
                                            className={clsx(
                                                "m-2 w-2 h-2  rounded-xs bg-accent transition-[width_0.3s]",
                                                currentSlide === idx && "w-8"
                                            )}
                                        />
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )
                    : <div className="flex flex-col flex-wrap gap-8 max-h-[1200px]">
                        {items.map(i => (
                            <Image src={i.image} alt={"workSpace"} className={i.style} key={i.id}/>
                        ))}
                    </div>
                }
            </div>
        </Fade>
    );
}

type CardProps = {
    className?: string;
    image: any;
};

function Card({className, image}: CardProps) {
    return (
        <div
            className={clsx(
                "min-w-[320px] rounded-lg shadow backdrop-blur-[20px] h-[350px]",
                className
            )}
        >
            <div className="relative rounded-lg object-cover h-[400px] overflow-hidden">
                <Image className="h-[400px] object-cover" src={image} alt="" height={400}/>
            </div>
        </div>
    );
}
