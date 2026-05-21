"use client"
import Image from "next/image";
import stears from "./../../assets/stears.png"
import { Fade } from "react-awesome-reveal";

type CareerProps = {
  title: string,
  join: string,
  team: string,
}

export function Career({ title, join, team }: CareerProps) {
  return (
    <Fade direction="up" triggerOnce={true}>
      <section id={"career"} className="flex flex-col gap-4 lg:gap-8">
        <div className="text-white font-black text-2xl mb-8">Affiliate Marketing</div>
        <h2 className="text-2xl lg:text-4xl">{title}</h2>
        <div className="flex flex-col-reverse lg:flex-row gap-8">
          <div className="lg:h-[400px] lg:flex-1 px-4 flex items-end justify-center bg-hero rounded-lg text-dark overflow-hidden">
            <Image
              src={stears}
              alt=""
              width={593}
              height={410}
            />
          </div>
          <p className="flex-1 text-lg font-medium leading-normal lg:leading-loose">
            <span className="text-accent font-bold">
              {join}<br></br>
            </span>{" "}
            {team}
          </p>
        </div>
      </section>
    </Fade>
  );
}