import {PropsWithLanguage, getDictionary} from "@/lib/i18n";
import {
    Workspace,
    Career,
    CareerCta,
    Clients,
    Hero,
    Metrics,
    OurSources,
    WhyUs,
} from "@/components/home";
import {WriteToUs} from "@/components/home/WriteToUs";
import {CoolProducts} from "@/components/home/CoolProducts";
import Slider from "@/components/Slider/Slider";
import SliderDT from "@/components/Slider/SliderDT";

export default async function Home({params: {lang}}: PropsWithLanguage) {
    const dict = await getDictionary(lang, "home");
    return (
        <div id={"top"}
             className="flex flex-col gap-28 lg:gap-40">
            <div className="flex flex-col gap-20">
                <Hero {...dict.hero} />
                <WriteToUs {...dict.writeToUs} />
                <Metrics {...dict.metrics} />
            </div>
            <WhyUs {...dict.whyUs} />
            <OurSources {...dict.ourSources} />
            <Career {...dict.career} />
            <CareerCta {...dict.careerCta} />
            <Workspace {...dict.workspace} />
            {/*<Resting {...dict.resting} />*/}
            <Slider/>
            <SliderDT/>
            <Clients {...dict.clients} />
            <CoolProducts {...dict.coolProducts} />
        </div>
    );
}
