import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Flower2,
  GraduationCap,
  Heart,
  Music2,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";

import { aboutImage, portraitImage, siteContent } from "@/config/forever-brenda-content";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const navItems = [
  { label: "Her moment", href: "#her-moment" },
  { label: "Our story", href: "#our-story" },
  { label: "Her journey", href: "#photographs" },
  { label: "Poems", href: "#poems" },
  { label: "A letter", href: "#love-letter" },
];

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-rose">
      <span className="h-px w-8 bg-champagne" />
      {children}
    </p>
  );
}

function PhotoFrame({
  src,
  alt,
  className = "",
  imageClassName = "",
  loading = "lazy",
  label = "A photograph will be added here",
  temporaryLabel,
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  loading?: "eager" | "lazy";
  label?: string;
  temporaryLabel?: string;
}) {
  return (
    <div className={`photo-frame relative overflow-hidden ${className}`}>
      {src ? (
        <>
          <img className={`h-full w-full object-cover ${imageClassName}`} src={src} alt={alt} loading={loading} />
          {temporaryLabel && (
            <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] border border-champagne/45 bg-background/90 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-wine">
              {temporaryLabel}
            </span>
          )}
        </>
      ) : (
        <div className="photo-placeholder flex h-full min-h-48 flex-col items-center justify-center gap-3 px-5 text-center">
          <Flower2 aria-hidden="true" className="h-6 w-6 text-champagne" />
          <span className="max-w-48 text-xs leading-relaxed text-muted-foreground">{label}</span>
        </div>
      )}
    </div>
  );
}

function Petals() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {[
        ["left-[9%] top-[16%]", "-rotate-12"],
        ["left-[81%] top-[23%]", "rotate-45"],
        ["left-[22%] top-[77%]", "-rotate-45"],
        ["left-[90%] top-[72%]", "rotate-12"],
        ["left-[62%] top-[9%]", "rotate-90"],
      ].map(([position, tilt], index) => (
        <motion.span
          key={position}
          className={`petal ${position} ${tilt}`}
          animate={{ y: [0, index % 2 ? 14 : -12, 0], rotate: [0, 18, 0] }}
          transition={{ duration: 7 + index, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function Confetti({ reduceMotion }: { reduceMotion: boolean }) {
  const pieces = [
    "left-[8%] top-[18%]",
    "left-[21%] top-[69%]",
    "left-[79%] top-[16%]",
    "left-[91%] top-[65%]",
    "left-[59%] top-[9%]",
    "left-[42%] top-[84%]",
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((position, index) => (
        <motion.span
          key={position}
          className={`confetti-piece ${position}`}
          animate={reduceMotion ? false : { y: [0, index % 2 ? 16 : -14, 0], rotate: [0, 95, 0] }}
          transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export function ForeverBrendaExperience() {
  const reduceMotion = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [finalReveal, setFinalReveal] = useState(false);
  const [secretOpen, setSecretOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const touchStartX = useRef<number | null>(null);
  const hasMusic = Boolean(siteContent.musicUrl);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !hasMusic) return;
    const update = () => setProgress(audio.currentTime);
    const setLength = () => setDuration(audio.duration || 0);
    const stop = () => setIsPlaying(false);
    audio.addEventListener("timeupdate", update);
    audio.addEventListener("loadedmetadata", setLength);
    audio.addEventListener("ended", stop);
    return () => {
      audio.removeEventListener("timeupdate", update);
      audio.removeEventListener("loadedmetadata", setLength);
      audio.removeEventListener("ended", stop);
    };
  }, [hasMusic]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio || !hasMusic) return;
    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const changePhoto = (direction: -1 | 1) => {
    if (selectedPhoto === null) return;
    setSelectedPhoto((selectedPhoto + direction + siteContent.gallery.length) % siteContent.gallery.length);
  };

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  const openSurprise = () => {
    if (envelopeOpen) return;
    setEnvelopeOpen(true);
    window.setTimeout(() => {
      setOpened(true);
    }, reduceMotion ? 0 : 650);
  };

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
  };

  const galleryStages = [...new Set(siteContent.gallery.map((photo) => photo.stage))];

  return (
    <>
      <AnimatePresence>
        {!opened && (
          <motion.section
            className="opening-backdrop fixed inset-0 z-[100] flex min-h-dvh items-center justify-center px-6 text-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.03 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.8 }}
            aria-label="Opening surprise"
          >
            <Petals />
            <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center">
              <p className="mb-7 text-xs font-semibold uppercase tracking-[0.22em] text-rose">
                {siteContent.name}
              </p>
              <h1 className="max-w-2xl font-display text-4xl font-medium leading-[1.08] text-wine sm:text-6xl">
                {siteContent.opening.headline}
              </h1>
              <p className="mt-5 font-script text-4xl text-rose sm:text-5xl">{siteContent.recipient}</p>
              <p className="mt-3 text-sm text-muted-foreground">{siteContent.opening.subtitle}</p>

              <motion.div
                className="envelope-scene my-10 flex h-36 w-56 items-center justify-center"
                animate={reduceMotion ? false : { y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
              >
                <motion.div
                  className="envelope relative flex h-28 w-48 items-center justify-center"
                  animate={envelopeOpen ? { rotateX: [0, -12, 78], scale: [1, 1.05, 0.94], opacity: [1, 1, 0.7] } : { rotateX: 0, scale: 1, opacity: 1 }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.62 }}
                >
                  <span className="envelope-fold" />
                  <span className="envelope-seal flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Heart className="h-4 w-4 fill-current" />
                  </span>
                </motion.div>
              </motion.div>

              <Button
                className="h-12 px-7 text-xs uppercase tracking-[0.15em] shadow-md"
                onClick={openSurprise}
                disabled={envelopeOpen}
              >
                <Heart aria-hidden="true" className="h-4 w-4" />
                {siteContent.opening.button}
              </Button>
              <Button variant="ghost" className="mt-4 text-xs text-muted-foreground" onClick={() => setOpened(true)}>
                Skip opening
              </Button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-background text-foreground">
        <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
          <nav aria-label="Main navigation" className="mx-auto max-w-7xl">
            <div className="flex items-center justify-between gap-4 px-5 py-2.5 sm:px-8 md:py-3">
              <a href="#top" className="whitespace-nowrap font-display text-base font-semibold text-wine sm:text-lg">
                {siteContent.name}
              </a>
              <div className="hidden items-center gap-6 md:flex">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                    {item.label}
                  </a>
                ))}
              </div>
              <Button
                aria-label="Open a private message"
                variant="ghost"
                size="icon"
                className="shrink-0 text-champagne"
                onClick={() => setSecretOpen(true)}
                title="A little secret"
              >
                <Heart className="h-4 w-4" />
              </Button>
            </div>
            <div className="border-t border-border/50 md:hidden">
              <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap px-5 py-2.5 text-xs sm:px-8">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                  {item.label}
                </a>
              ))}
              </div>
            </div>
          </nav>
        </header>

        <main id="top">
          <section id="her-moment" className="opening-backdrop relative overflow-hidden">
            <Petals />
            <div className="relative mx-auto grid min-h-[calc(100svh-8rem)] max-w-7xl items-center gap-8 px-6 py-8 md:min-h-[calc(100svh-57px)] md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:px-12 md:py-24">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="relative z-10"
              >
                <SectionEyebrow>4 December 2026 · A day for you</SectionEyebrow>
                <h2 className="text-balance font-display text-4xl font-medium leading-[0.99] text-wine sm:text-7xl">
                  The world celebrates your achievement.
                  <span className="mt-2 block italic text-rose">I celebrate you.</span>
                </h2>
                <p className="mt-5 font-script text-5xl text-wine sm:mt-7 sm:text-6xl">{siteContent.recipient}</p>
                <p className="mt-2 max-w-lg text-sm leading-7 text-muted-foreground sm:mt-3 sm:text-base">
                  Today, your hard work becomes a beautiful new beginning. This little corner of the world is all yours.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-8">
                  <Button onClick={() => scrollTo("#our-story")} className="gap-3">
                    Your story, our story <ArrowDown aria-hidden="true" className="h-4 w-4" />
                  </Button>
                  <span className="text-xs uppercase tracking-[0.13em] text-rose">Made with all my love</span>
                </div>
              </motion.div>
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.25 }}
                className="relative mx-auto w-full max-w-md md:ml-auto"
              >
                <div className="portrait-frame aspect-[16/10] overflow-hidden sm:aspect-[4/5]">
                  <PhotoFrame
                    src={portraitImage}
                    alt="Temporary generated portrait of a fictional graduate; replace with Brenda's portrait"
                    loading="eager"
                    label="A portrait of Brenda will go here"
                    temporaryLabel="Illustrative only · not Brenda"
                    imageClassName="portrait-focus"
                    className="h-full"
                  />
                </div>
                <p className="absolute -bottom-5 -left-2 rounded-sm border border-champagne/50 bg-background px-4 py-2 font-script text-2xl text-wine sm:-left-8 sm:px-5 sm:py-3 sm:text-3xl">
                  Beautiful is an understatement.
                </p>
              </motion.div>
            </div>
            <div className="relative z-10 border-y border-champagne/35 bg-background/55">
              <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-6 py-5 text-center sm:grid-cols-3 sm:px-12">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose">A remarkable woman</p>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose">A hard-earned diploma</p>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose">A love worth celebrating</p>
              </div>
            </div>
          </section>

          <section className="relative overflow-hidden bg-wine py-20 text-primary-foreground sm:py-28">
            <Confetti reduceMotion={Boolean(reduceMotion)} />
            <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-10 md:grid-cols-[0.82fr_1.18fr] md:items-center">
              <div>
                <SectionEyebrow>Her moment to shine</SectionEyebrow>
                <div className="flex items-center gap-4">
                <h2 className="font-display text-7xl font-medium leading-none sm:text-8xl">She did it.</h2>
                  <motion.span
                    animate={reduceMotion ? false : { rotate: [-5, 5, -5], y: [0, -3, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <GraduationCap aria-hidden="true" className="h-9 w-9 shrink-0 text-champagne sm:h-12 sm:w-12" />
                  </motion.span>
                </div>
                <div className="mt-8 h-px w-20 bg-champagne" />
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                  Graduate · {siteContent.qualification}
                </p>
                <p className="mt-3 text-sm text-primary-foreground/75">{siteContent.date}</p>
              </div>
              <div className="max-w-xl border-l border-champagne/60 pl-7 sm:pl-10">
                <Flower2 aria-hidden="true" className="mb-6 h-7 w-7 text-champagne" />
                {siteContent.graduationMessage.split("\n\n").map((paragraph) => (
                  <p key={paragraph} className="mb-4 text-sm leading-7 text-primary-foreground/85 last:mb-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-paper py-20 sm:py-28">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
              <div className="relative mx-auto w-full max-w-md">
                <PhotoFrame
                  src={aboutImage}
                  alt="A generated editorial visual to replace with Brenda's portrait"
                  className="aspect-[4/5]"
                  label="Replace this temporary visual with a photograph of Brenda"
                  temporaryLabel="Temporary graduation visual"
                />
                <span aria-hidden="true" className="absolute -bottom-4 -right-4 h-24 w-24 border-b border-r border-champagne" />
              </div>
              <div>
                <SectionEyebrow>The woman behind the achievement</SectionEyebrow>
                <h2 className="text-balance font-display text-5xl font-medium leading-tight text-wine sm:text-6xl">
                  Beautiful is an understatement.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
                  A diploma tells a story of what you achieved. It could never tell the whole story of who you are.
                </p>
                <div className="mt-8 divide-y divide-border border-y border-border">
                  {siteContent.appreciation.map((message, index) => (
                    <motion.p
                      key={message}
                      initial={reduceMotion ? false : { opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ delay: index * 0.08, duration: 0.45 }}
                      className="flex items-center gap-4 py-4 font-display text-xl text-wine sm:text-2xl"
                    >
                      <Heart aria-hidden="true" className="h-4 w-4 shrink-0 text-rose" />
                      {message}
                    </motion.p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="poems" className="bg-background py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 sm:px-10">
              <div className="mx-auto mb-12 max-w-2xl text-center">
                <SectionEyebrow>A few lines for you</SectionEyebrow>
                <h2 className="text-balance font-display text-5xl font-medium text-wine sm:text-6xl">
                  Little poems, a very big love.
                </h2>
              </div>
              <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
                {siteContent.poems.map((poem, index) => (
                  <motion.article
                    key={poem.title}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    {...(reduceMotion ? {} : { whileInView: { opacity: 1, y: 0 } })}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: reduceMotion ? 0.01 : 0.65, delay: index * 0.12 }}
                    className="border-t border-champagne/55 pt-5 text-center"
                  >
                    <Heart aria-hidden="true" className="mx-auto mb-4 h-4 w-4 text-rose" />
                    <h3 className="font-display text-2xl font-semibold text-wine">{poem.title}</h3>
                    <p className="mt-4 whitespace-pre-line font-display text-lg leading-relaxed text-muted-foreground">
                      {poem.verse}
                    </p>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          <section id="our-story" className="bg-background py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 sm:px-10">
              <div className="mx-auto mb-16 max-w-2xl text-center">
                <SectionEyebrow>Two people, countless memories</SectionEyebrow>
                <h2 className="text-balance font-display text-5xl font-medium leading-tight text-wine sm:text-6xl">
                  Our story is my favourite story.
                </h2>
                <p className="mt-5 text-sm leading-7 text-muted-foreground">
                  Every little detail belongs to you. Add the dates, photographs and words only the two of you know.
                </p>
              </div>
              <div className="relative mx-auto max-w-4xl">
                <span aria-hidden="true" className="absolute bottom-10 left-[19px] top-6 w-px bg-champagne/70 sm:left-1/2 sm:-translate-x-px" />
                <div className="space-y-8 sm:space-y-10">
                  {siteContent.memories.map((memory, index) => (
                    <motion.article
                      key={memory.title}
                      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5 }}
                      className={`relative grid gap-5 pl-12 sm:grid-cols-[1fr_1fr] sm:gap-12 sm:pl-0 ${index % 2 ? "sm:[&>div:first-of-type]:order-2" : ""}`}
                    >
                      <span aria-hidden="true" className="absolute left-[12px] top-5 z-10 h-4 w-4 rounded-full border-2 border-champagne bg-background sm:left-1/2 sm:-translate-x-1/2" />
                      <div className={`photo-frame overflow-hidden ${index % 2 ? "sm:col-start-2" : ""}`}>
                        <PhotoFrame
                          src={memory.image}
                          alt={memory.imageAlt}
                          className="aspect-[16/10]"
                          label="Add a personal photograph for this memory"
                          temporaryLabel="Generated placeholder · replace with your photo"
                        />
                      </div>
                      <div className={`flex flex-col justify-center ${index % 2 ? "sm:col-start-1 sm:row-start-1 sm:items-end sm:text-right" : ""}`}>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-rose">{memory.date}</p>
                        <h3 className="mt-2 font-display text-2xl font-semibold text-wine sm:text-3xl">{memory.title}</h3>
                        <p className="mt-3 max-w-sm font-script text-3xl leading-tight text-rose">{memory.caption}</p>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
              <p className="mx-auto mt-16 max-w-2xl text-center font-display text-3xl italic leading-snug text-wine sm:text-4xl">
                Of all the beautiful things life has given me, getting to know you is one of my favourites.
              </p>
            </div>
          </section>

          <section id="photographs" className="bg-blush/60 py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 sm:px-10">
              <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div>
                  <SectionEyebrow>Her journey, year by year</SectionEyebrow>
                  <h2 className="text-balance font-display text-5xl font-medium text-wine sm:text-6xl">
                    From first year to graduation day.
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-6 text-muted-foreground">
                  Fifteen temporary images mark the way. Replace them with Brenda's photographs whenever they are ready.
                </p>
              </div>
              <div className="space-y-14">
                {galleryStages.map((stage, stageIndex) => {
                  const stagePhotos = siteContent.gallery
                    .map((photo, index) => ({ photo, index }))
                    .filter(({ photo }) => photo.stage === stage);

                  return (
                    <section key={stage} aria-label={stage}>
                      <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        {...(reduceMotion ? {} : { whileInView: { opacity: 1, y: 0 } })}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: reduceMotion ? 0.01 : 0.55, delay: stageIndex * 0.06 }}
                        className="mb-5 flex items-end justify-between gap-4 border-b border-champagne/55 pb-3"
                      >
                        <h3 className="font-display text-3xl font-medium text-wine">{stage}</h3>
                        <span className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
                          {stagePhotos.length} photographs
                        </span>
                      </motion.div>
                      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
                        {stagePhotos.map(({ photo, index }, photoIndex) => (
                          <motion.button
                            key={`${photo.stage}-${photo.caption}-${index}`}
                            type="button"
                            onClick={() => setSelectedPhoto(index)}
                            className="group relative cursor-zoom-in text-left"
                            aria-label={`Open ${photo.stage} photograph ${photoIndex + 1}: ${photo.caption}`}
                            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                            {...(reduceMotion ? {} : { whileInView: { opacity: 1, y: 0 } })}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: reduceMotion ? 0.01 : 0.55, delay: photoIndex * 0.07 }}
                            {...(reduceMotion ? {} : { whileHover: { y: -4 } })}
                          >
                            <PhotoFrame
                              src={photo.image}
                              alt={photo.imageAlt}
                              className={`aspect-[4/5] transition-shadow group-hover:shadow-lg ${photoIndex % 2 === 1 ? "aspect-square" : ""}`}
                              label={`Add Brenda's ${stage.toLowerCase()} photograph here`}
                              temporaryLabel="Generated placeholder"
                            />
                            <span className="mt-3 block font-script text-2xl text-wine">{photo.caption}</span>
                          </motion.button>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="love-letter" className="opening-backdrop relative overflow-hidden py-20 sm:py-28">
            <Petals />
            <div className="relative mx-auto max-w-4xl px-6 sm:px-10">
              <div className="mb-10 text-center">
                <SectionEyebrow>A few words from my heart</SectionEyebrow>
                <h2 className="font-display text-5xl font-medium text-wine sm:text-6xl">A letter, just for you.</h2>
              </div>
              <div className="letter-paper mx-auto max-w-3xl border border-champagne/45 px-7 py-10 sm:px-16 sm:py-14">
                <div className="mx-auto flex max-w-xl flex-col items-center text-center">
                  <Heart aria-hidden="true" className="mb-5 h-5 w-5 text-rose" />
                  <p className="font-script text-4xl text-wine">My Dearest Brenda,</p>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">
                    There are some things I want you to hear slowly, with all the love they were written with.
                  </p>
                  <Button className="mt-7" onClick={() => setLetterOpen((current) => !current)}>
                    {letterOpen ? "Fold the letter" : "There's something I want you to know..."}
                    <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${letterOpen ? "rotate-180" : ""}`} />
                  </Button>
                </div>
                <AnimatePresence initial={false}>
                  {letterOpen && (
                    <motion.div
                      initial={reduceMotion ? false : { opacity: 0, height: 0, y: 10 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      {...(reduceMotion ? {} : { exit: { opacity: 0, height: 0, y: -6 } })}
                      transition={{ duration: reduceMotion ? 0.01 : 0.55 }}
                      className="overflow-hidden"
                    >
                      <div className="mx-auto mt-10 max-w-xl border-t border-champagne/45 pt-8">
                        {siteContent.loveLetter.split("\n\n").map((paragraph, index) => (
                          <p
                            key={`${index}-${paragraph.slice(0, 18)}`}
                            className={`mb-5 whitespace-pre-line leading-8 text-wine ${index === 0 || index === siteContent.loveLetter.split("\n\n").length - 1 ? "font-script text-3xl" : "font-display text-xl"}`}
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </section>

          <section className="bg-background py-16 sm:py-20">
            <div className="mx-auto grid max-w-6xl gap-10 px-6 sm:px-10 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <SectionEyebrow>A little music, if you like</SectionEyebrow>
                <h2 className="font-display text-3xl font-medium text-wine sm:text-4xl">A quiet soundtrack for this moment.</h2>
                <p className="mt-3 text-sm text-muted-foreground">No instrumental has been added yet.</p>
              </div>
              <div className="flex items-center gap-4 border-y border-border py-4 md:min-w-72">
                <Button
                  aria-label={isPlaying ? "Pause music" : "Play music"}
                  variant="outline"
                  size="icon"
                  disabled={!hasMusic}
                  onClick={() => void toggleMusic()}
                  title={hasMusic ? (isPlaying ? "Pause music" : "Play music") : "No music added yet"}
                >
                  {isPlaying ? <Pause /> : <Play />}
                </Button>
                <Music2 aria-hidden="true" className="h-4 w-4 shrink-0 text-rose" />
                <input
                  aria-label="Music progress"
                  className="music-progress min-w-0 flex-1"
                  type="range"
                  min={0}
                  max={duration || 1}
                  value={Math.min(progress, duration || 1)}
                  disabled={!hasMusic || !duration}
                  onChange={(event) => {
                    const next = Number(event.target.value);
                    if (audioRef.current) audioRef.current.currentTime = next;
                    setProgress(next);
                  }}
                />
                <span className="min-w-12 text-right text-[10px] tabular-nums text-muted-foreground">
                  {formatTime(progress)} / {formatTime(duration)}
                </span>
                <Button
                  aria-label={isMuted ? "Unmute music" : "Mute music"}
                  variant="ghost"
                  size="icon"
                  disabled={!hasMusic}
                  onClick={() => {
                    const next = !isMuted;
                    setIsMuted(next);
                    if (audioRef.current) audioRef.current.muted = next;
                  }}
                >
                  {isMuted ? <VolumeX /> : <Volume2 />}
                </Button>
                {hasMusic && <audio ref={audioRef} src={siteContent.musicUrl} preload="metadata" />}
              </div>
            </div>
          </section>

          <section className="finale-backdrop relative overflow-hidden py-24 text-primary-foreground sm:py-32">
            <Petals />
            <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-10">
              <Sparkles aria-hidden="true" className="mx-auto mb-7 h-6 w-6 text-champagne" />
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-champagne">The grand finale</p>
              <h2 className="text-balance font-display text-5xl font-medium leading-tight sm:text-7xl">
                Congratulations, my love.
              </h2>
              <p className="mt-5 font-script text-4xl text-champagne sm:text-5xl">The world is yours, Brenda.</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground/70">The best is still ahead of you.</p>
              <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-primary-foreground/80">{siteContent.finaleMessage}</p>
              <div className="mt-9">
                <Button variant="secondary" onClick={() => setFinalReveal((current) => !current)}>
                  {finalReveal ? "Keep this close" : "One last thing..."}
                  {finalReveal ? <Check aria-hidden="true" /> : <Heart aria-hidden="true" />}
                </Button>
              </div>
              <AnimatePresence>
                {finalReveal && (
                  <motion.p
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="mx-auto mt-8 max-w-2xl font-display text-2xl italic leading-snug text-primary-foreground sm:text-3xl"
                  >
                    If I had to make this website again, I would still choose you as its inspiration.
                  </motion.p>
                )}
              </AnimatePresence>
              <p className="mt-16 font-script text-3xl text-champagne">Made with love, by your favourite software engineer.</p>
            </div>
          </section>
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-background px-6 py-5 text-xs text-muted-foreground sm:px-10">
          <span>{siteContent.name} · {siteContent.date}</span>
          <button className="inline-flex items-center gap-2 text-rose" type="button" onClick={() => setSecretOpen(true)}>
            <Heart aria-hidden="true" className="h-3.5 w-3.5" />
            Just between us
          </button>
        </footer>
      </div>

      <Dialog open={selectedPhoto !== null} onOpenChange={(open) => !open && setSelectedPhoto(null)}>
        <DialogContent className="max-w-4xl border-border bg-background p-4 sm:p-7">
          {selectedPhoto !== null && siteContent.gallery[selectedPhoto] && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl text-wine">{siteContent.gallery[selectedPhoto].caption}</DialogTitle>
                <DialogDescription>Temporary visual — replace with a photograph from your story.</DialogDescription>
              </DialogHeader>
              <div
                className="touch-pan-y"
                onTouchStart={(event) => {
                  touchStartX.current = event.touches.item(0)?.clientX ?? null;
                }}
                onTouchEnd={(event) => {
                  const start = touchStartX.current;
                  const touch = event.changedTouches.item(0);
                  touchStartX.current = null;
                  if (start !== null && touch && Math.abs(touch.clientX - start) > 44) {
                    changePhoto(touch.clientX < start ? 1 : -1);
                  }
                }}
              >
                <PhotoFrame
                  src={siteContent.gallery[selectedPhoto].image}
                  alt={siteContent.gallery[selectedPhoto].imageAlt}
                  className="max-h-[65svh] min-h-[34svh]"
                  label="Add a favourite photograph here"
                  temporaryLabel="Generated placeholder · replace with your photo"
                />
              </div>
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => changePhoto(-1)} aria-label="Previous photograph">
                  <ArrowLeft aria-hidden="true" /> Previous
                </Button>
                <Button variant="outline" onClick={() => changePhoto(1)} aria-label="Next photograph">
                  Next <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={secretOpen} onOpenChange={setSecretOpen}>
        <DialogContent className="border-champagne/60 bg-paper sm:max-w-md">
          <DialogHeader className="items-center text-center">
            <Heart aria-hidden="true" className="mb-2 h-6 w-6 fill-current text-rose" />
            <DialogTitle className="font-display text-3xl text-wine">Just between us.</DialogTitle>
            <DialogDescription className="font-script text-2xl text-rose">
              {siteContent.secretMessage}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}