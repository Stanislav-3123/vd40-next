"use client";

import {useEffect, useState} from "react";
import Image from "next/image";
// import {usePathname} from "next/navigation";
import {MenuModal} from "./MenuModal";
import logoImg from "./../../assets/VD40 Bubble.png"
// import modalMenu from "./../../assets/menu_black_24dp.png";
import {Link} from "react-scroll";

type HeaderProps = {
    logoCaption: string;
    nav: { title: string, link: string }[];
}

const data = {
    logo: logoImg,
};

export function Header({nav, logoCaption}: HeaderProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    // const pathName = usePathname();
    // const lang = pathName.split("/")[1];
    const [isScrolled, setIsScrolled] = useState(true);
    const [prevScrollPos, setPrevScrollPos] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollPos = window.scrollY;
            setIsScrolled(prevScrollPos > currentScrollPos && currentScrollPos > 0);
            setPrevScrollPos(currentScrollPos);
            if (window.scrollY < 10) {
                setIsScrolled(true);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [prevScrollPos]);

    return (
        <>
            <header className={isScrolled ? "fixed top-0 w-full z-40" : "hidden"}>
                <div
                    className="flex container p-2 pl-4 lg:px-8 lg:py-4 items-center justify-between rounded-b-lg bg-header overflow-hidden">
                    <div onClick={() => window.scrollTo({top:0 , behavior: 'smooth'})}
                        className="flex gap-2 items-center">
                        <Image
                            className="h-[28px] w-auto lg:h-[40px]"
                            src={data.logo}
                            alt="logo"
                            width={140}
                            height={40}

                        />
                        <p className="lg:text-xl font-black whitespace-pre-wrap leading-none text-base">
                            {logoCaption}
                        </p>
                    </div>
                    <div className="flex">
                        <HeaderLink/>
                        {/*<button className="p-4 lg:hidden" onClick={() => setMenuOpen(true)}>*/}
                        {/*    <Image*/}
                        {/*        src={modalMenu}*/}
                        {/*        alt="menu"*/}
                        {/*        width={24}*/}
                        {/*        height={24}*/}
                        {/*    />*/}
                        {/*</button>*/}
                    </div>
                </div>
            </header>
            <MenuModal
                open={menuOpen}
                nav={nav}
                onClose={() => setMenuOpen(false)}
            />
        </>
    );
}

// type HeaderLinkProps = {
//     className?: string;
//     href: string;
//     active?: boolean;
// } & PropsWithChildren;

function HeaderLink() {
    return (
        <div className="flex">
            <Link to={"contacts"} smooth={true} duration={900} offset={-150} className="header_link">Contacts</Link>
        </div>
    );
}
