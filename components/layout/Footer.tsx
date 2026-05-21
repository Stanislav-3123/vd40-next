
type FooterProps = {
    rights: string
}

export function Footer({rights}: FooterProps) {
    const email = "hr@vd-40.com";
    return (
        <div id={"contacts"}
             className="px-2 lg:justify-center lg:self-center flex flex-col gap-9 items-center pb-[120px] lg:pb-40">
            <div className="flex lg:justify-center flex-row w-full gap-4 h-14">
                <a
                    className="w-1/2 lg:w-auto flex gap-4 items-center shadow-button text-dark justify-center p-4 rounded-lg bg-accent hover:bg-accentLight text-base leading-normal font-bold"
                    href="https://t.me/vd40_team"
                >
                    Telegram <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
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
                </a>
                <a
                    className="w-1/2 lg:w-auto text-base  whitespace-nowrap font-bold leading-normal text-accent border rounded-[30px] pl-6 p-4"
                    href={`mailto:${email}`}
                >
                    {email}
                </a>
            </div>
            <div
                className="text-center text-[#8D8D8D] text-base font-medium  leading-loose">{rights}</div>
        </div>
    );
}
