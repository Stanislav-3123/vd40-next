"use client";
import { Fade } from "react-awesome-reveal";
import Image from "next/image";
import presentation from "./../../assets/Frame 625603.png"

type CoolProductsProps = {
    title: string,
    description1: string
    description2: string
    description3: string
}

export function CoolProducts({ title, description1, description2, description3 }: CoolProductsProps) {
    return (
        <Fade direction="up" triggerOnce={true}>
            <section className="flex flex-col gap-4 lg:gap-8">
                <div className="text-white font-black text-2xl mb-8">Affiliate Marketing</div>
                <h2 className="text-2xl lg:text-4xl">{title}</h2>
                <div className="flex flex-col-reverse lg:flex-row gap-8">
                    <div className="lg:h-[240px] lg:flex-1 flex items-end justify-center rounded-lg text-dark overflow-hidden">
                        <Image
                            src={presentation}
                            alt=""
                            width={593}
                            height={410}
                        />
                    </div>
                    <p className="flex-1 pt-12 text-lg font-medium leading-normal lg:leading-loose">
                        {description1} <span className="text-accent font-bold">{description2}</span>{" "} {description3}
                    </p>
                </div>
            </section>
        </Fade>
    );
}

