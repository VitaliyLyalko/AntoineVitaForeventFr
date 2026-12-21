'use client'

import React, {useEffect} from 'react';
import s from "./timingSection.module.scss";
import TimingOne from "@/app/_icons/TimingOne";
import TimingTwo from "@/app/_icons/TimingTwo";
import TimingThree from "@/app/_icons/TimingThree";
import TimingFour from "@/app/_icons/TimingFour";
import TimingFive from "@/app/_icons/TimingFive";
import TimingIcon from "@/app/_icons/TimingIcon";
import TimingZero from '@/app/_icons/TimingZero';

const TimingSection = () => {

    useEffect(() => {
        const elements = document.querySelectorAll(`.${s.title}, .${s.icon1}, 
        .${s.one}, .${s.two}, .${s.icon2}, .${s.icon0}, .${s.icon3}, .${s.icon4},
        .${s.icon5}`);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(s.visible);
                    } else {
                        entry.target.classList.remove(s.visible);
                    }
                });
            },
            {
                threshold: 0.2,
            }
        );

        elements.forEach((el) => observer.observe(el));

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
      <section className={s.all}>
        <div className={s.container}>
          <p className={s.title}>Programme</p>
          <div className={s.b0}>
            <div className={s.icon0}>
              <TimingZero />
            </div>
            <p className={s.one}>Accueil</p>
            <p className={s.two}>16h30</p>
          </div>
          <div className={s.b2}>
            <div className={s.icon2}>
              <TimingTwo />
            </div>
            <p className={s.one}>Cérémonie</p>
            <p className={s.two}>17h00</p>
          </div>
          <div className={s.b1}>
            <div className={s.icon1}>
              <TimingOne />
            </div>
            <p className={s.one}>Cocktail</p>
            <p className={s.two}>17h30</p>
          </div>
          <div className={s.b3}>
            <div className={s.icon3}>
              <TimingThree />
            </div>
            <p className={s.one}>Dîner</p>
            <p className={s.two}>19h00</p>
          </div>
          <div className={s.b4}>
            <div className={s.icon4}>
              <TimingFour />
            </div>
            <p className={s.one}>Gâteau</p>
            <p className={s.two}>21h00</p>
          </div>
          <div className={s.b5}>
            <div className={s.icon5}>
              <TimingFive />
            </div>
            <p className={s.one}>Soirée DJ</p>
            <p className={s.two}>22h00</p>
          </div>
          <div className={s.t1}>
            <TimingIcon />
          </div>
          <p className={s.t2}>
            «Cette histoire n’a pas de fin.
            <br />
            Car le véritable amour est éternel…»
          </p>
        </div>
      </section>
    );
};

export default TimingSection;