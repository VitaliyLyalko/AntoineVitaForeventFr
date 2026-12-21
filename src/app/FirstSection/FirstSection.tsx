'use client';

import React, {RefObject, useEffect} from 'react';
import s from './firstSection.module.scss';

import OneIcon from "@/app/_icons/OneIcon";
import IconTwo from "@/app/_icons/IconTwo";
import IconThree from "@/app/_icons/IconThree";
import Pause from "@/app/_icons/Pause";
import Play from "@/app/_icons/Play";
import NameOne from "@/app/_icons/NameOne";

interface FirstSectionProps {
    isPlaying: boolean;
    toggleAudio: () => void;
    audioRef?: RefObject<HTMLAudioElement>;
}

const FirstSection: React.FC<FirstSectionProps> = ({ isPlaying, toggleAudio, audioRef }) => {

    useEffect(() => {
        const elements = document.querySelectorAll(`.${s.man}, .${s.woman}, 
        .${s.date1}, .${s.date3}, .${s.date4}, .${s.title}, .${s.subtitle}, .${s.addressTitle},
        .${s.text3}`);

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

    // 🎵 Відновлення музики, якщо користувач повертається на вкладку
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                // Користувач повернувся — запускаємо музику
                if (audioRef?.current && audioRef.current.paused) {
                    audioRef.current.play().catch((e) =>
                        console.warn('Музику не вдалося відтворити після повернення:', e)
                    );
                }
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [audioRef]);

    // 🎵 Зупинка музики при натисканні на карту
    const handleMapClick = () => {
        if (audioRef?.current && !audioRef.current.paused) {
            audioRef.current.pause();
        }
    };

    return (
      <section className={s.all}>
        <div className={s.container}>
          <div className={s.icon1}>
            <NameOne />
          </div>

          <div className={s.blockOne}>
            <div className={s.music} onClick={toggleAudio}>
              {isPlaying ? <Pause /> : <Play />}
            </div>
            <p className={s.man}>Antoine</p>
            <p className={s.sum}>&</p>
            <p className={s.woman}>Vita</p>
            <p className={s.textOne}>Nous sommes heureux de vous annoncer notre mariage !</p>
            <p className={s.date1}>16</p>
            <div className={s.date2} />
            <p className={s.date3}>06</p>
            <div className={s.date2} />
            <p className={s.date4}>27</p>
          </div>

          <p className={s.title}>Chers invités !</p>
          <p className={s.text1}>Nous vous invitons à notre mariage !</p>
          <p className={s.text2}>
            Nous serions ravis de vous avoir à nos côtés en ce jour si spécial.
          </p>
          <p className={s.subtitle}>Juin 2027</p>

          <div className={s.calendar}>
            <div className={s.oneIcon}>
              <OneIcon />
            </div>
            <div className={s.iconTwo}>
              <IconTwo />
            </div>
          </div>

          <p className={s.text3}>
            – le jour où notre amour deviendra
            <br />
            une famille
          </p>
          <div className={s.iconThree}>
            <IconThree />
          </div>

          <p className={s.addressTitle}>Chateau Saint Laurent</p>
          <p className={s.text4}>1847 Rte de Noves, 84310 Morières-lès-Avignon, France</p>
          <div className={s.button}>
            <a
              href='https://maps.app.goo.gl/zBUNY4E7HxyuqqrKA'
              target='_blank'
              rel='noreferrer'
              onClick={handleMapClick}
            >
              voir sur la carte
            </a>
          </div>
          <div className={s.height} />
        </div>
      </section>
    );
};

export default FirstSection;
