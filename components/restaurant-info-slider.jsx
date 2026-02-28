"use client"
import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight, Clock, Users, Award, MapPin } from "lucide-react"
import Image from "next/image"

const restaurantInfo = [
  {
    icon: <Award className="w-12 h-12 text-yellow-500" />,
    title: "25 Yıllık Deneyim",
    description:
      "1999'dan beri Diyarbakır'ın eşsiz lezzetlerini Tokat'a taşıyoruz. Geleneksel tariflerimiz nesilden nesile aktarılmıştır.",
    image: "/turkish-copper-kitchen.png",
  },
  {
    icon: <Users className="w-12 h-12 text-blue-500" />,
    title: "Aile İşletmesi",
    description:
      "Yemeklerimizde her tabağa sevgi ve özen katıyoruz. Misafirlerimiz bizim için ailemizin bir parçası ve başımızın tacı.",
    image: "/turkish-restaurant-interior.png",
  },
  {
    icon: <Clock className="w-12 h-12 text-green-500" />,
    title: "Taze Malzemeler",
    description:
      "Her gün taze getirilen malzemelerle, geleneksel yöntemlerle hazırlanan yemeklerimiz damaklarda unutulmaz tatlar bırakır.",
    image: "/placeholder.svg",
  },
  {
    icon: <MapPin className="w-12 h-12 text-red-500" />,
    title: "Diyarbakır'dan Tokat'a",
    description:
      "Mezopotamya'nın bereketli topraklarından gelen lezzetleri, Tokat'ın sıcak misafirperverliğiyle buluşturuyoruz.",
    image: "/diyarbakir-restaurant.png",
  },
]

export default function RestaurantInfoSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const timerRef = useRef(null)

  // SWIPE refs
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  /* ================= AUTOPLAY ================= */

  const startAutoPlay = () => {
    if (timerRef.current) clearInterval(timerRef.current)

    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % restaurantInfo.length)
    }, 5000)
  }

  useEffect(() => {
    startAutoPlay()
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const resetAutoPlay = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    startAutoPlay()
  }

  /* ================= NAVIGATION ================= */

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % restaurantInfo.length)
    resetAutoPlay()
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + restaurantInfo.length) % restaurantInfo.length)
    resetAutoPlay()
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
    resetAutoPlay()
  }

  /* ================= MOBILE SWIPE ================= */

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current
    const threshold = 70 // yanlış kaymaları engeller

    if (Math.abs(distance) < threshold) return

    if (distance > 0) {
      nextSlide()
    } else {
      prevSlide()
    }
  }

  return (
    <section className="select-none pt-5 pb-20 bg-neutral-800">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 text-white">
          Hikayemiz
        </h2>

        <div className="relative max-w-6xl mx-auto">
          <div
            className="overflow-hidden rounded-2xl bg-neutral-900 shadow-2xl"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex w-full transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {restaurantInfo.map((info, index) => (
                <div key={index} className="w-full shrink-0 px-0 sm:pr-3">
                  <div className="grid md:grid-cols-2 gap-8 p-8 md:pr-12">
                    <div className="flex flex-col px-0 sm:px-10 justify-center space-y-6">
                      <div className="flex items-center space-x-4">
                        {info.icon}
                        <h3 className="text-3xl font-bold text-white">
                          {info.title}
                        </h3>
                      </div>
                      <p className="text-lg text-gray-300 leading-relaxed">
                        {info.description}
                      </p>
                    </div>

                    <div className="relative">
                      <Image
                        src={info.image || "/placeholder.svg"}
                        alt={info.title}
                        width={500}
                        height={400}
                        className="w-full h-80 object-cover rounded-xl shadow-lg"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-gray-900/50 to-transparent rounded-xl" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="hidden lg:block absolute left-3 top-1/2 -translate-y-1/2
                       bg-yellow-500/30 backdrop-blur-sm 
                       text-white p-3 rounded-full
                       transition-all duration-300 shadow-lg
                       hover:bg-yellow-400/50"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={nextSlide}
            className="hidden lg:block absolute right-3 top-1/2 -translate-y-1/2 
                       bg-yellow-500/30 backdrop-blur-sm 
                       text-white p-3 rounded-full
                       transition-all duration-300 shadow-lg 
                       hover:bg-yellow-400/50"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {restaurantInfo.map((_, index) => (
              <button
                key={index}
                // onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-yellow-400 w-10 mr-3 ml-1 scale-125"
                    : "bg-neutral-600"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}