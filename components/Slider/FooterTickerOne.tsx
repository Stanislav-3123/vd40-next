"use client"
import Image from "next/image";
import React, {useState} from 'react';
import client1 from '../../assets/Icons/chillipartners_dark.svg'
import client2 from '../../assets/Icons/glory.svg'
import client3 from '../../assets/Icons/1win.svg'
import client4 from '../../assets/Icons/Betmen Affiliates.svg'
import client5 from '../../assets/Icons/pin-up.svg'
import client6 from '../../assets/Icons/b52partners.svg'
import client7 from '../../assets/Icons/mr.bet.svg'
import client8 from '../../assets/Icons/gosupartners.svg'
import client9 from '../../assets/Icons/advertise.svg'
import client10 from '../../assets/Icons/biamo.svg'
import client11 from '../../assets/Icons/v.partners.svg'
import {motion} from 'framer-motion';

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
                    className='w-[53.82px] pointer-events-none h-8 lg:h-12 lg:w-[80.73px]'
                    src={client1}
                    alt="Chilli"/>
                <Image
                    className='w-[72.53px] pointer-events-none lg:w-[108.80px] h-8 lg:h-12'
                    src={client2}
                    alt="glory"/>
                <Image
                    className='w-[60.74px] pointer-events-none lg:w-[91.12px] h-8 lg:h-12'
                    src={client3}
                    alt="1win"/>
                <Image
                    className='w-[88.12px] pointer-events-none lg:w-[132.17px] h-8 lg:h-12'
                    src={client4}
                    alt="betman"/>
                <Image
                    className='w-[68.57px] pointer-events-none lg:w-[102.86px] h-8 lg:h-12'
                    src={client5}
                    alt="pin_up"/>
                <Image
                    className='w-[131.06px] pointer-events-none lg:w-[196.59px] h-8 lg:h-12'
                    src={client6}
                    alt="B52"/>
                <Image
                    className='w-[73.37px] pointer-events-none lg:w-[110.06px] h-8 lg:h-12'
                    src={client7}
                    alt="Mr_bet"/>
                <Image
                    className='w-[118.21px] pointer-events-none lg:w-[177.32px] h-8 lg:h-12'
                    src={client8}
                    alt="gosuparents"/>
                <Image
                    className='w-[117.85px] pointer-events-none lg:w-[176.77px] h-8 lg:h-12'
                    src={client9}
                    alt="advertise"/>
                <Image
                    className='w-[118.52px] pointer-events-none lg:w-[177.78px] h-8 lg:h-12'
                    src={client10}
                    alt="biamo"/> <Image
                className='w-[126px] pointer-events-none lg:w-[189px] h-8 lg:h-12'
                src={client11}
                alt="v.parents"/>
                <Image
                    className='w-[53.82px] pointer-events-none h-8 lg:h-12 lg:w-[80.73px]'
                    src={client1}
                    alt="Chilli"/>
                <Image
                    className='w-[72.53px] pointer-events-none lg:w-[108.80px] h-8 lg:h-12'
                    src={client2}
                    alt="glory"/>
                <Image
                    className='w-[60.74px] pointer-events-none lg:w-[91.12px] h-8 lg:h-12'
                    src={client3}
                    alt="1win"/>
                <Image
                    className='w-[88.12px] pointer-events-none lg:w-[132.17px] h-8 lg:h-12'
                    src={client4}
                    alt="betman"/>
                <Image
                    className='w-[68.57px] pointer-events-none lg:w-[102.86px] h-8 lg:h-12'
                    src={client5}
                    alt="pin_up"/>
                <Image
                    className='w-[131.06px] pointer-events-none lg:w-[196.59px] h-8 lg:h-12'
                    src={client6}
                    alt="B52"/>
                <Image
                    className='w-[73.37px] pointer-events-none lg:w-[110.06px] h-8 lg:h-12'
                    src={client7}
                    alt="Mr_bet"/>
                <Image
                    className='w-[118.21px] pointer-events-none lg:w-[177.32px] h-8 lg:h-12'
                    src={client8}
                    alt="gosuparents"/>
                <Image
                    className='w-[117.85px] pointer-events-none lg:w-[176.77px] h-8 lg:h-12'
                    src={client9}
                    alt="advertise"/>
                <Image
                    className='w-[118.52px] pointer-events-none lg:w-[177.78px] h-8 lg:h-12'
                    src={client10}
                    alt="biamo"/> <Image
                className='w-[126px] pointer-events-none lg:w-[189px] h-8 lg:h-12'
                src={client11}
                alt="v.parents"/>
                {/*<Image*/}
                {/*    className='w-[53.82px] pointer-events-none h-8 lg:h-12 lg:w-[80.73px]'*/}
                {/*    src={client1}*/}
                {/*    alt="Chilli"/>*/}
                {/*<Image*/}
                {/*    className='w-[72.53px] lg:w-[108.80px] h-8 lg:h-12'*/}
                {/*    src={client2}*/}
                {/*    alt="glory"/>*/}
                {/*<Image*/}
                {/*    className='w-[60.74px] lg:w-[91.12px] h-8 lg:h-12'*/}
                {/*    src={client3}*/}
                {/*    alt="1win"/>*/}
                {/*<Image*/}
                {/*    className='w-[88.12px] lg:w-[132.17px] h-8 lg:h-12'*/}
                {/*    src={client4}*/}
                {/*    alt="betman"/>*/}
                {/*<Image*/}
                {/*    className='w-[68.57px] lg:w-[102.86px] h-8 lg:h-12'*/}
                {/*    src={client5}*/}
                {/*    alt="pin_up"/>*/}
                {/*<Image*/}
                {/*    className='w-[131.06px] lg:w-[196.59px] h-8 lg:h-12'*/}
                {/*    src={client6}*/}
                {/*    alt="B52"/>*/}
                {/*<Image*/}
                {/*    className='w-[73.37px] lg:w-[110.06px] h-8 lg:h-12'*/}
                {/*    src={client7}*/}
                {/*    alt="Mr_bet"/>*/}
                {/*<Image*/}
                {/*    className='w-[118.21px] lg:w-[177.32px] h-8 lg:h-12'*/}
                {/*    src={client8}*/}
                {/*    alt="gosuparents"/>*/}
                {/*<Image*/}
                {/*    className='w-[117.85px] lg:w-[176.77px] h-8 lg:h-12'*/}
                {/*    src={client9}*/}
                {/*    alt="advertise"/>*/}
                {/*<Image*/}
                {/*    className='w-[118.52px] lg:w-[177.78px] h-8 lg:h-12'*/}
                {/*    src={client10}*/}
                {/*    alt="biamo"/> <Image*/}
                {/*className='w-[126px] lg:w-[189px] h-8 lg:h-12'*/}
                {/*src={client11}*/}
                {/*alt="v.parents"/>*/}
            </motion.div>
        </div>
    );
};

export default ClientsTicker;