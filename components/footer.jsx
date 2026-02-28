"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import ScrollAnimation from "./scroll-animation"
import Image from "next/image"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { AdminLoginModal } from "./admin-login-modal"
import { useState } from "react"

export default function Footer() {
  const pathname = usePathname()
  const [isLoginOpen, setIsLoginOpen] = useState(false)

  const isActive = (href) => {
    if (href === "/" && pathname === "/") return true
    if (href !== "/" && pathname.startsWith(href)) return true
    return false
  }

  return (
    <ScrollAnimation>
      <footer className="select-none relative bg-neutral-900 text-white mt-0">
        <div className="absolute top-0 left-0 w-full overflow-hidden">
          <svg
            className="relative block w-full h-16"
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              className="fill-neutral-800"
            ></path>
          </svg>
        </div>

        <div className="relative pt-20 pb-12 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center md:items-start">
                <div className="text-2xl font-bold text-yellow-400 mb-4">
                  <Image
                    src="/removed-logo-low-w.png"
                    alt="Restaurant Logo"
                    width={560}
                    height={560}
                    className="h-12 mt-0 w-auto"
                    draggable={false}
                  ></Image>
                </div>
                <p className="text-gray-300 text-center md:text-left text-sm leading-relaxed">
                  Geleneksel Diyarbakır lezzetlerini Tokatta sunan aile işletmesi. 25 yıllık deneyimimizle en taze
                  malzemelerle hazırladığımız yemeklerimizi sizlerle buluşturuyoruz.
                </p>
              </div>

              <div className="hidden md:block">
                <div className="flex flex-col items-center">
                  <h3 className="text-lg font-semibold text-white mb-4 border-b-2 border-yellow-400">Hızlı Erişim</h3>

                  <nav className="flex flex-col space-y-2">
                    <Link
                      href="/"
                      className={`group relative text-gray-300 hover:text-white transition-colors duration-300 ${
                        isActive("/") ? "text-white" : ""
                      }`}
                    >
                      <span className="relative inline-block">
                        Anasayfa
                        {isActive("/") && (
                          <span className="absolute bottom-0.5 left-0 right-0 h-0.5 bg-yellow-400"></span>
                        )}
                        {!isActive("/") && (
                          <span className="absolute bottom-0.5 left-0 h-0.5 bg-yellow-400 w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
                        )}
                      </span>
                    </Link>
                    <Link
                      href="/menu"
                      className={`group relative text-gray-300 hover:text-white transition-colors duration-300 ${
                        isActive("/menu") ? "text-white" : ""
                      }`}
                    >
                      <span className="relative inline-block">
                        Menü
                        {isActive("/menu") && (
                          <span className="absolute bottom-0.5 left-0 right-0 h-0.5 bg-yellow-400"></span>
                        )}
                        {!isActive("/menu") && (
                          <span className="absolute bottom-0.5 left-0 h-0.5 bg-yellow-400 w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
                        )}
                      </span>
                    </Link>
                    <Link
                      href="/hakkimizda"
                      className={`group relative text-gray-300 hover:text-white transition-colors duration-300 ${
                        isActive("/hakkimizda") ? "text-white" : ""
                      }`}
                    >
                      <span className="relative inline-block">
                        Hakkımızda
                        {isActive("/hakkimizda") && (
                          <span className="absolute bottom-0.5 left-0 right-0 h-0.5 bg-yellow-400"></span>
                        )}
                        {!isActive("/hakkimizda") && (
                          <span className="absolute bottom-0.5 left-0 h-0.5 bg-yellow-400 w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
                        )}
                      </span>
                    </Link>
                    <Link
                      href="/iletisim"
                      className={`group relative text-gray-300 hover:text-white transition-colors duration-300 ${
                        isActive("/iletisim") ? "text-white" : ""
                      }`}
                    >
                      <span className="relative inline-block">
                        İletişim
                        {isActive("/iletisim") && (
                          <span className="absolute bottom-0.5 left-0 right-0 h-0.5 bg-yellow-400"></span>
                        )}
                        {!isActive("/iletisim") && (
                          <span className="absolute bottom-0.5 left-0 h-0.5 bg-yellow-400 w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
                        )}
                      </span>
                    </Link>
                  </nav>
                </div>
              </div>
              <div className="border-t border-gray-700 mt-0 pt-0 text-center block md:hidden"></div>
              <div className="flex flex-col items-center md:items-end">
                <h3 className="text-lg font-semibold text-white-400 border-b-2 border-yellow-400 mb-4 hidden md:block">
                  İletişim
                </h3>
                <div className="space-y-3 text-center md:text-right">
                  <div className="flex items-center justify-center md:justify-end space-x-2">
                    <MapPin className="w-4 h-4 text-red-400" />
                    <span className="text-gray-300 text-sm">Cumhuriyet Mah. Atatürk Cad. No:45 Tokat</span>
                  </div>

                  <div className="flex items-center justify-center md:justify-end space-x-2">
                    <Mail className="w-4 h-4 text-yellow-200" />
                    <span className="text-gray-300 text-sm">info@ozdiyarbakirsofrasi.com</span>
                  </div>

                  <div className="flex items-center justify-center md:justify-end space-x-2">
                    <Phone className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300 text-sm">0356 214 35 67</span>
                  </div>

                  <div
                    className="flex items-center justify-center md:justify-end space-x-2 transition-opacity"
                    title="Admin Girişi"
                  >
                    <Clock className="w-4 h-4 text-blue-400" />
                    <div className="text-gray-300 text-sm">
                      <div onClick={() => setIsLoginOpen(true)}>Pazartesi - Pazar</div>
                      <div onClick={() => setIsLoginOpen(true)}>11:00 - 23:00</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-neutral-700 mt-8 pt-6 text-center">
              <p className="text-neutral-400 text-sm">© 2025 Öz Diyarbakır Sofrası Tokat. Tüm hakları saklıdır.</p>
            </div>
          </div>
        </div>

        <AdminLoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      </footer>
    </ScrollAnimation>
  )
}
