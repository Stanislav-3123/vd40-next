import Image from "next/image";
import frame from './../../assets/image-5.png'
import ClientsTicker from "@/components/Slider/ClientsTicker";

type HeroProps = {
    experience: string
};

export function Hero({experience}: HeroProps) {
    return (
        <section
            className="relative lg:w-full h-[460px] lg:h-[450px] p-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between rounded-lg bg-hero overflow-hidden">
            <div className="flex flex-col gap-6 lg:gap-8">
                <p className="lg:w-[600px] text-xl lg:text-3xl  h-auto font-bold text-dark lg:pb-10">
                    {experience}
                </p>
                <div className="relative h-20">
                    <ClientsTicker/>
                </div>
            </div>
            <Image
                className="z-10 absolute lg:w-[512px] lg:h-[512px] bottom-[-48px] lg:right-[42px]"
                src={frame}
                alt=""
                width={1480}
                height={1480}
            />
        </section>
    );
}
