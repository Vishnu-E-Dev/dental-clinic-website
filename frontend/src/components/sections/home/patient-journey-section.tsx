"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionHeading } from "@/components/common/section-heading";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { homeJourney } from "@/data/home";
import { cn } from "@/lib/utils";

const ROAD_D =
  "M20 250 C 120 250, 160 70, 260 70 C 360 70, 390 250, 490 250 C 590 250, 620 70, 730 70 C 840 70, 880 250, 980 250 C 1060 250, 1100 140, 1180 120";

/** Progress along ROAD_D for each of the five journey stops */
const STEP_PROGRESS = [0.1, 0.28, 0.48, 0.68, 0.9] as const;

const TOOTH_SRC = "/images/journey/tooth-mascot.png";

const ringStyles = [
  "ring-sky-300/85 shadow-[0_18px_36px_rgb(14_165_233/0.24)]",
  "ring-[#38bdf8]/70 shadow-[0_18px_36px_rgb(14_165_233/0.24)]",
  "ring-primary/50 shadow-[0_18px_36px_rgb(11_79_138/0.26)]",
  "ring-[#0284c7]/55 shadow-[0_18px_36px_rgb(2_132_199/0.26)]",
  "ring-navy/45 shadow-[0_18px_36px_rgb(15_39_66/0.3)]",
] as const;

const haloStyles = [
  "bg-sky-200/55",
  "bg-sky-300/40",
  "bg-primary/18",
  "bg-sky-400/25",
  "bg-navy/14",
] as const;

const stepOffsets = [
  "md:mt-24 lg:mt-28",
  "md:mt-0",
  "md:mt-28 lg:mt-32",
  "md:mt-2",
  "md:mt-20 lg:mt-24",
] as const;

function JourneyRoad({
  pathRef,
  className,
}: {
  pathRef: RefObject<SVGPathElement | null>;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-full w-full overflow-visible", className)}
      aria-hidden
      preserveAspectRatio="none"
    >
      <path
        d={ROAD_D}
        stroke="#0f2742"
        strokeWidth="22"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={ROAD_D}
        stroke="#163556"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={ROAD_D}
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="14 16"
        opacity="0.95"
      />
      <path
        ref={pathRef}
        d={ROAD_D}
        fill="none"
        stroke="transparent"
        strokeWidth="1"
      />
    </svg>
  );
}

function ToothFigure({
  className,
  facing = 1,
  framed = false,
}: {
  className?: string;
  facing?: 1 | -1;
  framed?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        framed
          ? "rounded-full bg-[#eaf6ff] shadow-[0_16px_32px_rgb(15_39_66/0.28)] ring-4 ring-white"
          : "drop-shadow-[0_12px_22px_rgb(15_39_66/0.28)]",
        facing === -1 && "-scale-x-100",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={TOOTH_SRC}
        alt=""
        className="size-full object-cover object-center"
        draggable={false}
      />
    </div>
  );
}

/** Smooth human-like walk along the curved road (motion values, no per-frame React re-renders) */
function ToothWalker({
  progress,
  pathRef,
  isMoving,
  facing,
  visible,
}: {
  progress: ReturnType<typeof useMotionValue<number>>;
  pathRef: RefObject<SVGPathElement | null>;
  isMoving: boolean;
  facing: 1 | -1;
  visible: boolean;
}) {
  const left = useMotionValue("8.5%");
  const top = useMotionValue("68%");
  const rotate = useMotionValue(0);
  const bobY = useMotionValue(0);
  const movingRef = useRef(isMoving);
  const facingRef = useRef(facing);
  const lastAngleRef = useRef(0);

  useEffect(() => {
    movingRef.current = isMoving;
    if (!isMoving) bobY.set(0);
  }, [isMoving, bobY]);

  useEffect(() => {
    facingRef.current = facing;
  }, [facing]);

  const syncPose = (value: number) => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    if (!length) return;

    const clamped = Math.min(1, Math.max(0, value));
    const distance = clamped * length;
    const point = path.getPointAtLength(distance);
    const look = path.getPointAtLength(
      Math.min(
        length,
        Math.max(0, distance + (facingRef.current === 1 ? 6 : -6)),
      ),
    );

    let pathAngle =
      (Math.atan2(look.y - point.y, look.x - point.x) * 180) / Math.PI;

    // Soften angle jumps for smoother turns on tight curves
    const prev = lastAngleRef.current;
    let delta = pathAngle - prev;
    while (delta > 180) delta -= 360;
    while (delta < -180) delta += 360;
    pathAngle = prev + delta * 0.18;
    lastAngleRef.current = pathAngle;

    const phase = (distance / 26) * Math.PI;
    const moving = movingRef.current;
    const bob = moving ? Math.abs(Math.sin(phase)) * 5.5 : 0;
    const lean = moving ? Math.sin(phase) * 5 : 0;

    left.set(`${(point.x / 1200) * 100}%`);
    top.set(`${((point.y - 30 - bob) / 320) * 100}%`);
    rotate.set(pathAngle * 0.38 + lean * 0.2);
    bobY.set(moving ? Math.sin(phase) * 1.5 : 0);
  };

  useMotionValueEvent(progress, "change", syncPose);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => syncPose(progress.get()));
    return () => window.cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      aria-hidden
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute will-change-transform"
        style={{
          left,
          top,
          rotate,
        }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-[78%]"
          style={{ y: bobY }}
          animate={
            isMoving
              ? {
                  scaleY: [1, 0.97, 1, 0.97, 1],
                  scaleX: [1, 1.02, 1, 1.02, 1],
                }
              : { scaleY: 1, scaleX: 1 }
          }
          transition={{
            duration: 0.5,
            repeat: isMoving ? Infinity : 0,
            ease: "easeInOut",
          }}
        >
          <ToothFigure
            framed
            facing={facing}
            className="size-[3.9rem] lg:size-[4.4rem]"
          />
          <span className="pointer-events-none absolute inset-x-3 -bottom-1 h-2 rounded-full bg-navy/30 blur-[3px]" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Climb + peek beside the hovered circle — opaque framed mascot for clear visibility */
function ToothPeek({ active }: { active: boolean }) {
  return (
    <motion.div
      className="pointer-events-none absolute -left-[3.25rem] bottom-1 z-50 hidden md:block lg:-left-[3.75rem]"
      aria-hidden
      initial={false}
      animate={
        active
          ? {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotate: -4,
            }
          : {
              opacity: 0,
              x: -28,
              y: 40,
              scale: 0.72,
              rotate: -18,
            }
      }
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 18,
        mass: 0.85,
      }}
    >
      <motion.div
        animate={
          active
            ? { y: [0, -6, 0], rotate: [-2, -6, -2] }
            : { y: 0, rotate: -4 }
        }
        transition={{
          duration: 1.5,
          repeat: active ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        <ToothFigure
          framed
          className="size-[5.75rem] lg:size-[6.5rem]"
        />
      </motion.div>
    </motion.div>
  );
}

export function PatientJourneySection() {
  const reduceMotion = useReducedMotion();
  const pathRef = useRef<SVGPathElement | null>(null);
  const progress = useMotionValue<number>(STEP_PROGRESS[0]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const [isPeeking, setIsPeeking] = useState(true);
  const [facing, setFacing] = useState<1 | -1>(1);
  const animationRef = useRef<ReturnType<typeof animate> | null>(null);

  const walkToStep = (index: number) => {
    if (reduceMotion) {
      progress.set(STEP_PROGRESS[index] ?? STEP_PROGRESS[0]);
      setActiveIndex(index);
      setIsMoving(false);
      setIsPeeking(true);
      return;
    }

    const target = STEP_PROGRESS[index] ?? STEP_PROGRESS[0];
    const current = progress.get();
    if (index === activeIndex && !isMoving) {
      setIsPeeking(true);
      return;
    }

    setFacing(target >= current ? 1 : -1);
    setActiveIndex(index);
    setIsPeeking(false);
    setIsMoving(true);
    animationRef.current?.stop();

    const distance = Math.abs(target - current);
    // Longer, steadier pacing so travel along curves feels fluid
    const duration = Math.min(2.6, Math.max(0.85, distance * 3.8));

    animationRef.current = animate(progress, target, {
      duration,
      ease: [0.37, 0.0, 0.2, 1],
      onComplete: () => {
        setIsMoving(false);
        setIsPeeking(true);
      },
    });
  };

  useEffect(() => {
    return () => animationRef.current?.stop();
  }, []);

  return (
    <SectionWrapper
      tone="default"
      className="relative overflow-x-clip overflow-y-visible"
      aria-labelledby="home-journey-heading"
    >
      <div
        className="pointer-events-none absolute top-[-6%] left-[-8%] size-[22rem] rounded-full bg-sky-200/35 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-6%] bottom-[-10%] size-[24rem] rounded-full bg-primary/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-[42%] left-[18%] size-[10rem] rounded-full bg-sky-200/30 blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-[48%] right-[22%] size-[12rem] rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />

      <ScrollReveal>
        <SectionHeading
          align="center"
          eyebrow="Patient journey"
          titleId="home-journey-heading"
          title="A clear path from first request to follow-up care."
          description="Five simple steps that explain what to expect when you visit the clinic."
          className="relative mx-auto"
        />
      </ScrollReveal>

      <StaggerContainer className="relative mt-12 md:mt-16">
        <div
          className="pointer-events-none absolute top-[4.5rem] right-[1%] left-[1%] z-[5] hidden h-[14rem] md:block lg:top-[5rem] lg:h-[15.5rem]"
          aria-hidden
        >
          <JourneyRoad pathRef={pathRef} />
          <ToothWalker
            progress={progress}
            pathRef={pathRef}
            isMoving={isMoving}
            facing={facing}
            visible={!isPeeking}
          />
        </div>

        <ol className="relative z-10 grid gap-8 overflow-visible sm:gap-10 md:grid-cols-5 md:gap-3 lg:gap-4">
          {homeJourney.map((step, index) => {
            const isLast = index === homeJourney.length - 1;
            const textAbove = index % 2 === 1;
            const isActive = activeIndex === index;
            const showPeek = isActive && isPeeking && !isMoving;

            return (
              <StaggerItem key={step.id} className="min-w-0 overflow-visible">
                <li
                  className={cn(
                    "relative flex gap-4 overflow-visible min-[400px]:gap-5 md:flex-col md:items-center md:text-center",
                    stepOffsets[index],
                  )}
                  onMouseEnter={() => walkToStep(index)}
                  onFocus={() => walkToStep(index)}
                >
                  {!isLast ? (
                    <span
                      className="absolute top-14 left-[2.85rem] h-[calc(100%-0.75rem)] w-px bg-[linear-gradient(180deg,#7dd3fc_0%,#0b4f8a_100%)] opacity-40 min-[400px]:top-16 min-[400px]:left-[3.35rem] md:hidden"
                      aria-hidden
                    />
                  ) : null}

                  {textAbove ? (
                    <div className="order-2 min-w-0 pt-1 md:order-1 md:pt-0 md:pb-5">
                      <p className="mb-1.5 text-[0.65rem] font-semibold tracking-[0.16em] text-primary uppercase md:hidden">
                        Step {String(step.step).padStart(2, "0")}
                      </p>
                      <h3
                        className={cn(
                          "font-heading text-[1.02rem] leading-snug font-bold tracking-tight transition-colors duration-300 md:text-[1.05rem]",
                          isActive ? "text-primary" : "text-navy",
                        )}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-[22ch] text-[0.9rem] leading-relaxed text-muted-foreground md:mx-auto">
                        {step.description}
                      </p>
                    </div>
                  ) : null}

                  <div className="relative z-10 order-1 shrink-0 overflow-visible md:order-2">
                    <button
                      type="button"
                      className="relative overflow-visible rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
                      aria-label={`Highlight step ${step.step}: ${step.title}`}
                      onClick={() => walkToStep(index)}
                      onMouseEnter={() => walkToStep(index)}
                      onFocus={() => walkToStep(index)}
                    >
                      <div
                        className={cn(
                          "relative flex size-[7.25rem] items-center justify-center overflow-visible pt-2 transition-transform duration-300 min-[400px]:size-[8.4rem] sm:size-[9rem] lg:size-[9.75rem]",
                          isActive && "md:-translate-y-1",
                        )}
                      >
                        <span
                          className={cn(
                            "pointer-events-none absolute inset-0 rounded-full blur-[1px] transition-opacity duration-300",
                            haloStyles[index],
                            isActive ? "opacity-100" : "opacity-70",
                          )}
                          aria-hidden
                        />
                        {isActive ? (
                          <span
                            className="pointer-events-none absolute inset-[0.35rem] rounded-full bg-sky-300/25 blur-md"
                            aria-hidden
                          />
                        ) : null}

                        <div
                          className={cn(
                            "group relative size-[6.35rem] overflow-hidden rounded-full bg-white ring-[5px] transition-[transform,box-shadow,ring-color] duration-300 min-[400px]:size-[7.35rem] min-[400px]:ring-[6px] sm:size-[7.9rem] lg:size-[8.6rem]",
                            ringStyles[index],
                            isActive &&
                              "scale-[1.04] ring-primary shadow-[0_18px_40px_rgb(11_79_138/0.28)]",
                          )}
                        >
                          <Image
                            src={step.imageSrc}
                            alt={step.imageAlt}
                            fill
                            sizes="(max-width: 768px) 180px, 240px"
                            quality={100}
                            priority={index < 3}
                            className="scale-[1.04] object-cover object-center transition-transform duration-500 group-hover:scale-[1.08]"
                          />
                          <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/40" />
                        </div>

                        {/* Outside the clipped card so the tooth stays clearly visible */}
                        <ToothPeek active={showPeek} />

                        <span
                          className={cn(
                            "absolute -top-1 left-1/2 z-20 flex size-8 -translate-x-1/2 items-center justify-center rounded-full font-heading text-[0.72rem] font-bold tracking-tight shadow-[0_8px_16px_rgb(15_39_66/0.18)] ring-2 transition-colors duration-300 sm:size-9 sm:text-[0.78rem]",
                            isActive
                              ? "bg-navy text-white ring-sky-200"
                              : "bg-white text-navy ring-navy/15",
                          )}
                        >
                          {String(step.step).padStart(2, "0")}
                        </span>
                      </div>
                    </button>
                  </div>

                  {!textAbove ? (
                    <div className="order-2 min-w-0 pt-1 md:pt-5">
                      <p className="mb-1.5 text-[0.65rem] font-semibold tracking-[0.16em] text-primary uppercase md:hidden">
                        Step {String(step.step).padStart(2, "0")}
                      </p>
                      <h3
                        className={cn(
                          "font-heading text-[1.02rem] leading-snug font-bold tracking-tight transition-colors duration-300 md:text-[1.05rem]",
                          isActive ? "text-primary" : "text-navy",
                        )}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-[22ch] text-[0.9rem] leading-relaxed text-muted-foreground md:mx-auto">
                        {step.description}
                      </p>
                    </div>
                  ) : null}
                </li>
              </StaggerItem>
            );
          })}
        </ol>
      </StaggerContainer>
    </SectionWrapper>
  );
}
