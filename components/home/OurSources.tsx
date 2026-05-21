"use client"
import clsx from "clsx";
import Ads from "./../../assets/Ads.png";
import facebook from "./../../assets/facebook.png";
import Image from "next/image";
// import { StaticImport } from "next/dist/shared/lib/get-img-props";
import { Fade } from "react-awesome-reveal";

const items = {
  google: { icon: Ads, title: "Google Ads" },
  uac: { title: "UAC" },
  inapp: { title: "In-app" },
  facebook: { icon: facebook, title: "Facebook" },
};

type OurSourcesProps = {
  title: string
}
export function OurSources({ title }: OurSourcesProps) {
  return (
    <Fade direction="up" triggerOnce={true}>
      <section className="flex flex-col gap-6 lg:gap-8">
        <h2 className="text-2xl lg:text-4xl">{title}</h2>
        <div className="flex flex-col lg:flex-row gap-4 overflow-x-auto">
          <div className="flex-1 flex flex-col gap-4">
            <Card className="!text-2xl lg:!text-3xl" {...items.google} />
            <Card className="!bg-blue text-white pr-12" {...items.inapp} />
          </div>
          <div className="flex-1 flex flex-col gap-4">
            <Card className="!bg-blue text-white pr-14" {...items.uac} />
            <Card className="!text-2xl lg:!text-3xl" {...items.facebook} />
          </div>
        </div>
      </section>
    </Fade>
  );
}

type CardProps = {
  className?: string;
  title: string;
  icon?: any;
};

function Card({ className, title, icon }: CardProps) {
  return (
    <div
      className={clsx(
        "h-[111px] lg:h-[160px] min-w-[300px] flex items-center justify-center p-4 bg-white rounded-lg text-dark text-3xl lg:text-4xl font-bold",
        className
      )}
    >
      {icon && <div className=""></div>}
      <Image src={icon} style={{padding: 18}} alt={""} />
      {/* {icon && <div className=""></div>} */}
      <h3>{title}</h3>
    </div>
  );
}
