'use client';

import React, { useState, useRef, useEffect } from 'react';
import s from './maneSection.module.scss';
import FirstSection from "@/app/FirstSection/FirstSection";
import DressSection from "@/app/DressSection/DressSection";
import EndSection from "@/app/EndSection/EndSection";
import TimingSection from "@/app/TimingSection/TimingSection";

const ManeSection: React.FC = () => {
    const [hideAll, setHideAll] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    const handleButtonClick = () => {
        setHideAll(true);
        if (audioRef.current) {
            audioRef.current.play().then(() => setIsPlaying(true))
                .catch((err) => console.warn('Не вдалося відтворити музику:', err));
        }
    };

    const toggleAudio = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (audio.paused) {
            audio.play().then(() => setIsPlaying(true));
        } else {
            audio.pause();
            setIsPlaying(false);
        }
    };

    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                if (audioRef.current?.paused) {
                    audioRef.current.play().catch((e) =>
                        console.warn('Музику не вдалося відтворити після повернення:', e)
                    );
                }
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, []);

    return (
      <section>
        <audio ref={audioRef} src='/music/EdSheeranPerfect.mp3' preload='auto' loop />

        <div className={`${s.all} ${hideAll ? s.allHidden : ''}`}>
          <div className={`${s.one} ${hideAll ? s.oneHidden : ''}`}>
            <div className={s.text}>
              <p className={s.text1}>
                Vous
                <br />
                êtes invités
              </p>
              <p className={s.text3}>à notre mariage</p>
            </div>
            <button onClick={handleButtonClick}>
              <img src='/images/AntoniB.webp' alt='N10' className={s.p1} />
            </button>
            <p className={s.text2}>
              Cette journée est spéciale pour nous, et nous souhaitons la partager avec ceux qui
              nous sont chers.
            </p>
          </div>

          <img
            src='/images/OctC1.webp'
            alt='N11'
            className={`${s.p2} ${hideAll ? s.p2Hidden : ''}`}
          />
          <img
            src='/images/OctC2.webp'
            alt='N12'
            className={`${s.p3} ${hideAll ? s.p3Hidden : ''}`}
          />
        </div>

        <div className={`${s.two} ${hideAll ? s.twoHidden : ''}`}>
          <FirstSection isPlaying={isPlaying} toggleAudio={toggleAudio} audioRef={audioRef} />
          <TimingSection />
          <DressSection audioRef={audioRef} />
          <EndSection date={'2027-06-16T16:30:00'} audioRef={audioRef} />
        </div>
      </section>
    );
};

export default ManeSection;
