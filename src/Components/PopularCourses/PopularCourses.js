import React, { useEffect, useState } from 'react'
import './PopularCourses.css'
import SectionHeader from '../SectionHeader/SectionHeader'

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';

import { Pagination } from 'swiper/modules';
import CourseBox from '../CourseBox/CourseBox';


export default function PopularCourses() {

     const [populars, setPopulars] = useState([])
    
        useEffect(() => {
            fetch(`http://localhost:4000/v1/courses/popular`).then((res) => res.json()).then((result) => {
                console.log(result)
                setPopulars(result)
            })
        }, [])

    return (
        <div className="popular">
            <div className="container">
                <SectionHeader
                    title='محبوب ترین دوره ها'
                    desc='دوره های محبوب براساس اامتیاز دانشجوها'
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
                                    populars.map((data) => (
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
