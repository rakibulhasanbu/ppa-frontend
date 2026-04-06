"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

import iconCheckSm from "@/assets/images/icon-check-sm.svg"
import iconPlaySm from "@/assets/images/icon-play-sm.svg"
import { ChevronDown, ChevronUp, Play } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

interface Video {
  name: string
  duration: string
  preview?: boolean
}

interface Module {
  title: string
  duration: string
  videos: Video[]
}

const modules: Module[] = [
  {
    title: "Module 1: Foundations of Deep Work",
    duration: "1.7h of video",
    videos: [
      { name: "Understanding Focus & Distraction", duration: "14:23", preview: true },
      { name: "The Science Behind Deep Work", duration: "22:51" },
      { name: "Identifying Your Productivity Killers", duration: "34:42" },
      { name: "How to Strengthen Your Attention Span", duration: "27:08" },
    ],
  },
  {
    title: "Module 2: Building Your Deep Work Routine",
    duration: "1.3h of video",
    videos: [],
  },
  {
    title: "Module 3: Eliminating Procrastination",
    duration: "1.5h of video",
    videos: [],
  },
  {
    title: "Module 4: Advanced Focus & Productivity Hacks",
    duration: "1.2h of video",
    videos: [],
  },
]

const features = [
  "6h of videos - Step-by-step deep work strategies.",
  "Templates & Trackers – Stay on track effortlessly.",
  "Live Q&As – Expert guidance & accountability.",
  "Exclusive Community – Connect with others.",
]

export default function CurriculumSection () {
  const [ openIndex, setOpenIndex ] = useState(0)

  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const accordionRef = useRef<HTMLDivElement>(null)
  const sidebarRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title fade in
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        })
      }

      // Accordion items stagger slide up
      if (accordionRef.current) {
        const items = accordionRef.current.querySelectorAll(".accordion-item")
        gsap.from(items, {
          opacity: 0,
          y: 60,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: accordionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        })
      }

      // Sticky card slide in from right with scale
      if (sidebarRef.current) {
        gsap.from(sidebarRef.current, {
          opacity: 0,
          x: 80,
          scale: 0.92,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sidebarRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        })
      }

      // Features stagger fade in
      if (featuresRef.current) {
        const items = featuresRef.current.querySelectorAll(".feature-item")
        gsap.from(items, {
          opacity: 0,
          y: 20,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        })
      }

      // Button pulse glow on scroll enter
      if (buttonRef.current) {
        gsap.fromTo(
          buttonRef.current,
          { boxShadow: "0 0 0px 0px rgba(36, 102, 242, 0)" },
          {
            boxShadow: "0 0 24px 8px rgba(36, 102, 242, 0.4)",
            duration: 0.8,
            ease: "power2.inOut",
            yoyo: true,
            repeat: 1,
            scrollTrigger: {
              trigger: buttonRef.current,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="curriculum"
      ref={ sectionRef }
      className="flex w-full min-w-0 flex-col items-center py-12 sm:py-16 md:py-20"
    >
      {/* Section Title */ }
      <div
        ref={ titleRef }
        className="flex flex-col items-center gap-6 px-4 pb-10 pt-20 text-center sm:gap-8 sm:px-6 sm:pb-12 sm:pt-24 md:px-10 md:pb-[60px] md:pt-[160px]"
      >
        <span
          className="inline-flex items-center gap-2 rounded-[12px] border border-[#2466f2] bg-[#171b21] px-4 py-2 text-[15px] text-[#d0d5d9]"
          style={ { boxShadow: "0px 8px 40px rgba(36,102,242,0.15)" } }
        >
          <span
            className="inline-block h-2 w-2 rounded-full bg-[#2466f2]"
            style={ { boxShadow: "0 2px 12px rgba(36,102,242,0.5)" } }
          />
          Course Curriculum
        </span>
        <h2 className="max-md:max-w-[640px] max-w-2xl text-center text-[26px] font-medium leading-[1.15] text-[#e0e3e5] sm:text-3xl md:text-4xl lg:text-[40px]">
          Mastering Deep Work: A Structured Path to Peak Productivity
        </h2>
      </div>

      {/* Content */ }
      <div className="flex w-full min-w-0 flex-col items-stretch justify-center gap-10 px-0 lg:flex-row lg:items-start lg:gap-[60px]">
        {/* Left: Accordion */ }
        <div
          ref={ accordionRef }
          className="flex min-w-0 w-full flex-1 flex-col pt-0 lg:max-w-[560px] lg:pt-[100px]"
        >
          { modules.map((mod, idx) => (
            <div
              key={ idx }
              className="accordion-item"
              style={ { borderBottom: "1px solid rgba(36,102,242,0)" } }
            >
              {/* Accordion Header */ }
              <button
                onClick={ () => setOpenIndex(openIndex === idx ? -1 : idx) }
                className="flex w-full min-w-0 cursor-pointer flex-row items-center gap-4 px-4 py-6 sm:gap-8 sm:px-6 sm:py-8 md:gap-10"
              >
                <div className="flex min-w-0 flex-1 flex-col items-start gap-1 text-left">
                  <span className="text-[17px] font-medium text-[#d0d5d9] sm:text-[18px] md:text-[20px]">
                    { mod.title }
                  </span>
                  <span className="text-[15px] text-[#aaaeb2]">{ mod.duration }</span>
                </div>
                { openIndex === idx ? (
                  <ChevronUp className="size-5 lg:size-6" />
                ) : (
                  <ChevronDown className="size-5 lg:size-6" />
                ) }
              </button>

              {/* Accordion Content */ }
              { openIndex === idx && mod.videos.length > 0 && (
                <div className="flex flex-col px-6 pb-4">
                  { mod.videos.map((video, vIdx) => (
                    <div
                      key={ vIdx }
                      className="flex min-w-0 flex-col gap-3 border-b border-[#1e2228] py-6 sm:flex-row sm:items-center sm:gap-4 sm:py-8"
                    >
                      {/* Play button */ }
                      <div
                        className={ `flex items-center justify-center rounded-full border-2 border-white/30 bg-white p-1.5 ${ !video.preview ? " opacity-20" : ""
                          }` }
                      >
                        <Play className="size-5 text-[#669eff] fill-current" />
                      </div>

                      {/* Video name */ }
                      <span className="min-w-0 flex-1 text-[15px] text-[#aaaeb2] sm:text-[17px]">
                        { video.name }
                      </span>

                      {/* Preview button + Duration */ }
                      <div className="flex shrink-0 flex-row flex-wrap items-center gap-2 sm:gap-3">
                        { video.preview && (
                          <button className="cursor-pointer rounded-full bg-[#171b21] px-4 py-1 text-[15px] text-[#669eff]">
                            Preview
                          </button>
                        ) }
                        <span className="text-[17px] text-[#aaaeb2]">
                          { video.duration }
                        </span>
                      </div>
                    </div>
                  )) }
                </div>
              ) }
            </div>
          )) }
        </div>

        {/* Right: Sticky Sidebar — below accordion on small screens */ }
        <div className="relative min-w-0 w-full flex-1 px-4 pb-8 lg:sticky lg:top-0 lg:max-w-[440px] lg:px-0 lg:pb-0 lg:pt-[100px]">
          <div
            ref={ sidebarRef }
            className="flex flex-col gap-16 overflow-clip rounded-[24px] border border-[#2466f2] bg-[#111214] px-8 pt-10 pb-8"
          >
            <h3 className="text-[28px] font-medium leading-[1.15] text-[#d0d5d9]">
              Not only video lessons!
            </h3>

            {/* Features List */ }
            <div ref={ featuresRef } className="flex flex-col gap-6">
              { features.map((feat, idx) => (
                <div
                  key={ idx }
                  className="feature-item flex flex-row items-center gap-3"
                >
                  <div className="flex items-center justify-center rounded-full border border-[#2466f2] bg-[#171b21] p-2 shadow">
                    <Image
                      src={ iconCheckSm }
                      alt="check"
                      width={ 16 }
                      height={ 16 }
                    />
                  </div>
                  <span className="flex-1 text-[15px] text-[#aaaeb2]">{ feat }</span>
                </div>
              )) }
            </div>

            {/* Enroll Button */ }
            <button
              ref={ buttonRef }
              className="w-full cursor-pointer rounded-[12px] bg-[#2466f2] px-5 py-3 text-[17px] font-medium text-white"
            >
              Enroll now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
