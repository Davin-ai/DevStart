import React, { useEffect, useState } from 'react'
import './PreSellCourses.css'
import SectionHeader from '../SectionHeader/SectionHeader'
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';

import { Pagination } from 'swiper/modules';
import CourseBox from '../CourseBox/CourseBox';


export default function PreSellCourses() {

    const [preSells, setPreSells] = useState([])

    useEffect(() => {
        fetch(`http://localhost:4000/v1/courses/presell`).then((res) => res.json()).then((result) => {
            console.log(result)
            setPreSells(result)
        })
    }, [])

    return (
        <div className="popular">
            <div className="container">
                <SectionHeader
                    title='دوره های در حال پیش فروش'
                    desc="متن تستی برای توضیحات دوره های پیش فروش"
                />
                <div className="courses-content">
                    <div className="container">
                        <div className="row">
                            <Swiper
                                slidesPerView={3}
                                spaceBetween={30}
                                pagination={{
                                    clickable: true,
                                }}
                                modules={[Pagination]}
                                className="mySwiper"
                                loop={true}
                            >
                                {
                                    preSells.map((data) => (
                                        <SwiperSlide style={{paddingBottom: '5rem'}}>
                                            <CourseBox {...data} isSlider= {true}/>
                                        </SwiperSlide>
                                    ))
                                }

                            </Swiper>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}
