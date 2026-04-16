"use client";

import ConfirmModal from "./ConfirmModal";
import GiftModal from "./GiftModal";
import Image from "next/image";
import localFont from "next/font/local";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  MapPin,
  Camera,
  HeartHandshake,
  Sparkles,
  Gift,
  Play,
  Pause,
} from "lucide-react";

const fuente = localFont({
  src: "../public/fonts/fuente.ttf",
});

// CAMBIÁ ESTA FECHA POR LA REAL
const eventDate = new Date("2026-07-02T21:00:00");

function useCountdown(targetDate: Date) {
  const calculateTimeLeft = () => {
    const difference = +targetDate - +new Date();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
}

function CountdownItem({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center justify-center">
      <span className="text-[26px] font-light leading-none tracking-tight text-[#6f6f73] sm:text-5xl md:text-7xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-2 text-[9px] uppercase tracking-[0.14em] text-[#8a8a8f] sm:mt-3 sm:text-xs md:text-sm">
        {label}
      </span>
    </div>
  );
}

function Separator() {
  return (
    <span className="hidden text-2xl font-light leading-none text-[#b0b0b6] sm:block md:text-5xl">
      :
    </span>
  );
}

function SectionTitle({
  icon,
  children,
  light = false,
}: {
  icon: ReactNode;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-full border shadow-sm md:mb-5 md:h-14 md:w-14 ${
          light
            ? "border-white/60 bg-white/15 backdrop-blur-sm"
            : "border-[#d9d9de] bg-white"
        }`}
      >
        {icon}
      </div>

      <h2
        className={`text-center text-lg font-light uppercase tracking-[0.22em] sm:text-2xl md:text-3xl md:tracking-[0.25em] ${
          light ? "text-white" : "text-[#6f6f73]"
        }`}
      >
        {children}
      </h2>
    </div>
  );
}

function SectionCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[24px] border border-[#ececf0] bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] md:rounded-[28px] md:p-8 ${className}`}
    >
      {children}
    </div>
  );
}

export default function Page() {
  const [entered, setEntered] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [openGiftModal, setOpenGiftModal] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const countdown = useCountdown(eventDate);

  const countdownItems = useMemo(
    () => [
      { value: countdown.days, label: "Días" },
      { value: countdown.hours, label: "Horas" },
      { value: countdown.minutes, label: "Minutos" },
      { value: countdown.seconds, label: "Segundos" },
    ],
    [countdown]
  );

  useEffect(() => {
    if (!entered || !audioRef.current) return;

    if (musicPlaying) {
      audioRef.current.play().catch(() => {
        setMusicPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [entered, musicPlaying]);

  const toggleMusic = () => {
    setMusicPlaying((prev) => !prev);
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-white text-[#7d7d82]">
      <audio ref={audioRef} loop preload="auto">
        <source src="/music/boda.mp3" type="audio/mpeg" />
      </audio>

      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.section
            key="intro"
            initial={{ opacity: 0.01 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative flex min-h-screen items-center justify-center bg-[#f8f8f8] px-6"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.95),rgba(248,248,248,1))]" />

            <motion.div
              initial={{ opacity: 0.01, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
            >
              <h1
                className={`${fuente.className} text-5xl leading-[1.05] tracking-[0.08em] text-[#6f6f73] sm:text-6xl md:text-7xl lg:text-[88px]`}
              >
                MIS 15 VICKY
              </h1>

              <p className="mt-6 max-w-2xl text-[11px] uppercase tracking-[0.18em] text-[#8a8a8f] sm:text-sm md:text-lg">
                Quiero compartir con vos una noche inolvidable
              </p>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={() => setEntered(true)}
                className="mt-10 border border-[#cfcfd6] bg-[#6f6f73] px-8 py-3 text-sm uppercase tracking-[0.1em] text-white transition hover:bg-[#5f5f63] sm:px-10 md:text-base"
              >
                Ingresar
              </motion.button>
            </motion.div>
          </motion.section>
        ) : (
          <motion.section
            key="card"
            initial={{ opacity: 0.01, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative min-h-screen bg-white"
          >
            <button
              onClick={toggleMusic}
              className="fixed right-3 top-3 z-50 flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-[#6f6f73] shadow-md backdrop-blur-sm transition hover:bg-white sm:right-4 sm:top-4 sm:px-4 sm:text-[11px]"
            >
              {musicPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>

            {/* HERO */}
            <section className="relative h-[56vh] min-h-[380px] w-full overflow-hidden bg-white sm:h-[60vh] md:h-[72vh]">
              <Image
                src="/images/hero-2.png"
                alt="Mis 15 Vicky"
                fill
                priority
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-black/18" />

              <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                <motion.div
                  initial={{ opacity: 0.01, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="max-w-4xl"
                >
                  <h1
                    className={`${fuente.className} mt-4 text-4xl leading-[1.15] text-white sm:text-5xl md:text-7xl`}
                  >
                    MIS 15 VICKY
                  </h1>

                  <p className="mt-5 text-[1px] uppercase tracking-[0.32em] text-white/85 sm:text-sm md:text-base md:tracking-[0.42em]">
                    02.07.2026
                  </p>
                </motion.div>
              </div>
            </section>

            {/* COUNTDOWN */}
            <section className="relative z-10 w-full bg-white py-14 text-center md:py-24">
              <div className="mx-auto max-w-6xl px-4">
                <div className="mx-auto max-w-5xl rounded-[28px] bg-white px-2 py-6 sm:px-4 md:px-6 md:py-8">
                  <div className="mx-auto mt-1 flex w-full items-center justify-between gap-1 sm:gap-4 md:gap-8">
                    {countdownItems.map((item, index) => (
                      <div
                        key={item.label}
                        className="flex min-w-0 flex-1 items-center justify-center gap-1 sm:gap-4 md:gap-8"
                      >
                        <CountdownItem value={item.value} label={item.label} />
                        {index < countdownItems.length - 1 ? <Separator /> : null}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* CUÁNDO - CON IMAGEN */}
            <motion.section
                initial={{ opacity: 0.01, y: 18 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true }}
  className="relative overflow-hidden py-16 md:py-20"
>
  <Image
    src="/images/secciones.png"
    alt="Fondo frase"
    fill
    className="object-cover object-center"
  />
  <div className="absolute inset-0 bg-[#7f98b6]/35" />

              <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <SectionTitle
                  light
                  icon={<MapPin size={22} className="text-white" />}
                >
                  Cuándo
                </SectionTitle>

                <div className="mx-auto mt-8 max-w-2xl rounded-[24px] border border-white/50 bg-white/12 px-6 py-8 backdrop-blur-sm md:mt-10 md:px-8 md:py-10">
                  <p className={`${fuente.className} text-2xl text-white md:text-4xl`}>
                    3 de abril de 2026
                  </p>

                  <p className="mt-4 text-xs uppercase tracking-[0.28em] text-white/90 md:text-sm">
                    21:00 hs
                  </p>
                </div>
              </div>
            </motion.section>

            {/* DÓNDE - BLANCO */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative bg-white py-16 md:py-20"
            >
              <div className="mx-auto max-w-4xl px-6 text-center">
                <SectionTitle
                  icon={<MapPin size={22} className="text-[#6f6f73]" />}
                >
                  Dónde
                </SectionTitle>

                <SectionCard className="mx-auto mt-8 max-w-2xl md:mt-10">
                  <p className={`${fuente.className} text-2xl text-[#6f6f73] md:text-4xl`}>
                    Salón Los Sueños
                  </p>

                  <p className="mt-4 text-sm text-[#8a8a8f] md:text-base">
                    Rosario, Santa Fe
                  </p>

                  <a
                    href="https://maps.google.com/?q=Salon+Los+Sueños+Rosario"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-block border border-[#cfcfd6] px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-[#6f6f73] transition hover:bg-[#6f6f73] hover:text-white md:text-xs"
                  >
                    Ver ubicación
                  </a>
                </SectionCard>
              </div>
            </motion.section>

            {/* FRASE - BLANCO */}
          {/* FRASE - CON IMAGEN */}
<motion.section
  initial={{ opacity: 0.01, y: 18 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true }}
  className="relative overflow-hidden py-16 md:py-20"
>
  <Image
    src="/images/secciones.png"
    alt="Fondo frase"
    fill
    className="object-cover object-center"
  />
  <div className="absolute inset-0 bg-[#7f98b6]/35" />

  <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
   

    
      
      <p className={`${fuente.className} text-xl leading-relaxed text-white md:text-3xl`}>
        "La vida está hecha de momentos…  
        y este es uno que quiero compartir con vos"
      </p>


  </div>
</motion.section>

          
           {/* GALERÍA - CARRUSEL */}
<motion.section
  initial={{ opacity: 0.01, y: 18 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true }}
  className="relative z-10 w-full bg-white py-14 md:py-16 overflow-hidden"
>
  

  {/* CARRUSEL */}
  <div className="mt-10 overflow-hidden">
    <motion.div
      className="flex gap-4 w-max"
      animate={{ x: ["0%", "-50%"] }}
      transition={{
        duration: 20,
        ease: "linear",
        repeat: Infinity,
      }}
    >
      {[...[
        "/images/yo-1.jpg",
        "/images/yo-2.jpg",
        "/images/yo-3.jpg",
        "/images/yo-4.jpg",
        "/images/yo-5.jpg",
        "/images/yo-6.jpg",
      ],
      ...[
        "/images/yo-1.jpg",
        "/images/yo-2.jpg",
        "/images/yo-3.jpg",
        "/images/yo-4.jpg",
        "/images/yo-5.jpg",
        "/images/yo-6.jpg",
      ]].map((src, index) => (
        <div
         key={index}
className="
  relative 
  w-[75vw] h-[95vw]   /* mobile */
  sm:w-[50vw] sm:h-[65vw]  /* tablet */
  md:w-[32vw] md:h-[44vw]  /* desktop (más grandes) */
  flex-shrink-0 
  overflow-hidden 
  rounded-2xl
"
        >
          <Image
            src={src}
            alt={`Foto ${index + 1}`}
            fill
            className="object-cover"
          />
        </div>
      ))}
    </motion.div>
  </div>
</motion.section>

            {/* CONFIRMAR ASISTENCIA - BLANCO */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative z-10 w-full bg-white py-14 md:py-16"
            >
              <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                <SectionTitle
                  icon={<HeartHandshake size={22} className="text-[#6f6f73]" />}
                >
                  Confirmar asistencia
                </SectionTitle>

                <SectionCard className="mx-auto mt-8 max-w-2xl md:mt-10">
                  <p className="mx-auto max-w-xl text-sm text-[#8a8a8f] md:text-base">
                    Por favor, confirmá tu asistencia antes del 20 de marzo de
                    2026.
                  </p>

                  <button
                    onClick={() => setOpenModal(true)}
                    className="mt-8 inline-block bg-[#6f6f73] px-8 py-3 text-sm uppercase tracking-[0.16em] text-white transition hover:bg-[#5f5f63]"
                  >
                    Confirmar
                  </button>
                </SectionCard>
              </div>

              <ConfirmModal
                open={openModal}
                onClose={() => setOpenModal(false)}
              />
            </motion.section>

            {/* DRESS CODE - CON IMAGEN */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true }}
  className="relative overflow-hidden py-16 md:py-20"
>
  <Image
    src="/images/secciones.png"
    alt="Fondo frase"
    fill
    className="object-cover object-center"
  />
  <div className="absolute inset-0 bg-[#7f98b6]/35" />
              <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
                <SectionTitle
                  light
                  icon={<Sparkles size={22} className="text-white" />}
                >
                  Dress Code
                </SectionTitle>

<div className="mx-auto mt-8 max-w-2xl rounded-[24px] border border-white/50 bg-white/12 px-6 py-8 backdrop-blur-sm md:mt-10 md:px-8 md:py-10">
  
  <p className="text-base font-light uppercase tracking-[0.08em] text-white md:text-3xl">
    Elegante
  </p>
                  <p className="mx-auto mt-4 max-w-xl text-sm text-white md:text-base">
                    Te invito a acompañarme con un look elegante para esta noche
                    tan especial.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* REGALO - BLANCO */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative z-10 w-full bg-white py-14 md:py-16"
            >
              <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                <SectionTitle
                  icon={<Gift size={22} className="text-[#6f6f73]" />}
                >
                  Regalo
                </SectionTitle>

                <SectionCard className="mt-8 md:mt-10">
                  <p className="mx-auto max-w-2xl text-sm text-[#8a8a8f] md:text-base">
                    Tu presencia será mi mejor regalo. Si además deseás hacerme
                    un obsequio, podés acompañarme con una colaboración.
                  </p>

                  <button
                    onClick={() => setOpenGiftModal(true)}
                    className="mt-8 inline-block border border-[#cfcfd6] px-6 py-3 text-sm uppercase tracking-[0.16em] text-[#6f6f73] transition hover:bg-[#6f6f73] hover:text-white"
                  >
                    Ver datos
                  </button>
                </SectionCard>
              </div>

              <GiftModal
                open={openGiftModal}
                onClose={() => setOpenGiftModal(false)}
              />
            </motion.section>

            {/* SUBIR FOTOS - CON IMAGEN */}
<motion.section
  initial={{ opacity: 0.01, y: 18 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true }}
  className="relative overflow-hidden py-16 md:py-20"
>
  <Image
    src="/images/secciones.png"
    alt="Fondo subir fotos"
    fill
    className="object-cover object-center"
  />
  <div className="absolute inset-0 bg-[#7f98b6]/35" />

  <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
    <SectionTitle
      light
      icon={<Camera size={22} className="text-white" />}
    >
      Compartí tus fotos
    </SectionTitle>

   <div className="mx-auto mt-8 max-w-2xl rounded-[24px] border border-white/50 bg-white/12 px-6 py-8 backdrop-blur-sm md:mt-10 md:px-8 md:py-10">
  
  <p className="mx-auto max-w-xl text-sm text-white/90 md:text-base">
    Ayudame a guardar los mejores momentos de la noche.  
    Subí tus fotos y videos acá.
  </p>

  <a
    href="https://drive.google.com/"
    target="_blank"
    rel="noreferrer"
    className="mt-8 inline-block border border-white px-8 py-3 text-sm uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-[#6f6f73]"
  >
    Subir fotos
  </a>

</div>
  </div>
</motion.section>

            {/* FOOTER */}
            <section className="relative z-10 bg-white px-6 pb-12 pt-6 text-center">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#9a9aa1] sm:text-xs md:tracking-[0.28em]">
                Mis 15 Vicky · 02.07.2026
              </p>
            </section>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}