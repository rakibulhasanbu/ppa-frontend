"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import avatar1 from "@/assets/images/avatar-1.jpg"
import avatar2 from "@/assets/images/avatar-2.jpg"
import avatar3 from "@/assets/images/avatar-3.jpg"
import arrowRight from "@/assets/images/arrow-right.svg"

gsap.registerPlugin(ScrollTrigger)

const avatars = [avatar1, avatar2, avatar3]

const footerLinks = [
  "Terms & conditions",
  "Refund policy",
  "Pricing",
  "Support",
]

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Footer content fades in on scroll
      if (contentRef.current) {
        gsap.from(contentRef.current, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer
      ref={sectionRef}
      className="flex w-full min-w-0 flex-col items-center overflow-x-hidden overflow-y-clip bg-[#111214] px-4 sm:px-6 md:px-10"
    >
      {/* Footer Content */}
      <div
        ref={contentRef}
        className="flex w-full max-w-[1280px] flex-col items-start gap-10 py-16 sm:gap-12 sm:py-20 md:flex-row md:items-center md:justify-between"
      >
        {/* Left */}
        <div className="flex min-w-0 flex-col gap-5">
          <h2 className="max-w-[260px] text-[28px] font-medium leading-[1.15] text-[#e0e3e5] sm:text-3xl md:text-4xl lg:text-[40px]">
            The Deep Work Blueprint
          </h2>
          <p className="text-[17px] leading-[1.35] text-[#aaaeb2]">
            Master Focus & Get More Done in Less Time
          </p>
        </div>

        {/* Right: Blue Card */}
        <div className="flex h-[180px] w-full max-w-[320px] flex-col justify-between rounded-[20px] bg-[#2466f2] p-5 sm:rounded-[24px]">
          {/* Top row */}
          <div className="flex items-center justify-between">
            {/* Avatar group */}
            <div className="flex items-center">
              {avatars.map((src, idx) => (
                <div
                  key={idx}
                  className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#2466f2]"
                  style={{ marginLeft: idx > 0 ? -8 : 0 }}
                >
                  <Image
                    src={src}
                    alt={`avatar ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Arrow button */}
            <div className="flex items-center justify-center rounded-full bg-white p-2">
              <Image
                src={arrowRight}
                alt="arrow right"
                width={24}
                height={24}
              />
            </div>
          </div>

          {/* Bottom text */}
          <p className="text-[17px] text-white">
            Join with 5K other students
          </p>
        </div>
      </div>

      {/* Footer Links */}
      <div
        className="flex w-full max-w-[1280px] flex-col gap-6 border-t border-transparent pb-12 pt-8 sm:flex-row sm:items-center sm:justify-between sm:pb-[60px]"
        style={{
          borderImage: "linear-gradient(to right, transparent, #2466f2, transparent) 1",
        }}
      >
        {/* Left */}
        <span className="text-[14px] text-[#d0d5d9] sm:text-[15px]">
          © Copyright 2024, All Rights Reserved
        </span>

        {/* Right */}
        <div className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-8">
          {footerLinks.map((link, idx) => (
            <a
              key={idx}
              href="#"
              className="text-[15px] text-[#d0d5d9] hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
