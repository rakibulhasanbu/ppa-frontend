"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import iconBulb from "@/assets/images/icon-bulb.svg"
import iconBrain from "@/assets/images/icon-brain.svg"
import iconCheckFilled from "@/assets/images/icon-check-filled.svg"
import iconRoute from "@/assets/images/icon-route.svg"

gsap.registerPlugin(ScrollTrigger)

const benefits = [
  {
    icon: iconBulb,
    text: "Develop laser-sharp focus & eliminate distractions.",
  },
  {
    icon: iconBrain,
    text: "Master deep work techniques for smarter productivity.",
  },
  {
    icon: iconCheckFilled,
    text: "Overcome procrastination & get more done.",
  },
  {
    icon: iconRoute,
    text: "Build lasting habits for long-term success.",
  },
]

export default function BenefitsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const benefitRefs = useRef<(HTMLDivElement | null)[]>([])
  const dotRefs = useRef<(HTMLDivElement | null)[]>([])
  const lineRefs = useRef<(HTMLDivElement | null)[]>([])
  const iconRefs = useRef<(HTMLDivElement | null)[]>([])
  const textRefs = useRef<(HTMLParagraphElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          opacity: 0,
          y: 60,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        })
      }

      // Each benefit point animation
      benefitRefs.current.forEach((benefit, i) => {
        if (!benefit) return

        const dot = dotRefs.current[i]
        const line = lineRefs.current[i]
        const icon = iconRefs.current[i]
        const text = textRefs.current[i]

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: benefit,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          delay: i * 0.2,
        })

        // Blue dot scales from 0 with glow pulse
        if (dot) {
          tl.fromTo(
            dot,
            { scale: 0, boxShadow: "0 0 0px 0px #2466f2" },
            {
              scale: 1,
              boxShadow: "0 0 44px -3px #2466f2",
              duration: 0.5,
              ease: "back.out(1.7)",
            },
            0
          )
        }

        // Gradient line draws from top to bottom
        if (line) {
          tl.fromTo(
            line,
            { clipPath: "inset(0 0 100% 0)" },
            {
              clipPath: "inset(0 0 0% 0)",
              duration: 0.8,
              ease: "power2.inOut",
            },
            0.2
          )
        }

        // Icon circle rotates slightly and scales in
        if (icon) {
          tl.fromTo(
            icon,
            { scale: 0, rotation: -5 },
            {
              scale: 1,
              rotation: 0,
              duration: 0.6,
              ease: "back.out(1.4)",
            },
            0.3
          )
        }

        // Text fades in from right
        if (text) {
          tl.fromTo(
            text,
            { opacity: 0, x: 40 },
            {
              opacity: 1,
              x: 0,
              duration: 0.6,
              ease: "power3.out",
            },
            0.4
          )
        }
      })

      // Scrub animation for connector lines tied to scroll
      lineRefs.current.forEach((line) => {
        if (!line) return
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: line,
              start: "top 80%",
              end: "bottom 60%",
              scrub: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="flex w-full min-w-0 flex-col items-center py-12 sm:py-16 md:py-20">
      {/* Section Title */}
      <div
        ref={titleRef}
        className="flex flex-col items-center gap-6 px-4 py-20 sm:gap-8 sm:px-6 sm:py-24 md:px-10 md:py-32 lg:py-[160px]"
      >
        {/* Badge */}
        <div
          className="flex items-center gap-2 rounded-[12px] border px-4 py-2"
          style={{
            backgroundColor: "#171b21",
            borderColor: "#2466f2",
            boxShadow: "0 0 44px -3px #2466f2",
          }}
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: "#2466f2" }}
          />
          <span className="text-sm" style={{ color: "#d0d5d9" }}>
            The Deep Work Blueprint
          </span>
        </div>

        {/* Heading */}
        <h2
          className="max-w-[600px] text-center text-[28px] font-medium leading-[1.15] sm:text-3xl md:text-4xl lg:text-[40px]"
          style={{ color: "#e0e3e5" }}
        >
          A self-paced, results-driven course designed to help you
        </h2>
      </div>

      {/* Benefits List */}
      <div className="flex w-full max-w-[380px] flex-col gap-6 px-4 sm:gap-8 sm:px-0">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            ref={(el) => {
              benefitRefs.current[index] = el
            }}
            className="flex items-center gap-6 sm:gap-10 md:gap-[60px]"
          >
            {/* Left: Connector column */}
            <div className="flex flex-col items-center gap-8 self-stretch">
              {/* Dot */}
              <div
                ref={(el) => {
                  dotRefs.current[index] = el
                }}
                className="h-5 w-5 shrink-0 rounded-full"
                style={{
                  backgroundColor: "#2466f2",
                  boxShadow: "0 0 44px -3px #2466f2",
                }}
              />
              {/* Line */}
              <div
                ref={(el) => {
                  lineRefs.current[index] = el
                }}
                className="w-[2px] flex-1"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent, #2466f2, transparent)",
                  transformOrigin: "top center",
                }}
              />
            </div>

            {/* Right: Content */}
            <div className="flex flex-1 flex-col gap-5 py-5">
              {/* Icon circle */}
              <div
                ref={(el) => {
                  iconRefs.current[index] = el
                }}
                className="flex h-[68px] w-[68px] items-center justify-center rounded-full border p-5"
                style={{
                  backgroundColor: "#171b21",
                  borderColor: "#2466f2",
                  boxShadow: "0px 8px 40px rgba(36,102,242,0.15)",
                }}
              >
                <Image
                  src={benefit.icon}
                  alt=""
                  width={28}
                  height={28}
                />
              </div>

              {/* Text */}
              <p
                ref={(el) => {
                  textRefs.current[index] = el
                }}
                className="text-[18px] font-normal leading-[1.35] sm:text-[20px] md:text-[22px] lg:text-[24px]"
                style={{ color: "#d0d5d9" }}
              >
                {benefit.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
