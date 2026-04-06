"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import bgGradient from "@/assets/images/bg-gradient.png"
import texture from "@/assets/images/texture.png"
import heroVideo1 from "@/assets/images/hero-video-1.jpg"
import heroVideo2 from "@/assets/images/hero-video-2.jpg"
import iconPlayLg from "@/assets/images/icon-play-lg.svg"

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection () {
  const sectionRef = useRef<HTMLElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLDivElement>(null)
  const playBtnRef = useRef<HTMLButtonElement>(null)
  const gradientRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Badge: fade in + scale from 0.8
      gsap.from(badgeRef.current, {
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        ease: "back.out(1.7)",
        delay: 0.2,
      })

      // Heading: split text by lines and stagger fade in from bottom
      if (headingRef.current) {
        const text = headingRef.current.innerText
        const words = text.split(" ")
        headingRef.current.innerHTML = words
          .map(
            (word) =>
              `<span class="inline-block overflow-hidden"><span class="hero-word inline-block">${ word }</span></span>`
          )
          .join(" ")

        gsap.from(".hero-word", {
          yPercent: 100,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.05,
          delay: 0.5,
        })
      }

      // Subtitle: fade in from bottom
      gsap.from(subtitleRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out",
        delay: 1,
      })

      // Buttons: fade in + slide up with stagger
      if (buttonsRef.current) {
        gsap.from(buttonsRef.current.children, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.15,
          delay: 1.3,
        })
      }

      // Video container: scale from 0.9, opacity 0→1
      gsap.from(videoRef.current, {
        opacity: 0,
        scale: 0.8,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: videoRef.current,
          start: "top 85%",
          end: "top 50%",
          toggleActions: "play none none reverse",
        },
      })

      // Play button: infinite pulse
      gsap.to(playBtnRef.current, {
        scale: 1.05,
        duration: 1.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      })

      // Background gradient: subtle parallax on scroll
      gsap.to(gradientRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={ sectionRef } className="relative w-full bg-[#000000] overflow-hidden">
      {/* Background gradient */ }
      <div ref={ gradientRef } className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <Image
          src={ bgGradient }
          alt=""
          width={ 1920 }
          height={ 1080 }
          className="w-full h-auto object-cover"
          priority
        />
      </div>

      {/* Texture overlay */ }
      <div
        className="absolute inset-0 mix-blend-overlay opacity-70 pointer-events-none"
        style={ {
          backgroundImage: `url(${ texture.src })`,
          backgroundSize: "500px 500px",
          backgroundRepeat: "repeat",
        } }
      />

      {/* Hero content */ }
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Top content area */ }
        <div className="flex min-h-[420px] flex-col items-center justify-end gap-4 px-2 sm:min-h-[480px] sm:gap-6 md:min-h-[500px] md:px-7">
          {/* Badge */ }
          <div
            ref={ badgeRef }
            className="flex items-center gap-2 rounded-[12px] border border-[#2466f2] bg-[#171b21] px-4 py-2"
            style={ { boxShadow: "0px 8px 40px rgba(36,102,242,0.15)" } }
          >
            <span
              className="h-2 w-2 rounded-full bg-[#2466f2]"
              style={ { boxShadow: "0px 2px 12px rgba(36,102,242,0.5)" } }
            />
            <span className="text-sm text-[#d0d5d9]">
              30% off until 4d : 2h : 41m : 17s
            </span>
          </div>

          {/* Heading */ }
          <h1
            ref={ headingRef }
            className="max-w-[560px] lg:max-w-2xl text-center text-[32px] font-medium leading-[1.05] text-[#e0e3e5] sm:text-[40px] md:text-[48px] lg:text-[52px]"
          >
            Master Focus & Get More Done in Less Time
          </h1>

          {/* Subtitle */ }
          <p
            ref={ subtitleRef }
            className="max-w-[460px] text-center text-[15px] font-normal leading-relaxed text-[#aaaeb2] sm:text-[16px] md:text-[17px]"
          >
            A step-by-step system to eliminate procrastination, train your brain
            for deep work, and boost productivity effortlessly.
          </p>

          {/* Buttons */ }
          <div className="flex w-full max-w-md gap-3 items-center justify-center">
            <button className="rounded-[12px] bg-[#2466f2] px-5 py-3 text-[16px] font-medium text-white transition-opacity hover:opacity-90 sm:text-[17px]">
              Enroll now
            </button>
            <button className="rounded-[12px] bg-[#171b21] px-5 py-3 text-[16px] font-medium text-white transition-opacity hover:opacity-90 sm:text-[17px]">
              Curriculum
            </button>
          </div>
        </div>

        {/* Video preview */ }
        <div className="px-0 py-10 sm:px-4 sm:py-12 md:px-8 md:py-[60px] lg:px-10">
          <div
            ref={ videoRef }
            className="relative mx-auto w-full max-w-[1064px] overflow-hidden rounded-[16px] border border-[#2466f2] sm:rounded-[20px] md:rounded-[24px]"
            style={ { aspectRatio: "1064 / 599" } }
          >
            {/* Video thumbnail images */ }
            <Image
              src={ heroVideo1 }
              alt="Course preview"
              fill
              className="object-cover"
              sizes="(max-width: 1064px) 100vw, 1064px"
            />
            <Image
              src={ heroVideo2 }
              alt="Course preview overlay"
              fill
              className="object-cover"
              sizes="(max-width: 1064px) 100vw, 1064px"
            />

            {/* Dark overlay */ }
            <div className="absolute inset-0 bg-black/40" />

            {/* Play button */ }
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                ref={ playBtnRef }
                className="flex items-center justify-center rounded-full border-[6px] border-white/30 bg-white p-4 lg:p-6 backdrop-blur-[20px] transition-colors hover:bg-white/90"
                aria-label="Play video"
              >
                <Image
                  src={ iconPlayLg }
                  alt="Play"
                  width={ 40 }
                  height={ 40 }
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
