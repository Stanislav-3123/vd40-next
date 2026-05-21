"use client";
import React from 'react';
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import {Pagination, Autoplay} from "swiper/modules";
import Image from "next/image";
import image1 from '../../assets/Photo/gt-1.jpg'
import image2 from '../../assets/Photo/gt-2.jpg'
import image3 from '../../assets/Photo/gt-3.jpg'
import image4 from '../../assets/Photo/gt-4.jpg'
import image5 from '../../assets/Photo/gt-5.jpg'
import image6 from '../../assets/Photo/gt-6.jpg'


export default function SliderDT() {
    return (
        <div className="hidden lg:flex flex-col lg:mt-0 mt-[120px] gap-8">
            <h3 className="text-white text-[32px] lg:text-[64px] font-normal ">Having a great time</h3>
            <Swiper
                pagination={{clickable: true}}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                slidesPerView={3}
                spaceBetween={30}
                loop={true}
                modules={[Pagination, Autoplay]}
                className="mySwiper"
            >
                <SwiperSlide>
                    <div className="flex flex-col gap-8">
                        <Image className="flex gap-[23px] w-[480px] h-[312px] rounded-[30px]"
                               src={image1}
                               alt="Image 1"/></div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="flex flex-col gap-8">
                        <Image className="flex gap-[23px] w-[480px] h-[312px] rounded-[30px]"
                               src={image2}
                               alt="Image 2"/></div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="flex flex-col gap-8">
                        <Image className="flex gap-[23px] w-[480px] h-[312px] rounded-[30px]"
                               src={image3}
                               alt="Image 3"/></div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="flex flex-col gap-8">
                        <Image className="flex gap-[23px] w-[480px] h-[312px] rounded-[30px]"
                               src={image4}
                               alt="Image 4"/></div>
                </SwiperSlide> <SwiperSlide>
                <div className="flex flex-col gap-8">
                    <Image className="flex gap-[23px] w-[480px] h-[312px] rounded-[30px]"
                           src={image5}
                           alt="Image 5"/></div>
            </SwiperSlide> <SwiperSlide>
                <div className="flex flex-col gap-8">
                    <Image className="flex gap-[23px] w-[480px] h-[312px] rounded-[30px]"
                           src={image6}
                           alt="Image 6"/></div>
            </SwiperSlide>

            </Swiper>
        </div>
    );
}


