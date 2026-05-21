"use client"
import Image from "next/image";
import coin1 from "./../../assets/coinGray.png"
// import coin2 from "./../../assets/coinBlue.png"
import coin3 from "./../../assets/coinYello.png"
import "./../../styles/WhyUs.scss"
import {Fade} from "react-awesome-reveal";

type WhyUsProps = {
    title: string,
    choiceUs: string,
    ourTeam: string,
    workOnly: string,
    experience: string,
}

export function WhyUs({title, choiceUs, ourTeam, workOnly, experience}: WhyUsProps) {
    return (
        <Fade direction="up" triggerOnce={true}>
            <div
                className="">
                <section className="flex flex-col gap-6 lg:gap-10 mb:flex-cols">
                    <div className="flex flex-col gap-4">
                        <h2 className="text-2xl lg:text-4xl">{title}</h2>

                        <p className="text-lg font-medium leading-normal lg:leading-loose gap-4 flex flex-col lg:flex-row ">

              <span className="font-medium basis-1/2">
                {choiceUs}
              </span>{" "}
                            <span className="font-medium basis-1/2">
                {ourTeam}
              </span>
                        </p>
                    </div>
                    <div>
                        <ul className="flex flex-col lg:flex-row gap-4">
                            <li className="h-[120px] lg:h-60 lg:flex-1 flex flex-col justify-center p-4 bg-white rounded-lg text-lg lg:text-xl font-bold text-dark text-center relative overflow-hidden">
                                <Image src={coin1} alt={""} className="greyIconWS"/>
                                {/*<Image src={coin2} alt={""} className="blueIconWS"/>*/}
                                <Image src={coin3} alt={""} className="yelloIconWS"/>
                                <p className="z-10">{workOnly}</p>
                            </li>
                            <li className="h-[120px  lg:h-60] lg:flex-1 flex flex-col items-center justify-center p-4 bg-white font-bold rounded-lg">
                                <span className="text-3xl lg:text-5xl text-blue">20k+FTD</span>
                                <span className="text-lg lg:text-xl text-blue">
                  {experience}
                </span>
                            </li>
                        </ul>
                    </div>
                </section>
            </div>
        </Fade>
    );
}
