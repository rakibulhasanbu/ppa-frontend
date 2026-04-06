"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

import painImg1 from "@/assets/images/pain-img-1.jpg";
import painImg2 from "@/assets/images/pain-img-2.jpg";
import painImg3 from "@/assets/images/pain-img-3.jpg";
import painMain from "@/assets/images/pain-main.jpg";
import contentImg1 from "@/assets/images/content-img-1.jpg";
import contentImg2 from "@/assets/images/content-img-2.jpg";
import contentImg3 from "@/assets/images/content-img-3.jpg";
import avatar1 from "@/assets/images/avatar-1.jpg";
import avatar2 from "@/assets/images/avatar-2.jpg";
import avatar3 from "@/assets/images/avatar-3.jpg";

gsap.registerPlugin(ScrollTrigger);

const smallImages = [ painImg1, painImg2, painImg3 ];

const contentImages = [ contentImg1, contentImg2, contentImg3 ];

const avatars = [ avatar1, avatar2, avatar3 ];

export default function PainPointsSection () {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const visibleTextRef = useRef<HTMLSpanElement>(null);
  const fadedTextRef = useRef<HTMLSpanElement>(null);
  const smallImagesRef = useRef<HTMLDivElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const avatarGroupRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const rightImagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Badge fade in from top
      if (badgeRef.current) {
        gsap.fromTo(
          badgeRef.current,
          { y: -30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: badgeRef.current,
              start: "top 80%",
            },
          }
        );
      }

      // Visible text reveal
      if (visibleTextRef.current) {
        gsap.fromTo(
          visibleTextRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: visibleTextRef.current,
              start: "top 80%",
            },
          }
        );
      }

      // Faded text reveal after visible text
      if (fadedTextRef.current) {
        gsap.fromTo(
          fadedTextRef.current,
          { opacity: 0 },
          {
            opacity: 0.3,
            duration: 1.2,
            delay: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: fadedTextRef.current,
              start: "top 80%",
            },
          }
        );
      }

      // Small images stagger fade + scale
      if (smallImagesRef.current) {
        const imgs = smallImagesRef.current.children;
        gsap.fromTo(
          imgs,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: smallImagesRef.current,
              start: "top 80%",
            },
          }
        );
      }

      // Left image slide in from left
      if (leftImageRef.current) {
        gsap.fromTo(
          leftImageRef.current,
          { x: -100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: leftImageRef.current,
              start: "top 80%",
            },
          }
        );
      }

      // Right card slide in from right
      if (rightCardRef.current) {
        gsap.fromTo(
          rightCardRef.current,
          { x: 100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rightCardRef.current,
              start: "top 80%",
            },
          }
        );
      }

      // Avatar group pop in with stagger
      if (avatarGroupRef.current) {
        const avatarEls = avatarGroupRef.current.children;
        gsap.fromTo(
          avatarEls,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: avatarGroupRef.current,
              start: "top 80%",
            },
          }
        );
      }

      // Text content fade up with delay
      if (textContentRef.current) {
        gsap.fromTo(
          textContentRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: 0.3,
            ease: "power3.out",
            scrollTrigger: {
              trigger: textContentRef.current,
              start: "top 80%",
            },
          }
        );
      }

      // Right column images stagger slide up
      if (rightImagesRef.current) {
        const imgs = rightImagesRef.current.children;
        gsap.fromTo(
          imgs,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rightImagesRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="overview" ref={ sectionRef }>
      <div className="container px-0 sm:px-4 lg:px-6">
        {/* Part 1: Pain Point Intro */ }
        <div className="flex flex-col items-center gap-6 px-2 py-24 sm:gap-8 sm:px-4 sm:py-32 md:py-40 lg:gap-8 lg:py-[200px]">
          {/* Badge */ }
          <div
            ref={ badgeRef }
            className="flex items-center gap-2 rounded-[12px] border border-[#2466f2] bg-[#171b21] px-4 py-2"
          >
            <span className="h-2 w-2 rounded-full bg-[#2466f2]" />
            <span className="text-sm text-[#d0d5d9]">
              Are Distractions Holding You Back?
            </span>
          </div>

          {/* Large Text */ }
          <h2 className="max-w-[928px] text-center text-[28px] font-medium leading-[1.15] sm:text-4xl md:text-5xl lg:text-[52px]">
            <span ref={ visibleTextRef } className="text-[#e0e3e5]">
              If you struggle to focus, feel overwhelmed by endl
            </span>
            <span
              ref={ fadedTextRef }
              className="text-[rgba(223,226,229,0.3)]"
            >
              ess tasks, or procrastinate instead of making progress, you&apos;re
              not alone.
            </span>
          </h2>

          {/* Small Images Row */ }
          <div
            ref={ smallImagesRef }
            className="flex max-w-full flex-wrap items-center justify-center gap-2"
          >
            { smallImages.map((src, i) => (
              <div
                key={ i }
                className="h-[100px] w-[98px] overflow-hidden rounded-[12px] sm:h-[120px] sm:w-[118px]"
              >
                <Image
                  src={ src }
                  alt={ `Pain point ${ i + 1 }` }
                  width={ 118 }
                  height={ 120 }
                  className="h-full w-full object-cover"
                />
              </div>
            )) }
          </div>
        </div>

        {/* Part 2: Content Split */ }
        <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:gap-4">
          {/* Left Image */ }
          <div
            ref={ leftImageRef }
            className="min-w-0 flex-1 overflow-hidden rounded-[20px] lg:max-w-[526px] lg:rounded-[24px]"
          >
            <Image
              src={ painMain }
              alt="Pain main"
              width={ 526 }
              height={ 642 }
              className="aspect-[526/642] w-full max-h-[480px] object-cover rounded-[20px] sm:max-h-none lg:h-[642px] lg:rounded-[24px]"
            />
          </div>

          {/* Right Card */ }
          <div
            ref={ rightCardRef }
            className="flex min-h-0 min-w-0 w-full flex-1 flex-col justify-between rounded-[20px] bg-[#111214] p-6 sm:p-8 lg:min-h-0 lg:rounded-[24px] lg:p-10"
          >
            {/* Header Row */ }
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              {/* Badge */ }
              <div className="flex items-center gap-2 rounded-[12px] border border-[#2466f2] bg-[#171b21] px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-[#2466f2]" />
                <span className="text-sm text-[#d0d5d9]">No worries</span>
              </div>

              {/* Avatar Group + Text */ }
              <div className="flex flex-col items-start sm:items-end">
                <div ref={ avatarGroupRef } className="flex items-center">
                  { avatars.map((src, i) => (
                    <div
                      key={ i }
                      className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#111214]"
                      style={ { marginLeft: i > 0 ? "-8px" : 0 } }
                    >
                      <Image
                        src={ src }
                        alt={ `Avatar ${ i + 1 }` }
                        width={ 40 }
                        height={ 40 }
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )) }
                </div>
                <span className="mt-1 text-[15px] text-[#d0d5d9]">
                  Join with 5K other students
                </span>
              </div>
            </div>

            {/* Content Area */ }
            <div className="mt-8 flex min-w-0 flex-col gap-8 sm:mt-0 md:flex-row md:gap-10">
              {/* Left Text Column */ }
              <div
                ref={ textContentRef }
                className="flex min-w-0 flex-1 flex-col justify-end gap-6 pb-0 sm:gap-[34px] md:pb-[60px]"
              >
                <p className="max-w-full text-[16px] text-[#aaaeb2] sm:max-w-[200px] sm:text-[17px]">
                  The ability to concentrate deeply is the ultimate productivity
                  hack
                </p>
                <p className="max-w-full text-[22px] font-medium leading-[1.15] text-[#d0d5d9] sm:max-w-[240px] sm:text-[26px] lg:text-[28px]">
                  And fortunately it&apos;s a skill you can train &amp; develop.
                </p>
              </div>

              {/* Right Images Column */ }
              <div
                ref={ rightImagesRef }
                className="flex shrink-0 flex-row gap-2 md:flex-col"
              >
                { contentImages.map((src, i) => (
                  <div
                    key={ i }
                    className="h-[100px] w-[98px] overflow-hidden rounded-[12px] sm:h-[120px] sm:w-[118px]"
                  >
                    <Image
                      src={ src }
                      alt={ `Content ${ i + 1 }` }
                      width={ 118 }
                      height={ 120 }
                      className="h-full w-full object-cover"
                    />
                  </div>
                )) }
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
