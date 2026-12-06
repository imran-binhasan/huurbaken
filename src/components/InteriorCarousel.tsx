"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { SHOWCASE_SLIDES } from "@/data/landing";

/** Ratio of vertical scroll distance to horizontal slide travel (slightly under 1 for crisp, responsive glide). */
const SCROLL_SLOWDOWN_FACTOR = 0.95;
/** Vertical px before the sticky lock where horizontal sliding begins gently. */
const LEAD_IN_PX = 80;
/** Exponential smoothing factor per animation frame for responsive, weighted motion. */
const LERP_EASE = 0.13;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeMediaQuery(query: string, onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(query);
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function subscribeReducedMotion(onStoreChange: () => void) {
  return subscribeMediaQuery(REDUCED_MOTION_QUERY, onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function subscribeDesktop(onStoreChange: () => void) {
  return subscribeMediaQuery(DESKTOP_QUERY, onStoreChange);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getFalseServerSnapshot() {
  return false;
}

interface InteriorCarouselProps {
  children?: ReactNode;
  bottom?: ReactNode;
}

export function InteriorCarousel({ children, bottom }: InteriorCarouselProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getFalseServerSnapshot
  );
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getFalseServerSnapshot
  );
  const enableScrollTrigger = isDesktop && !reducedMotion;

  const [isDragging, setIsDragging] = useState(false);

  const metricsRef = useRef({
    maxTranslateX: 0,
    scrollDistance: 0,
    leadIn: LEAD_IN_PX,
  });
  const animRef = useRef({
    currentX: 0,
    targetX: 0,
    manualOffset: 0,
    rafId: 0,
  });
  const dragRef = useRef({
    active: false,
    startX: 0,
    startManualOffset: 0,
    startScrollLeft: 0,
  });

  const applyTransform = useCallback((x: number) => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-x.toFixed(2)}px, 0, 0)`;
    }
  }, []);

  const updateTargetFromScroll = useCallback(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const { maxTranslateX, scrollDistance, leadIn } = metricsRef.current;
    if (maxTranslateX <= 0 || scrollDistance <= 0) {
      animRef.current.targetX = clamp(
        animRef.current.manualOffset,
        0,
        maxTranslateX
      );
      return;
    }

    const stickyTopPx = parseFloat(getComputedStyle(sticky).top) || 0;
    const rect = section.getBoundingClientRect();
    const scrolled = stickyTopPx + leadIn - rect.top;
    const totalTravel = scrollDistance + leadIn;
    const progress = clamp(scrolled / totalTravel, 0, 1);

    const baseX = progress * maxTranslateX;
    animRef.current.targetX = clamp(
      baseX + animRef.current.manualOffset,
      0,
      maxTranslateX
    );
  }, []);

  const startLoop = useCallback(() => {
    if (animRef.current.rafId !== 0) return;

    const tick = () => {
      const state = animRef.current;
      const diff = state.targetX - state.currentX;

      if (Math.abs(diff) <= 0.15) {
        state.currentX = state.targetX;
        applyTransform(state.currentX);
        state.rafId = 0;
        return;
      }

      state.currentX += diff * LERP_EASE;
      applyTransform(state.currentX);
      state.rafId = requestAnimationFrame(tick);
    };

    animRef.current.rafId = requestAnimationFrame(tick);
  }, [applyTransform]);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    const anim = animRef.current;
    if (!section || !sticky || !track) return;

    if (!enableScrollTrigger) {
      section.style.height = "";
      track.style.transform = "";
      anim.currentX = 0;
      anim.targetX = 0;
      anim.manualOffset = 0;
      return;
    }

    const measure = () => {
      const viewportWidth = sticky.clientWidth;
      const trackWidth = track.scrollWidth;
      const stickyHeight = sticky.offsetHeight;
      const stickyTopPx = parseFloat(getComputedStyle(sticky).top) || 0;
      const maxTranslateX = Math.max(0, trackWidth - viewportWidth);

      const showcase = showcaseRef.current;
      const showcaseBottom = showcase
        ? showcase.getBoundingClientRect().bottom - sticky.getBoundingClientRect().top
        : stickyHeight;
      const fitsInViewport = showcaseBottom + stickyTopPx <= window.innerHeight;
      const scrollDistance =
        fitsInViewport && maxTranslateX > 0
          ? Math.round(maxTranslateX * SCROLL_SLOWDOWN_FACTOR)
          : 0;

      metricsRef.current.maxTranslateX = maxTranslateX;
      metricsRef.current.scrollDistance = scrollDistance;
      metricsRef.current.leadIn = scrollDistance > 0 ? LEAD_IN_PX : 0;

      section.style.height =
        scrollDistance > 0 ? `${stickyHeight + scrollDistance}px` : "";
      updateTargetFromScroll();
      anim.currentX = anim.targetX;
      applyTransform(anim.currentX);
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(sticky);
    resizeObserver.observe(track);

    const handleScroll = () => {
      updateTargetFromScroll();
      startLoop();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", measure);
      if (anim.rafId !== 0) {
        cancelAnimationFrame(anim.rafId);
        anim.rafId = 0;
      }
      section.style.height = "";
      track.style.transform = "";
    };
  }, [enableScrollTrigger, applyTransform, startLoop, updateTargetFromScroll]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startManualOffset: animRef.current.manualOffset,
      startScrollLeft: track.scrollLeft,
    };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const delta = dragRef.current.startX - event.clientX;
    if (!enableScrollTrigger) {
      trackRef.current.scrollLeft = dragRef.current.startScrollLeft + delta;
      return;
    }
    const { maxTranslateX } = metricsRef.current;
    animRef.current.manualOffset = clamp(
      dragRef.current.startManualOffset + delta,
      -maxTranslateX,
      maxTranslateX
    );
    updateTargetFromScroll();
    startLoop();
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    const step = 320;
    if (!enableScrollTrigger) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        track.scrollBy({ left: step, behavior: "smooth" });
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        track.scrollBy({ left: -step, behavior: "smooth" });
      }
      return;
    }

    const { maxTranslateX } = metricsRef.current;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      animRef.current.manualOffset = clamp(
        animRef.current.manualOffset + step,
        -maxTranslateX,
        maxTranslateX
      );
      updateTargetFromScroll();
      startLoop();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      animRef.current.manualOffset = clamp(
        animRef.current.manualOffset - step,
        -maxTranslateX,
        maxTranslateX
      );
      updateTargetFromScroll();
      startLoop();
    }
  };

  return (
    <div ref={sectionRef} className="relative w-full">
      <div
        ref={stickyRef}
        className={
          enableScrollTrigger ? "sticky top-2 sm:top-4 md:top-6 w-full" : "w-full"
        }
      >
        {children}

        <section
          ref={showcaseRef}
          id="showcase"
          aria-label="Huurbaken property showcase"
          className="w-full py-4 md:py-6 overflow-hidden"
        >
          <div
            ref={trackRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Interior rooms gallery — scroll, drag, or use arrow keys to browse"
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className={
              enableScrollTrigger
                ? `flex w-max gap-4 sm:gap-6 will-change-transform pl-5 sm:pl-8 lg:pl-[max(72px,calc((100vw-1296px)/2))] pr-5 sm:pr-8 lg:pr-[max(72px,calc((100vw-1296px)/2))] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414] select-none ${
                    isDragging ? "cursor-grabbing" : "cursor-grab"
                  }`
                : `no-scrollbar flex gap-4 sm:gap-6 overflow-x-auto pl-5 sm:pl-8 lg:pl-[max(72px,calc((100vw-1296px)/2))] pr-5 sm:pr-8 lg:pr-[max(72px,calc((100vw-1296px)/2))] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414] select-none ${
                    isDragging ? "cursor-grabbing" : "cursor-grab"
                  }`
            }
          >
            {SHOWCASE_SLIDES.map((slide) => (
              <div
                key={slide.id}
                className="relative h-[168px] w-[272px] sm:h-[260px] sm:w-[440px] lg:h-[324px] lg:w-[566px] shrink-0 overflow-hidden rounded-[10px] sm:rounded-[12px] bg-[#F3F4F6]"
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  quality={90}
                  placeholder="blur"
                  draggable={false}
                  sizes="(max-width: 640px) 272px, (max-width: 1024px) 440px, 566px"
                  className="object-cover pointer-events-none"
                />
              </div>
            ))}
          </div>
        </section>

        {bottom}
      </div>
    </div>
  );
}
