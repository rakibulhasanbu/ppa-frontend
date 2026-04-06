"use client";

import useEmblaCarousel from "embla-carousel-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image, { StaticImageData } from "next/image";
import { useCallback, useEffect, useRef } from "react";

import avatar1 from "@/assets/images/avatar-1.jpg";
import avatar2 from "@/assets/images/avatar-2.jpg";
import avatar4 from "@/assets/images/avatar-4.jpg";
import avatar5 from "@/assets/images/avatar-5.jpg";
import contentImg2 from "@/assets/images/content-img-2.jpg";
import iconPlay from "@/assets/images/icon-play.svg";
import testimonialVideo2 from "@/assets/images/testimonial-video-2.jpg";
import videoTestimonial from "@/assets/images/video-testimonial.jpg";
import { ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface TextTestimonial {
  type: "text";
  avatar: StaticImageData;
  quote: string;
  name: string;
  profession: string;
}

interface VideoTestimonial {
  type: "video";
  avatar: StaticImageData;
  bg: StaticImageData;
  name: string;
  profession: string;
}

type Testimonial = TextTestimonial | VideoTestimonial;

const testimonials: Testimonial[] = [
  {
    type: "text",
    avatar: avatar1,
    quote:
      "As someone who juggles multiple projects, staying focused was always a challenge. This course gave me the tools to cut through distractions and work with absolute clarity. My productivity has never been better!",
    name: "Alex Carter",
    profession: "Freelance Designer",
  },
  {
    type: "video",
    avatar: avatar4,
    bg: videoTestimonial,
    name: "Daniel Foster",
    profession: "Content creator",
  },
  {
    type: "text",
    avatar: avatar2,
    quote:
      "I never realized how much distractions were holding me back. After applying the deep work techniques, I feel more in control of my time and energy. My efficiency has doubled!",
    name: "Mark Davidson",
    profession: "Software Developer",
  },
  {
    type: "video",
    avatar: avatar5,
    bg: testimonialVideo2,
    name: "Tom David",
    profession: "Entrepreneur",
  },
  {
    type: "text",
    avatar: contentImg2,
    quote:
      "Procrastination controlled my life—until now. The strategies in this course helped me break free from constant delays and finally take action. My productivity has skyrocketed!",
    name: "James Reynolds",
    profession: "Entrepreneur",
  },
];

function TextCard ({ data }: { data: TextTestimonial }) {
  return (
    <div className="flex h-[min(400px,70vh)] w-[min(308px,calc(100vw-2rem))] max-w-[308px] shrink-0 flex-col gap-6 rounded-[20px] border border-[#2466f2] bg-[#111214] px-5 py-6 sm:h-[400px] sm:rounded-[24px] sm:px-6 sm:py-8">
      <Image
        src={ data.avatar }
        alt={ data.name }
        width={ 40 }
        height={ 40 }
        className="rounded-full object-cover w-[40px] h-[40px]"
      />
      <p className="text-[17px] font-normal text-[#aaaeb2] leading-[1.35]">
        { data.quote }
      </p>
      <div className="mt-auto">
        <p className="text-[20px] font-medium text-[#d0d5d9]">{ data.name }</p>
        <p className="text-[15px] font-normal text-[#aaaeb2]">
          { data.profession }
        </p>
      </div>
    </div>
  );
}

function VideoCard ({ data }: { data: VideoTestimonial }) {
  return (
    <div className="relative flex h-[min(400px,70vh)] w-[min(308px,calc(100vw-2rem))] max-w-[308px] shrink-0 flex-col overflow-clip rounded-[20px] border border-[#2466f2] sm:h-[400px] sm:rounded-[24px]">
      <Image
        src={ data.bg }
        alt={ data.name }
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/20" />

      {/* Play button */ }
      <div className="absolute inset-0 flex items-center justify-center">
        <button className="bg-white backdrop-blur-[10px] border-[3px] border-white/30 p-4 rounded-full">
          <Image
            src={ iconPlay }
            alt="Play"
            width={ 28 }
            height={ 28 }
          />
        </button>
      </div>

      {/* Avatar top-left */ }
      <div className="relative z-10 p-6">
        <Image
          src={ data.avatar }
          alt={ data.name }
          width={ 40 }
          height={ 40 }
          className="rounded-full object-cover w-[40px] h-[40px]"
        />
      </div>

      {/* Name + Profession bottom */ }
      <div className="relative z-10 mt-auto p-6">
        <p className="text-[20px] font-medium text-[#f5f6f7]">{ data.name }</p>
        <p className="text-[15px] font-normal text-[#e0e3e5]">
          { data.profession }
        </p>
      </div>
    </div>
  );
}

export default function TestimonialsSection () {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const [ emblaRef, emblaApi ] = useEmblaCarousel({
    align: "start",
    loop: true,
    dragFree: true,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [ emblaApi ]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [ emblaApi ]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title fade in + slide up
      if (titleRef.current) {
        gsap.from(titleRef.current.children, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      }

      // Cards stagger fade in from right
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll(".testimonial-card");
        gsap.from(cards, {
          x: 80,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      }

      // Navigation buttons fade in
      if (navRef.current) {
        gsap.from(navRef.current.children, {
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: navRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      ref={ sectionRef }
      className="flex w-full min-w-0 flex-col items-center overflow-x-hidden py-12 sm:py-16 md:py-20"
    >
      {/* Section Title */ }
      <div
        ref={ titleRef }
        className="flex flex-col items-center gap-6 px-4 py-20 sm:gap-8 sm:px-6 sm:py-24 md:px-10 md:py-32 lg:py-[160px]"
      >
        <div className="flex items-center gap-2 bg-[#171b21] border border-[#2466f2] rounded-[12px] px-4 py-2">
          <span className="w-2 h-2 rounded-full bg-[#2466f2]" />
          <span className="text-sm text-[#d0d5d9]">Testimonials</span>
        </div>
        <h2 className="max-sm:max-w-[400px] max-w-md text-center text-[28px] font-medium leading-[1.15] text-[#e0e3e5] sm:text-4xl md:text-5xl lg:text-[52px]">
          Real Results from Real People
        </h2>
      </div>

      {/* Carousel Container */ }
      <div className="flex w-full min-w-0 flex-col gap-6 sm:gap-8">
        {/* Header row */ }
        <div className="flex flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-[22px] font-medium text-[#d0d5d9] sm:text-[24px] md:text-[28px]">
            Join with 5K other students
          </p>
          <div ref={ navRef } className="flex shrink-0 gap-2">
            <button
              onClick={ scrollPrev }
              className="bg-[#171b21] p-4 rounded-full"
            >
              <ChevronLeft className="size-5 lg:size-6" />
            </button>
            <button
              onClick={ scrollNext }
              className="bg-[#171b21] p-4 rounded-full"
            >
              <ChevronRight className="size-5 lg:size-6" />
            </button>
          </div>
        </div>

        {/* Testimonial cards */ }
        <div className="min-w-0 overflow-hidden pl-4 sm:pl-6" ref={ emblaRef }>
          <div ref={ cardsRef } className="flex gap-3 sm:gap-4">
            { testimonials.map((testimonial, index) => (
              <div key={ index } className="testimonial-card flex-[0_0_auto]">
                { testimonial.type === "text" ? (
                  <TextCard data={ testimonial } />
                ) : (
                  <VideoCard data={ testimonial } />
                ) }
              </div>
            )) }
          </div>
        </div>
      </div>
    </section>
  );
}
