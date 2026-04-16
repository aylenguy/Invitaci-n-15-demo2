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
  Brain,
} from "lucide-react";

const fuente = localFont({
  src: "../public/fonts/fuente.ttf",
});

const eventDate = new Date(2026, 6, 2, 21, 0, 0);
const PINK = "#d88fa0";
const PINK_DARK = "#b76e79";
const PINK_TEXT = "#b98a93";
const LIGHT_BG = "#fffafa";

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
      <span className="text-[26px] font-light leading-none tracking-tight text-[#b76e79] sm:text-5xl md:text-7xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-2 text-[9px] uppercase tracking-[0.14em] text-[#c38a93] sm:mt-3 sm:text-xs md:text-sm">
        {label}
      </span>
    </div>
  );
}

function Separator() {
  return (
    <span className="hidden text-2xl font-light leading-none text-[#d7b2b8] sm:block md:text-5xl">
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
            : "border-[#f0d8dd] bg-white"
        }`}
      >
        {icon}
      </div>

      <h2
        className={`text-center text-lg font-light uppercase tracking-[0.22em] sm:text-2xl md:text-3xl md:tracking-[0.25em] ${
          light ? "text-white" : "text-[#b76e79]"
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
      className={`rounded-[24px] border border-[#f4e3e7] bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] md:rounded-[28px] md:p-8 ${className}`}
    >
      {children}
    </div>
  );
}

function TriviaCard({
  question,
  options,
  correctIndex,
}: {
  question: string;
  options: string[];
  correctIndex: number;
}) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="rounded-[22px] border border-[#f2dbe0] bg-white p-5 text-left shadow-[0_8px_24px_rgba(0,0,0,0.04)] md:p-6">
      <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#c38a93]">
        Pregunta
      </p>

      <h3 className="mt-3 text-base leading-relaxed text-[#8f6670] md:text-lg">
        {question}
      </h3>

      <div className="mt-5 grid gap-3">
        {options.map((option, index) => {
          const isSelected = selected === index;
          const isCorrect = selected !== null && index === correctIndex;
          const isWrong = isSelected && index !== correctIndex;

          return (
            <button
              key={option}
              onClick={() => setSelected(index)}
              className={`rounded-xl border px-4 py-3 text-left text-sm transition md:text-base ${
                isCorrect
                  ? "border-[#d7a0aa] bg-[#fff1f4] text-[#a85f6c]"
                  : isWrong
                  ? "border-[#e8c3ca] bg-[#fff7f8] text-[#b9737f]"
                  : "border-[#f1dde1] bg-white text-[#8f6670] hover:bg-[#fff7f8]"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <p className="mt-4 text-sm text-[#b07b85]">
          {selected === correctIndex ? "¡Correcto!" : "Casi. Probá de nuevo."}
        </p>
      )}
    </div>
  );
}

function TriviaSection() {
  const [started, setStarted] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!started ? (
        <motion.div
          key="trivia-intro"
          initial={{ opacity: 0.01, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto flex max-w-3xl flex-col items-center justify-center text-center"
        >
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-white/15 backdrop-blur-sm">
            <Brain size={28} className="text-white" />
          </div>

          <h2 className="text-2xl font-light uppercase tracking-[0.18em] text-white md:text-4xl">
            ¿Cuánto me conoces?
          </h2>

          <p className="mt-4 text-sm uppercase tracking-[0.18em] text-white/90 md:text-base">
            Juguemos un poco
          </p>

          <button
            onClick={() => setStarted(true)}
            className="mt-8 bg-white px-8 py-3 text-sm uppercase tracking-[0.14em] text-[#b76e79] transition hover:bg-[#ffeef2]"
          >
            Iniciar trivia
          </button>
        </motion.div>
      ) : (
        <motion.div
          key="trivia-questions"
          initial={{ opacity: 0.01, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div className="mb-10 text-center">
            <SectionTitle
              icon={<Brain size={22} className="text-white" />}
              light
            >
              Trivia
            </SectionTitle>

            <p className="mx-auto mt-5 max-w-2xl text-sm text-white/90 md:text-base">
              ¿Cuánto sabés sobre Agus? Elegí la opción correcta.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <TriviaCard
              question="¿Cuál es mi comida favorita?"
              options={["Hamburguesas", "Canelones", "Pizza"]}
              correctIndex={1}
            />

            <TriviaCard
              question="¿Qué me gustaría ser de grande?"
              options={["Médica", "Abogada", "Contadora"]}
              correctIndex={0}
            />

            <TriviaCard
              question="¿Cuál es la fecha de mi cumpleaños?"
              options={["17 de Noviembre", "2 de julio", "3 de Agosto"]}
              correctIndex={2}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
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
    <main className="relative min-h-screen overflow-x-hidden bg-[#fffafa] text-[#9a7b82]">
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
            className="relative flex min-h-screen items-center justify-center bg-[#fff7f8] px-6"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.98),rgba(255,247,248,1))]" />

            <motion.div
              initial={{ opacity: 0.01, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
            >
              <h1
                className={`${fuente.className} text-5xl leading-[1.05] tracking-[0.08em] text-[#b76e79] sm:text-6xl md:text-7xl lg:text-[88px]`}
              >
                MIS 15 AGUS
              </h1>

              <p className="mt-6 max-w-2xl text-[11px] uppercase tracking-[0.18em] text-[#c38a93] sm:text-sm md:text-lg">
                Quiero compartir con vos una noche inolvidable
              </p>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={() => setEntered(true)}
                className="mt-10 border border-[#e5bcc4] bg-[#b76e79] px-8 py-3 text-sm uppercase tracking-[0.1em] text-white transition hover:bg-[#a85f6c] sm:px-10 md:text-base"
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
            className="relative min-h-screen bg-[#fffafa]"
          >
            <button
              onClick={toggleMusic}
              className="fixed right-3 top-3 z-50 flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-[#b76e79] shadow-md backdrop-blur-sm transition hover:bg-white sm:right-4 sm:top-4 sm:px-4 sm:text-[11px]"
            >
              {musicPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>

            {/* HERO */}
            <section className="relative h-[56vh] min-h-[380px] w-full overflow-hidden bg-white sm:h-[60vh] md:h-[72vh]">
              <Image
                src="/images/hero-3.jpg"
                alt="Mis 15 Agus"
                fill
                priority
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-[#5e3138]/20" />

              <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                <motion.div
                  initial={{ opacity: 0.01, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="max-w-4xl"
                >
                  
                </motion.div>
              </div>
            </section>

            {/* COUNTDOWN */}
          <section className="relative z-10 w-full bg-white py-14 text-center md:py-24">
  <div className="mx-auto max-w-6xl px-4">

    {/* TEXTO NUEVO */}
    <p className={`${fuente.className} mb-6 text-3xl text-[#b76e79] sm:text-4xl md:text-5xl`}>
      Mis 15 Agus
    </p>

    <div className="mx-auto max-w-5xl rounded-[28px] bg-white px-2 py-6 shadow-[0_10px_30px_rgba(183,110,121,0.06)] sm:px-4 md:px-6 md:py-8">
      <div className="mx-auto mt-1 flex w-full items-center justify-between gap-1 sm:gap-4 md:gap-8">
        {countdownItems.map((item, index) => (
          <div
            key={item.label}
            className="flex min-w-0 flex-1 items-center justify-center gap-1 sm:gap-4 md:gap-8"
          >
            <CountdownItem value={item.value} label={item.label} />
            {index < countdownItems.length - 1 ? (
              <Separator />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  </div>
</section>
            {/* CUÁNDO */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-[#d88fa0] py-16 md:py-20"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),rgba(216,143,160,1))]" />

              <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <SectionTitle
                  light
                  icon={<MapPin size={22} className="text-white" />}
                >
                  Cuándo
                </SectionTitle>

                <div className="mx-auto mt-8 max-w-2xl rounded-[24px] border border-white/50 bg-white/12 px-6 py-8 backdrop-blur-sm md:mt-10 md:px-8 md:py-10">
                  <p className={`${fuente.className} text-2xl text-white md:text-4xl`}>
                    2 de julio de 2026
                  </p>

                  <p className="mt-4 text-xs uppercase tracking-[0.28em] text-white/90 md:text-sm">
                    21:00 hs
                  </p>
                </div>
              </div>
            </motion.section>

            {/* DÓNDE */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative bg-white py-16 md:py-20"
            >
              <div className="mx-auto max-w-4xl px-6 text-center">
                <SectionTitle
                  icon={<MapPin size={22} className="text-[#b76e79]" />}
                >
                  Dónde
                </SectionTitle>

                <SectionCard className="mx-auto mt-8 max-w-2xl md:mt-10">
                  <p className={`${fuente.className} text-2xl text-[#b76e79] md:text-4xl`}>
                    Salón Los Sueños
                  </p>

                  <p className="mt-4 text-sm text-[#b98a93] md:text-base">
                    Rosario, Santa Fe
                  </p>

                  <a
                    href="https://maps.google.com/?q=Salon+Los+Sueños+Rosario"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-block border border-[#e6c3ca] px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-[#b76e79] transition hover:bg-[#b76e79] hover:text-white md:text-xs"
                  >
                    Ver ubicación
                  </a>
                </SectionCard>
              </div>
            </motion.section>

            {/* FRASE */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-[#d88fa0] py-16 md:py-20"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),rgba(216,143,160,1))]" />

              <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <p className={`${fuente.className} text-xl leading-relaxed text-white md:text-3xl`}>
                  <span className="font-semibold">La vida está hecha de momentos</span>
                  <br className="hidden sm:block" /> y este es uno que quiero
                  compartir con vos
                </p>
              </div>
            </motion.section>

            {/* GALERÍA */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative z-10 w-full overflow-hidden bg-white py-14 md:py-16"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="mt-10 overflow-hidden">
                  <motion.div
                    className="flex w-max gap-4"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                      duration: 20,
                      ease: "linear",
                      repeat: Infinity,
                    }}
                  >
                    {[
                      ...[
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
                      ],
                    ].map((src, index) => (
                      <div
                        key={index}
                        className="relative h-[95vw] w-[75vw] flex-shrink-0 overflow-hidden rounded-2xl sm:h-[65vw] sm:w-[50vw] md:h-[44vw] md:w-[32vw]"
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
              </div>
            </motion.section>

            {/* TRIVIA */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-[#d88fa0] py-16 md:py-20"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),rgba(216,143,160,1))]" />

              <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6">
                <TriviaSection />
              </div>
            </motion.section>

            {/* CONFIRMAR ASISTENCIA */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative z-10 w-full bg-white py-14 md:py-16"
            >
              <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                <SectionTitle
                  icon={<HeartHandshake size={22} className="text-[#b76e79]" />}
                >
                  Confirmar asistencia
                </SectionTitle>

                <SectionCard className="mx-auto mt-8 max-w-2xl md:mt-10">
                  <p className="mx-auto max-w-xl text-sm text-[#b98a93] md:text-base">
                    Por favor, confirmá tu asistencia antes del 20 de junio de
                    2026.
                  </p>

                  <button
                    onClick={() => setOpenModal(true)}
                    className="mt-8 inline-block bg-[#b76e79] px-8 py-3 text-sm uppercase tracking-[0.16em] text-white transition hover:bg-[#a85f6c]"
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

             {/* FRASE */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-[#d88fa0] py-16 md:py-20"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),rgba(216,143,160,1))]" />

              <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <p className={`${fuente.className} text-xl leading-relaxed text-white md:text-3xl`}>
  Preparate para una noche <span className="font-semibold">¡inolvidable!</span>
</p>
              </div>
            </motion.section>

            {/* DRESS CODE */}
            <motion.section
  initial={{ opacity: 0.01, y: 18 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true }}
  className="relative bg-white py-16 md:py-20"
>
  <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
    <SectionTitle
      icon={<Sparkles size={22} className="text-[#d88fa0] " />}
    >
      Dress Code
    </SectionTitle>

    <div className="mx-auto mt-8 max-w-2xl rounded-[24px] border border-[#e5e5e5] bg-white px-6 py-8 md:mt-10 md:px-8 md:py-10 shadow-sm">
      <p className="text-base font-light uppercase tracking-[0.08em] text-[#b98a93] md:text-3xl">
        Elegante
      </p>

      <p className="mx-auto mt-4 max-w-xl text-sm text-[#b98a93] md:text-base">
        Te invito a acompañarme con un look elegante para esta noche
        tan especial.
      </p>
    </div>
  </div>
</motion.section>

{/* FOTO DESTACADA */}
<motion.section
  initial={{ opacity: 0.01, y: 18 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true }}
  className="relative w-full bg-white py-16 md:py-20"
>
  <div className="mx-auto max-w-5xl px-4 sm:px-6">
    
    {/* CONTENEDOR IMAGEN */}
    <div className="relative w-full h-[420px] sm:h-[520px] md:h-[650px] overflow-hidden rounded-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
      
      <Image
        src="/images/destacada-1.jpg" // 👈 cambiá esta imagen
        alt="Foto destacada"
        fill
        className="object-cover object-center"
      />

      {/* overlay suave */}
      <div className="absolute inset-0 bg-black/10" />
    </div>

  </div>
</motion.section>

            {/* REGALO */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative z-10 w-full bg-white py-14 md:py-16"
            >
              <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                <SectionTitle
                  icon={<Gift size={22} className="text-[#b76e79]" />}
                >
                  Regalo
                </SectionTitle>

                <SectionCard className="mt-8 md:mt-10">
                  <p className="mx-auto max-w-2xl text-sm text-[#b98a93] md:text-base">
                    Tu presencia será mi mejor regalo. Si además querés hacerme
                    un obsequio, podés acompañarme con una colaboración.
                  </p>

                  <button
                    onClick={() => setOpenGiftModal(true)}
                    className="mt-8 inline-block border border-[#e6c3ca] px-6 py-3 text-sm uppercase tracking-[0.16em] text-[#b76e79] transition hover:bg-[#b76e79] hover:text-white"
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

            {/* SUBIR FOTOS */}
            <motion.section
              initial={{ opacity: 0.01, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-[#d88fa0] py-16 md:py-20"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),rgba(216,143,160,1))]" />

              <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <SectionTitle
                  light
                  icon={<Camera size={22} className="text-white" />}
                >
                  Compartí tus fotos
                </SectionTitle>

                <div className="mx-auto mt-8 max-w-2xl rounded-[24px] border border-white/50 bg-white/12 px-6 py-8 backdrop-blur-sm md:mt-10 md:px-8 md:py-10">
                  <p className="mx-auto max-w-xl text-sm text-white/90 md:text-base">
                    Ayudame a guardar los mejores momentos de la noche. Subí tus
                    fotos y videos acá.
                  </p>

                  <a
                    href="https://drive.google.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-block border border-white px-8 py-3 text-sm uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-[#b76e79]"
                  >
                    Subir fotos
                  </a>
                </div>
              </div>
            </motion.section>

            {/* FOOTER */}
            <section className="relative z-10 bg-white px-6 pb-12 pt-6 text-center">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#c199a1] sm:text-xs md:tracking-[0.28em]">
                Mis 15 Agus · 02.07.2026
              </p>
            </section>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}