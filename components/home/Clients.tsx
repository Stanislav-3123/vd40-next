"use client";

// import FooterTickerOne from "@/components/Slider/FooterTickerOne";
// import FooterTickerTwo from "@/components/Slider/FooterTickerTwo";
import BothSliders from "@/components/Slider/BothSliders";

type ClientsProps = {
    title: string
}

export function Clients({title}: ClientsProps) {
    return (
        <div className="flex flex-col gap-8 lg:gap-16">
            <div className="text-white text-[32px] lg:text-[64px] font-normal">{title}</div>
            <BothSliders/>
            {/*<div className="flex flex-col gap-6 lg:gap-9">*/}
            {/*    /!*<FooterTickerOne/>*!/*/}
            {/*    /!*<FooterTickerTwo/>*!/*/}
            {/*    */}
            {/*</div>*/}
        </div>
    );
}
