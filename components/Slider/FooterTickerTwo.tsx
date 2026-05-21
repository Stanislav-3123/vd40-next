"use client"
import Image from "next/image";
import React, {useState} from 'react';
import {motion} from 'framer-motion';
import client12 from '../../assets/Icons/cpabro.svg'
import client13 from '../../assets/Icons/champion_dark.svg'
import client14 from '../../assets/Icons/bons_dark.svg'
import client15 from '../../assets/Icons/mostbet.svg'
import client16 from '../../assets/Icons/rocketplay.svg'
import client17 from '../../assets/Icons/braz.svg'
import client18 from '../../assets/Icons/brucebet.svg'
import client19 from '../../assets/Icons/roku.svg'
import client20 from '../../assets/Icons/betobet.svg'
import client21 from '../../assets/Icons/letitcash.svg'
import client22 from '../../assets/Icons/profitov_dark.svg'

const ClientsTicker = () => {

    const [position, setPosition] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);

    const handleMouseDown = (e: any) => {
        setIsDragging(true);
        setStartX(e.clientX - position);
    };

    const handleMouseMove = (e: any) => {
        if (!isDragging) return;
        setPosition(e.clientX - startX);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };
    return (
        <div className="relative flex w-[4000px] animate-marquee-footer lg:h-12 h-8"
             onMouseMove={handleMouseMove}
             onMouseUp={handleMouseUp}>
            <motion.div
                onMouseDown={handleMouseDown}
                className="absolute w-full h-8 flex transform select-none -translate-y-1/2 lg:h-12 gap-8  cursor-grab mx-auto"
                style={{left: `${position}px`}}
                drag="x"
                dragConstraints={{left: -1500, right: 1500}}>
                <Image
                    className='w-[117.85px] pointer-events-none lg:w-40 h-8 lg:h-12'
                    src={client12}
                    alt="cra_bro"/>
                <Image
                    className='w-[97.39px] pointer-events-none lg:w-[146.09px] h-8 lg:h-12'
                    src={client13}
                    alt="champion"/>
                <Image
                    className='w-[72.42px] pointer-events-none lg:w-[108.63px] h-8 lg:h-12'
                    src={client14}
                    alt="bons"/>
                <Image
                    className='w-[150.86px] pointer-events-none lg:w-[226.29px] h-8 lg:h-12'
                    src={client15}
                    alt="mostbet"/>
                <Image
                    className='w-[123.20px] pointer-events-none lg:w-[184.80px] h-8 lg:h-12'
                    src={client16}
                    alt="roket_play"/>
                <Image
                    className='w-[66.13px] pointer-events-none lg:w-[122.56px] h-8 lg:h-12'
                    src={client17}
                    alt="braz"/>
                <Image
                    className='w-w-[44.36px] pointer-events-none lg:w-[66.55px] h-8 lg:h-12'
                    src={client18}
                    alt="bruce"/>
                <Image
                    className='w-[47.63px] pointer-events-none lg:w-[71.44px] h-8 lg:h-12'
                    src={client19}
                    alt="roku"/>
                <Image
                    className='w-[101.50px] pointer-events-none lg:w-[152.25px] h-8 lg:h-12'
                    src={client20}
                    alt="betToBet"/>
                <Image
                    className='w-[115.64px] pointer-events-none lg:w-[173.45px] h-8 lg:h-12'
                    src={client21}
                    alt="letItCash"/>
                <Image
                    className='w-[139.20px] pointer-events-none lg:w-[208.80px] h-8 lg:h-12'
                    src={client22}
                    alt="profitov"/>
                <Image
                    className='w-[117.85px] pointer-events-none lg:w-40 h-8 lg:h-12'
                    src={client12}
                    alt="cra_bro"/>
                <Image
                    className='w-[97.39px] pointer-events-none lg:w-[146.09px] h-8 lg:h-12'
                    src={client13}
                    alt="champion"/>
                <Image
                    className='w-[72.42px] pointer-events-none lg:w-[108.63px] h-8 lg:h-12'
                    src={client14}
                    alt="bons"/>
                <Image
                    className='w-[150.86px]  pointer-events-none lg:w-[226.29px] h-8 lg:h-12'
                    src={client15}
                    alt="mostbet"/>
                <Image
                    className='w-[123.20px] pointer-events-none lg:w-[184.80px] h-8 lg:h-12'
                    src={client16}
                    alt="roket_play"/>
                <Image
                    className='w-[66.13px] pointer-events-none lg:w-[122.56px] h-8 lg:h-12'
                    src={client17}
                    alt="braz"/>
                <Image
                    className='w-w-[44.36px] pointer-events-none lg:w-[66.55px] h-8 lg:h-12'
                    src={client18}
                    alt="bruce"/>
                <Image
                    className='w-[47.63px] pointer-events-none lg:w-[71.44px] h-8 lg:h-12'
                    src={client19}
                    alt="roku"/>
                <Image
                    className='w-[101.50px] pointer-events-none lg:w-[152.25px] h-8 lg:h-12'
                    src={client20}
                    alt="betToBet"/>
                <Image
                    className='w-[115.64px] pointer-events-none lg:w-[173.45px] h-8 lg:h-12'
                    src={client21}
                    alt="letItCash"/>
                <Image
                    className='w-[139.20px] pointer-events-none lg:w-[208.80px] h-8 lg:h-12'
                    src={client22}
                    alt="profitov"/>
                {/*<Image*/}
                {/*    className='w-[117.85px] pointer-events-none lg:w-40 h-8 lg:h-12'*/}
                {/*    src={client12}*/}
                {/*    alt="cra_bro"/>*/}
                {/*<Image*/}
                {/*    className='w-[97.39px] pointer-events-none lg:w-[146.09px] h-8 lg:h-12'*/}
                {/*    src={client13}*/}
                {/*    alt="champion"/>*/}
                {/*<Image*/}
                {/*    className='w-[72.42px] pointer-events-none lg:w-[108.63px] h-8 lg:h-12'*/}
                {/*    src={client14}*/}
                {/*    alt="bons"/>*/}
                {/*<Image*/}
                {/*    className='w-[150.86px] pointer-events-none lg:w-[226.29px] h-8 lg:h-12'*/}
                {/*    src={client15}*/}
                {/*    alt="mostbet"/>*/}
                {/*<Image*/}
                {/*    className='w-[123.20px] pointer-events-none lg:w-[184.80px] h-8 lg:h-12'*/}
                {/*    src={client16}*/}
                {/*    alt="roket_play"/>*/}
                {/*<Image*/}
                {/*    className='w-[66.13px] pointer-events-none lg:w-[122.56px] h-8 lg:h-12'*/}
                {/*    src={client17}*/}
                {/*    alt="braz"/>*/}
                {/*<Image*/}
                {/*    className='w-w-[44.36px] pointer-events-none lg:w-[66.55px] h-8 lg:h-12'*/}
                {/*    src={client18}*/}
                {/*    alt="bruce"/>*/}
                {/*<Image*/}
                {/*    className='w-[47.63px] pointer-events-none lg:w-[71.44px] h-8 lg:h-12'*/}
                {/*    src={client19}*/}
                {/*    alt="roku"/>*/}
                {/*<Image*/}
                {/*    className='w-[101.50px] pointer-events-none lg:w-[152.25px] h-8 lg:h-12'*/}
                {/*    src={client20}*/}
                {/*    alt="betToBet"/>*/}
                {/*<Image*/}
                {/*    className='w-[115.64px] pointer-events-none lg:w-[173.45px] h-8 lg:h-12'*/}
                {/*    src={client21}*/}
                {/*    alt="letItCash"/>*/}
                {/*<Image*/}
                {/*    className='w-[139.20px] pointer-events-none lg:w-[208.80px] h-8 lg:h-12'*/}
                {/*    src={client22}*/}
                {/*    alt="profitov"/>*/}
            </motion.div>
        </div>
    );
};

export default ClientsTicker;