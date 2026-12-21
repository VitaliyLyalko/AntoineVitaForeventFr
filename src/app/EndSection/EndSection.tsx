'use client'

import React, {RefObject, useEffect} from 'react';
import s from './endSection.module.scss'
import EndOne from "@/app/_icons/EndOne";

export interface IEndSection {
    date?: string;
    audioRef?: RefObject<HTMLAudioElement>;
}

const EndSection = ({date, audioRef}: IEndSection) => {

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

    useEffect(() => {
        // получаем элементы, содержащие компоненты даты
        const $days = document.querySelector('.timer__days');
        const $hours = document.querySelector('.timer__hours');
        const $minutes = document.querySelector('.timer__minutes');
        const $seconds = document.querySelector('.timer__seconds');
        // конечная дата, например 1 июля 2021
        if (!date) return;
        const deadline = new Date(date);
        // id таймера
        let timerId: any = null;
        // склонение числительных
        //@ts-ignore
        function declensionNum(num, words) {
            return words[
                num % 100 > 4 && num % 100 < 20 ? 2 : [2, 0, 1, 1, 1, 2][num % 10 < 5 ? num % 10 : 5]
                ];
        }

        // вычисляем разницу дат и устанавливаем оставшееся времени в качестве содержимого элементов
        function countdownTimer() {
            //@ts-ignore
            const diff = deadline - new Date();
            if (diff <= 0) {
                clearInterval(timerId);
            }
            const days = diff > 0 ? Math.floor(diff / 1000 / 60 / 60 / 24) : 0;
            const hours = diff > 0 ? Math.floor(diff / 1000 / 60 / 60) % 24 : 0;
            const minutes = diff > 0 ? Math.floor(diff / 1000 / 60) % 60 : 0;
            const seconds = diff > 0 ? Math.floor(diff / 1000) % 60 : 0;
            if ($days && $hours && $minutes && $seconds) {
                //@ts-ignore
                $days.textContent = days < 10 ? `0${days}` : days; //@ts-ignore
                $hours.textContent = hours < 10 ? `0${hours}` : hours; //@ts-ignore
                $minutes.textContent = minutes < 10 ? `0${minutes}` : minutes; //@ts-ignore
                $seconds.textContent = seconds < 10 ? `0${seconds}` : seconds; //@ts-ignore
                $days.dataset.title = declensionNum(days, ['jour', 'jours', 'jours']); //@ts-ignore
                $hours.dataset.title = declensionNum(hours, ['heure', 'heures', 'heures']); //@ts-ignore
                $minutes.dataset.title = declensionNum(minutes, ['minute', 'minutes', 'minutes']); //@ts-ignore
                $seconds.dataset.title = declensionNum(seconds, ['seconde', 'secondes', 'secondes']);
            }
        }

        // вызываем функцию countdownTimer
        countdownTimer();
        // вызываем функцию countdownTimer каждую секунду
        timerId = setInterval(countdownTimer, 1000);
    }, []);


    useEffect(() => {
        const elements = document.querySelectorAll(
          `.${s.text2}, .${s.text3}, .${s.text1}, .${s.text4}, .${s.text5}, .${s.text6}`
        );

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
        <img src='/images/end.webp' alt='end' className={s.icon1} />
        <div className={s.container}>
          <p className={s.text1}>
            Nous avons hâte de vous retrouver pour partager avec vous cette journée si importante
            pour nous !
          </p>
          <p className={s.text2}>Nous nous dirons « oui » dans...</p>
          <div className={s.content__time}>
            <div className={s.timer__items}>
              <div className={`${s.timer__item} timer__days`}>00</div>
              <div className={`${s.timer__item} timer__hours`}>00</div>
              <div className={`${s.timer__item} timer__minutes`}>00</div>
              <div className={`${s.timer__item} timer__seconds`}>00</div>
            </div>
          </div>
        </div>
        <div className={s.icon2}>
          <EndOne />
        </div>
        <p className={s.text3}>Avec amour,</p>
        <p className={s.text4}>Antoine et Vita</p>
        <p className={s.text5}>Votre présence nous est chère.</p>
        <p className={s.text6}>À très bientôt !</p>
      </section>
    );
};

export default EndSection;
