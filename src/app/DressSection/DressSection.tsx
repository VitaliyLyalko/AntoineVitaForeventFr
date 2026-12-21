'use client';

import React, { useEffect, RefObject } from 'react';
import s from './dressSection.module.scss';
import DressIcon from "@/app/_icons/DressIcon";

interface DressSectionProps {
    audioRef?: RefObject<HTMLAudioElement>;
}

const DressSection: React.FC<DressSectionProps> = ({ audioRef }) => {

    useEffect(() => {
        const elements =
          document.querySelectorAll(`.${s.title}, .${s.c3}, .${s.c4}, .${s.c1}, .${s.c2}, 
.${s.cl1}, .${s.cl2}, .${s.cl3}, .${s.cl4}, .${s.cl5}, .${s.cl6}, .${s.cl41}, .${s.cl51}, .${s.cl61}, .${s.text6}, .${s.text7}, .${s.text13}, .${s.number1}, .${s.one1}, .${s.two1}`);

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

    useEffect(() => {
        const scriptSrc = 'https://tally.so/widgets/embed.js';

        const loadTally = () => {
            // @ts-ignore
            if (window.Tally) {
                // @ts-ignore
                window.Tally.loadEmbeds();
            }
        };

        if (!document.querySelector(`script[src="${scriptSrc}"]`)) {
            const script = document.createElement('script');
            script.src = scriptSrc;
            script.async = true;
            script.onload = loadTally;
            document.body.appendChild(script);
        } else {
            loadTally();
        }
    }, []);

    return (
      <section className={s.all}>
        <div className={s.container}>
          <p className={s.title}>Dress code</p>
          <p className={s.one}>
            Nous vous serions reconnaissants de choisir des tenues en harmonie avec le style et la
            palette de couleurs de notre mariage
          </p>
          <p className={s.text1}>Pour les femmes :</p>
          <div className={s.colors}>
            <img src='/images/av1.webp' alt='oct1' className={s.c1} />
            <img src='/images/av2.webp' alt='oct2' className={s.c2} />
            <img src='/images/av3.webp' alt='oct3' className={s.c3} />
            <img src='/images/av4.webp' alt='oct4' className={s.c4} />
          </div>

          <div className={s.colors}>
            <img src='/images/av5.webp' alt='oct5' className={s.c1} />
            <img src='/images/av6.webp' alt='oct6' className={s.c2} />
            <img src='/images/av7.webp' alt='oct7' className={s.c3} />
            <img src='/images/av8.webp' alt='oct8' className={s.c4} />
          </div>

          <p className={s.text2}>
            Robes de soirée ou de cocktail dans les teintes proposées. Les corsets élégants, les
            jupes et les tailleurs sont également les bienvenus
          </p>

          <p className={s.text3}>Pour les hommes :</p>
          <div className={s.colors1}>
            <img src='/images/av9.webp' alt='oct11' className={s.c1} />
            <img src='/images/av10.webp' alt='oct21' className={s.c2} />
            <img src='/images/av11.webp' alt='oct31' className={s.c3} />
          </div>

          <div className={s.colors1}>
            <img src='/images/av12.webp' alt='oct51' className={s.c1} />
            <img src='/images/av13.webp' alt='oct61' className={s.c2} />
            <img src='/images/av14.webp' alt='oct71' className={s.c3} />
          </div>
          <p className={s.text4}>
            Costumes dans les teintes proposées, accompagnés de chemises ou de polos de couleur
            claire
          </p>

          <p className={s.text5}>Idées de tenues</p>
          <div className={s.cardBlock}>
            <img src='/images/avv1.webp' alt='cl1' className={s.cl1} />
            <img src='/images/avv2.webp' alt='cl2' className={s.cl2} />
            <img src='/images/avv3.webp' alt='cl3' className={s.cl3} />
            <img src='/images/avv4.webp' alt='cl4' className={s.cl4} />
            <img src='/images/avv5.webp' alt='cl5' className={s.cl5} />
            <img src='/images/avv6.webp' alt='cl6' className={s.cl6} />
          </div>
          <div className={s.cardBlock1}>
            <img src='/images/avv7.webp' alt='cl41' className={s.cl41} />
            <img src='/images/avv8.webp' alt='cl51' className={s.cl51} />
            <img src='/images/avv9.webp' alt='cl61' className={s.cl61} />
          </div>

          <div className={s.icon}>
            <DressIcon />
          </div>

          <p className={s.text6}>Détails</p>
          <p className={s.text12}>
            Merci de remplir ce formulaire afin de nous aider à organiser au mieux notre mariage et
            à rendre cette journée encore plus agréable pour tous
          </p>

          <div className={s.f1}>
            <div className={s.formBlock}>
              <iframe
                src='https://tally.so/embed/2jk7Vp?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1'
                loading='eager'
                width='100%'
                // height="658"
                frameBorder='0'
                marginHeight={0}
                marginWidth={0}
                title='Guest form'
                className={s.tallyForm}
              />
            </div>
          </div>

          <div className={s.height} />
        </div>
      </section>
    );
};

export default DressSection;
