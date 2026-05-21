"use client"
import { Fade } from "react-awesome-reveal";
import Link from "next/link";

type CareerCtaProps = {
  dream: string
}

export function CareerCta({ dream }: CareerCtaProps) {
  return (
    <Fade direction="up" triggerOnce={true}>
      <section className="p-6 lg:p-8 flex flex-col lg:flex-row gap-4  items-center justify-between bg-blue rounded-lg">
        <p className="text-2xl lg:text-3xl text-white whitespace-pre-wrap">
          {dream}
        </p>
        <Link
            className="w-full lg:w-auto flex justify-between gap-2 p-4 pl-6 bg-accent hover:bg-accentLight text-dark font-bold rounded shadow-button"
            href="https://t.me/vd40_team"
        >
          Write to us
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
               viewBox="0 0 24 24">
            <g clipPath="url(#a)">
              <path fill="#304FFE"
                    d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12Z"/>
              <path fill="#fff" fillRule="evenodd"
                    d="M5.432 11.873c3.498-1.524 5.83-2.529 6.998-3.014 3.333-1.386 4.025-1.627 4.476-1.635.1-.002.322.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212-.07-.063-.174-.041-.249-.024-.106.024-1.793 1.139-5.061 3.345-.48.33-.913.49-1.302.481-.428-.01-1.252-.242-1.865-.441-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663Z"
                    clipRule="evenodd"/>
            </g>
            <defs>
              <clipPath id="a">
                <path fill="#fff" d="M0 0h24v24H0z"/>
              </clipPath>
            </defs>
          </svg>
        </Link>
      </section>
    </Fade>
  );
}


