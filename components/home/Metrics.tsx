import Image from "next/image";
import avatar from "./../../assets/Face.jpg"
import coin11 from "./../../assets/coinGray.png"
import coin22 from "./../../assets/coinBlue.png"
import coin33 from "./../../assets/coinYello.png"

type MetricsProps = {
  deposits: string
  countries: string
  ages: string
};

export function Metrics({ deposits, countries, ages }: MetricsProps) {
  return (
    <section>
      <div className="text-white font-black text-2xl mb-8">Affiliate Marketing</div>
      <ul className="flex flex-col lg:flex-row gap-4 lg:h-[364px] w-full overflow-x-auto">
        <li className="flex-1 min-w-[300px] flex flex-col items-center justify-center p-4 bg-white text-dark rounded-lg relative overflow-hidden">
          <Image src={coin11} alt={""} className="greyIcon" />
          <Image src={coin22} alt={""} className="blueIcon" />
          <Image src={coin33} alt={""} className="yelloIcon"/>
          <span className="text-3xl lg:text-5xl font-bold z-30">1k+</span>
          <h3 className="text-lg lg:text-xl font-bold z-30">{deposits}</h3>
        </li>
        <div className="flex-1 min-w-[300px] flex flex-col gap-4">
          <li className="flex flex-col items-center justify-center p-4 bg-blue rounded-lg">
            <span className="text-3xl lg:text-5xl font-bold">40</span>
            <h3 className="text-lg lg:text-xl font-bold">{countries}</h3>
          </li>
          <li className="flex flex-col items-center justify-center p-4 bg-white text-blue rounded-lg">
            <span className="text-3xl lg:text-5xl font-bold">2+</span>
            <h3 className="text-lg lg:text-xl font-bold">{ages}</h3>
          </li>
        </div>
        <li className="flex-1 min-w-[300px] flex gap-2 lg:flex-col lg:justify-center lg:items-center flex-row items-center justify-center p-4 rounded-lg border-2 border-accent text-accent">
          <div className="rounded-2xl bg-accent flex overflow-hidden shadow-button">
            <Image
              src={avatar}
              alt=""
              width={80}
              height={80}
              className="lg:w-[87px] lg:h-[86px]"
            />
          </div>
          <div className="flex flex-col justify-center">
          <span className="self-center text-3xl lg:text-5xl font-bold">30+</span>
          <h3 className="text-lg self-center lg:text-xl font-bold">
            person on the team</h3>
          </div>
        </li>
      </ul>
    </section>
  );
}
