"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const SLIDE_DURATION = 6000
const TEXT_FADE_DURATION = 500



export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTextVisible, setIsTextVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  const slidesLen = 3
  const intervalRef = useRef(null)
  const progressRef = useRef(null)

  const touchStartX = useRef(null)
  const touchEndX = useRef(null)
  const SWIPE_THRESHOLD = 70

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slidesLen)
    setProgress(0)
  }, [slidesLen])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slidesLen) % slidesLen)
    setProgress(0)
  }, [slidesLen])

  useEffect(() => {
    let startTime = Date.now()

    progressRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime
      const percent = Math.min((elapsed / SLIDE_DURATION) * 100, 100)
      setProgress(percent)
    }, 50)

    const fadeTimeout = setTimeout(() => {
      setIsTextVisible(false)
    }, SLIDE_DURATION - TEXT_FADE_DURATION)

    intervalRef.current = setTimeout(() => {
      setIsTextVisible(true)
      nextSlide()
    }, SLIDE_DURATION)

    return () => {
      clearTimeout(intervalRef.current)
      clearInterval(progressRef.current)
      clearTimeout(fadeTimeout)
    }
  }, [currentSlide, nextSlide])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }
  
  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX
  }
  
  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return
  
    const distance = touchStartX.current - touchEndX.current
  
    if (Math.abs(distance) > SWIPE_THRESHOLD) {
      if (distance > 0) {
        nextSlide()
      } else {
        prevSlide()
      }
    }
  
    touchStartX.current = null
    touchEndX.current = null
  }
  

  return (
    <div
      className="relative h-200 sm:h-220 overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      
      {/* SLIDE 1 */}
      <SlideWrapper
        active={currentSlide === 0}
        image="/turkish-copper-kitchen.png?height=1080&width=1920"
        isTextVisible={isTextVisible}
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Geleneksel Lezzetler
        </h1>

        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Özenle hazırlanan geleneksel tatlarıyla unutulmaz bir deneyim yaşayın
        </p>

        <Link href="/menu">
          <SmartButton className="text-white hover:scale-105 duration-300 transition-all rounded-full  bg-linear-to-br
            from-green-900
            via-green-700
            to-green-900
            hover:brightness-110
            shadow-lg">
            Menümüzü İnceleyin
          </SmartButton>
        </Link>
      </SlideWrapper>

      {/* SLIDE 2 */}
      <SlideWrapper
        active={currentSlide === 1}
        image="/turkish-kebab-dishes.png?height=1080&width=1920"
        isTextVisible={isTextVisible}
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Sıcak ve Samimi Atmosfer
        </h1>

        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Ailenizle keyifli anlar geçirebileceğiniz sıcak ortamımız
        </p>

        <Link href="/iletisim#harita">
          <SmartButton

            className="text-white hover:scale-105 duration-300 transition-all rounded-full  bg-linear-to-br
            from-yellow-600
            via-yellow-500
            to-yellow-600
            hover:brightness-110
            shadow-lg"
          >
            Dükkanımızın Konumu
          </SmartButton>
        </Link>
      </SlideWrapper>

      {/* SLIDE 3 */}
      <SlideWrapper
        active={currentSlide === 2}
        image="/turkish-kitchen-traditional.png?height=1080&width=1920"
        isTextVisible={isTextVisible}
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Ev Yapımı Tatlılarımız
        </h1>

        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Geleneksel tariflerle hazırlanan taze tatlılar
        </p>

        <Link href="/hakkimizda">
          <SmartButton className="bg-white hover:scale-105 duration-300 transition-all rounded-full  bg-linear-to-br
            from-blue-600
            via-blue-400
            to-blue-600
            hover:brightness-110
            shadow-lg">
            Hakkımızda
          </SmartButton>
        </Link>
      </SlideWrapper>

      {/* NAVIGATION */}
      <button
        onClick={prevSlide}
        className="hidden lg:block absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 text-white p-2 rounded-full z-20"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        className="hidden lg:block absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 text-white p-2 rounded-full z-20"
      >
        <ChevronRight size={24} />
      </button>

      {/* DOTS */}
      <div className="select-none absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        {[0, 1, 2].map((index) => {
          const isActive = index === currentSlide

          return (
            <div
              key={index}
            // onClick={() => {
            //   setCurrentSlide(index)
            //   setProgress(0)
            // }}
              className={`cursor-default transition-all duration-300 ${
                isActive
                  ? "w-14 h-3 rounded-full bg-gray-400/40 overflow-hidden"
                  : "w-3 h-3 rounded-full bg-gray-400"
              }`}
            >
              {isActive && (
                <div
                  className="h-full bg-white transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ================= SMART BUTTON ================= */

function SmartButton({ children, className = "", bgImage }) {
  return (
    <Button
      size="lg"
      className={`relative overflow-hidden px-8 py-3 font-semibold ${className}`}
      style={
        bgImage
          ? {
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : {}
      }
    >
      {children}
    </Button>
  )
}

/* ================= WRAPPER ================= */

function SlideWrapper({ active, image, isTextVisible, children }) {
  return (
    <div
      className={`absolute inset-0 transition-opacity duration-700 ${
        active ? "opacity-100 z-10" : "opacity-0 z-0"
      }`}
    >
      <div
        className={`w-full h-full bg-cover bg-center bg-no-repeat transition-transform duration-6000 ease-linear ${
          active ? "scale-110" : "scale-100"
        }`}
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={`text-center text-white max-w-4xl px-4 transition-all duration-500 ${
              active && isTextVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}