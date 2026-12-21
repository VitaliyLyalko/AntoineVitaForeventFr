'use client';

import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { IImageSwipers } from '@/commonUI/ImageSwipers/type';
import s from './imageSwipers.module.scss';

const ImageSwipers = ({ images }: IImageSwipers) => {
  const [spaceBetween, setSpaceBetween] = useState(0);
  useEffect(() => {
    const resizable = () => {
      setSpaceBetween(Math.ceil(window.innerWidth * (14 / 375)));
    };
    resizable();
    window.addEventListener('resize', resizable);
    window.addEventListener('orientationchange', resizable);
  }, []);
  return (
    <div className={s.wrapper}>
      <div className={s.mainSlider}>
        <Swiper initialSlide={1} spaceBetween={spaceBetween} slidesPerView={1}>
          {images.map((image) => (
            <SwiperSlide key={image.id}>
              <img src={image.src} alt={image.alt} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ImageSwipers;
