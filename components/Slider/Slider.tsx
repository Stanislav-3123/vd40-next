"use client";
import React from 'react';
// Import Swiper React components
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import {Pagination, Autoplay} from "swiper/modules";
import Image from "next/image";


export default function Slider() {
    return (
        <div className="lg:hidden flex flex-col lg:mt-0 mt-[120px] gap-8">
            <h3 className="text-white text-[32px] lg:text-[64px] font-normal ">Having a great time</h3>
            <Swiper
                pagination={{clickable: true}}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                slidesPerView={1}
                spaceBetween={30}
                loop={true}
                modules={[Pagination, Autoplay]}
                className="mySwiper"
            >
                <SwiperSlide>
                    <div className="flex flex-col gap-[23px]">
                        <Image className=" flex gap-2 w-80 h-[180px] rounded-[30px]"
                             src="/images/Rectangle 1.jpg"
                               width={1200}
                               height={1200}
                             alt="Image 1"/></div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="flex flex-col gap-[23px]">
                        <Image className=" flex gap-2 w-80 h-[180px] rounded-[30px]"
                             src="/images/Rectangle 2.jpg"
                               width={1200}
                               height={1200}
                             alt="Image 2"/></div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="flex flex-col gap-[23px]">
                        <Image className=" flex gap-2 w-80 h-[180px] rounded-[30px]"
                             src="/images/Rectangle 3.jpg"
                               width={1200}
                               height={1200}
                             alt="Image 3"/></div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="flex flex-col gap-[23px]">
                        <Image className=" flex gap-2 w-80 h-[180px] rounded-[30px]"
                             src="/images/Rectangle 4.jpg"
                               width={1200}
                               height={1200}
                             alt="Image 4"/></div>
                </SwiperSlide> <SwiperSlide>
                <div className="flex flex-col gap-[23px]">
                    <Image className=" flex gap-2 w-80 h-[180px] rounded-[30px]"
                         src="/images/Rectangle 5.jpg"
                           width={1200}
                           height={1200}
                         alt="Image 5"/></div>
            </SwiperSlide> <SwiperSlide>
                <div className="flex flex-col gap-[23px]">
                    <Image className=" flex gap-2 w-80 h-[180px] rounded-[30px]"
                         src="/images/Rectangle 6.jpg"
                           width={1200}
                           height={1200}
                         alt="Image 6"/></div>
            </SwiperSlide>

            </Swiper>
        </div>
    );
}


