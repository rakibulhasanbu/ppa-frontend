"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import iconHexagonPlus from "@/assets/images/icon-hexagon-plus.svg"
import iconCheckSm from "@/assets/images/icon-check-sm.svg"

gsap.registerPlugin(ScrollTrigger)

const features = [
  "6h of videos - Step-by-step deep work strategies.",
  "Templates & Trackers – Stay on track effortlessly.",
  "Live Q&As – Expert guidance & accountability.",
  "Exclusive Community – Connect with others.",
]

const bonuses = [
  "Bonus: 1:1 coaching session to boost focus.",
  "Discount: Save 30% when you enroll now!",
]

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
  const priceRef = useRef<HTMLSpanElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const [countdown, setCountdown] = useState({ d: 4, h: 2, m: 41, s: 17 })

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        let { d, h, m, s } = prev
        s -= 1
        if (s < 0) {
          s = 59
          m -= 1
        }
        if (m < 0) {
          m = 59
          h -= 1
        }
        if (h < 0) {
          h = 23
          d -= 1
        }
        if (d < 0) {
          return { d: 0, h: 0, m: 0, s: 0 }
        }
        return { d, h, m, s }
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left container slides in from left
      if (leftRef.current) {
        gsap.from(leftRef.current, {
          opacity: 0,
          x: -80,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        })
      }

      // Right card scales from 0.95
      if (rightRef.current) {
        gsap.from(rightRef.current, {
          opacity: 0,
          scale: 0.95,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rightRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        })
      }

      // Price counter animate
      if (priceRef.current) {
        const target = { val: 500 }
        gsap.to(target, {
          val: 349,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: priceRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            if (priceRef.current) {
              priceRef.current.textContent = `$${Math.round(target.val)}`
            }
          },
        })
      }

      // Button glow pulse
      if (buttonRef.current) {
        gsap.fromTo(
          buttonRef.current,
          { boxShadow: "0 0 0px 0px rgba(36, 102, 242, 0)" },
          {
            boxShadow: "0 0 24px 8px rgba(36, 102, 242, 0.4)",
            duration: 0.8,
            ease: "power2.inOut",
            yoyo: true,
            repeat: -1,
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

  const pad = (n: number) => String(n).padStart(2, "0")

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="flex w-full min-w-0 flex-col items-stretch justify-center gap-4 py-16 sm:py-20 md:py-24 lg:flex-row lg:items-start lg:py-[120px]"
    >
      {/* Left: CTA Container */}
      <div
        ref={leftRef}
        className="flex min-w-0 flex-1 flex-col justify-center gap-10 self-stretch rounded-[20px] bg-[#111214] px-6 py-8 sm:gap-12 sm:rounded-[24px] sm:px-10 sm:py-10 md:gap-[60px] md:px-14 lg:px-[60px]"
      >
        {/* Title area */}
        <div className="flex flex-col gap-5">
          <span
            className="inline-flex w-fit items-center gap-2 rounded-[12px] border border-[#2466f2] bg-[#171b21] px-4 py-2 text-[15px] text-[#d0d5d9]"
            style={{ boxShadow: "0px 8px 40px rgba(36,102,242,0.15)" }}
          >
            <span
              className="inline-block h-2 w-2 rounded-full bg-[#2466f2]"
              style={{ boxShadow: "0 0 6px rgba(36,102,242,0.6)" }}
            />
            Introducing
          </span>
          <h2 className="text-[28px] font-medium leading-[1.15] text-[#e0e3e5] sm:text-3xl md:text-4xl lg:text-[40px]">
            The Deep Work Blueprint
          </h2>
          <p className="text-[17px] text-[#d0d5d9]">
            What extra you will get if you enroll now
          </p>
        </div>

        {/* Bonus features */}
        <div className="flex flex-col gap-6">
          {bonuses.map((bonus, idx) => (
            <div key={idx} className="flex flex-row items-center gap-3">
              <div
                className="flex items-center justify-center rounded-full border border-[#2466f2] bg-[#171b21] p-2"
                style={{ boxShadow: "0 4px 32px rgba(36,102,242,0.15)" }}
              >
                <Image
                  src={iconHexagonPlus}
                  alt="bonus"
                  width={16}
                  height={16}
                />
              </div>
              <span className="text-[15px] text-[#aaaeb2]">{bonus}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Pricing Card */}
      <div
        ref={rightRef}
        className="flex min-w-0 w-full max-w-[480px] flex-1 flex-col gap-10 overflow-clip rounded-[20px] border border-[#2466f2] bg-[#111214] px-6 pb-8 pt-8 sm:gap-12 sm:rounded-[24px] sm:px-8 sm:pb-8 sm:pt-10 md:gap-16"
      >
        {/* Pricing header */}
        <div className="flex flex-col gap-10">
          {/* Price row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span
                ref={priceRef}
                className="text-[40px] font-medium text-[#d0d5d9] sm:text-[48px] md:text-[52px]"
              >
                $349
              </span>
              <span className="relative text-[28px] font-medium text-[#aaaeb2]">
                $500
                <span
                  className="absolute top-1/2 left-0 block h-[2px] w-full bg-[#ff1818]"
                  style={{ transform: "rotate(-10deg)" }}
                />
              </span>
            </div>
            <span className="rounded-[12px] bg-[#2466f2] px-4 py-2 text-[15px] font-medium text-white">
              30% off
            </span>
          </div>

          {/* Countdown */}
          <p className="text-[17px] text-[#d0d5d9]">
            30% off until {countdown.d}d : {pad(countdown.h)}h : {pad(countdown.m)}m : {pad(countdown.s)}s
          </p>
        </div>

        {/* Features */}
        <div className="flex flex-col gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="flex flex-row items-center gap-3"
            >
              <div
                className="flex items-center justify-center rounded-full border border-[#2466f2] bg-[#171b21] p-2"
                style={{ boxShadow: "0 4px 32px rgba(36,102,242,0.15)" }}
              >
                <Image
                  src={iconCheckSm}
                  alt="check"
                  width={16}
                  height={16}
                />
              </div>
              <span className="flex-1 text-[15px] text-[#aaaeb2]">{feat}</span>
            </div>
          ))}
        </div>

        {/* Enroll Button */}
        <button
          ref={buttonRef}
          className="w-full cursor-pointer rounded-[12px] bg-[#2466f2] px-5 py-3 text-[17px] font-medium text-white"
        >
          Enroll now
        </button>
      </div>
    </section>
  )
}
