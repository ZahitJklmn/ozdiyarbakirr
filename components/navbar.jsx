"use client"

import { useState, useEffect } from "react"
import { Menu, X, ChevronDown, LogOut } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { useAuth } from "@/contexts/auth-context"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const { isAdmin, signOut } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "Anasayfa", href: "/" },
    { name: "Hakkımızda", href: "/hakkimizda" },
    { name: "İletişim", href: "/iletisim" },
  ]

  const menuItems = [
    { name: "Kebaplar", href: "/menu/kebaplar" },
    { name: "Specialler", href: "/menu/specialler" },
    { name: "Tavuk Menü", href: "/menu/tavuk-menu" },
    { name: "Pideler", href: "/menu/pideler" },
    { name: "İçecekler", href: "/menu/icecekler" },
  ]

  const isActive = (href) => {
    if (href === "/" && pathname === "/") return true
    if (href !== "/" && pathname.startsWith(href)) return true
    return false
  }

  const isMenuActive = () => pathname.startsWith("/menu")

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <nav
      className={`select-none fixed top-0 left-0 right-0 z-50 transition-all duration-300  ${
        isScrolled ? "bg-green-950/60 backdrop-blur-sm" : "bg-transparent backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="shrink-0">
            <Link href="/" className="text-2xl mt-2 font-bold text-yellow-400">
              <Image
                src="/removed-logo-low-w.png"
                alt="Öz Diyarbakır Sofrası"
                width={520}
                height={520}
                className="h-10 lg:h-12 mt-0 w-auto hover:scale-105 duration-300"
                draggable={false}
                loading="eager"
              ></Image>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group text-white hover:text-white transition-colors duration-300 px-3 py-2 text-md font-medium relative ${
                    isActive(item.href) ? "text-white" : ""
                  }`}
                >
                  {item.name}
                  {/* Active indicator - stays in place */}
                  {isActive(item.href) && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-400"></span>
                  )}
                  {/* Hover animation - slides from left to right */}
                  {!isActive(item.href) && (
                    <span className="absolute bottom-0 left-0 h-0.5 bg-yellow-400 w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
                  )}
                </Link>
              ))}

              <div
                className="relative"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <Link
                  href="/menu"
                  className={`group text-white hover:text-white transition-colors duration-300 px-3 py-2 text-md font-medium flex items-center gap-1 relative ${
                    isMenuActive() ? "text-white" : ""
                  }`}
                >
                  Menü
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`}
                  />
                  {isMenuActive() ? (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-400"></span>
                  ) : (
                    <span className="absolute bottom-0 left-0 h-0.5 bg-yellow-400 w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
                  )}
                </Link>

                <div
                  className={`absolute top-full left-0 mt-1 w-48 bg-neutral-700 rounded-lg shadow-lg border border-neutral-600 transition-all duration-300 ${
                    isDropdownOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
                  }`}
                >
                  {menuItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`block px-4 py-3 text-white hover:text-yellow-400 hover:bg-yellow-400/2 transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg ${
                        pathname === item.href ? "text-yellow-400 bg-yellow-400/2" : ""
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              {isAdmin && (
                <div className="flex items-center gap-3 ml-4">
                  <span className="px-5 py-2.5 bg-green-500 text-neutral-900 text-sm font-bold rounded-full">Admin</span>
                  <button
                    onClick={handleSignOut}
                    className="text-white hover:text-red-500 hover:bg-white/10 rounded-full transition-colors duration-300 p-2.5"
                    title="Çıkış Yap"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            {isAdmin && (
              <span className="px-2 py-1 bg-green-500 text-gray-900 text-xs font-bold rounded-full">Admin</span>
            )}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-yellow-400 transition-colors duration-300 p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-neutral-900/95 backdrop-blur-sm border-t border-neutral-600">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative text-white hover:text-yellow-400 hover:bg-gray-800 block px-3 py-2 text-base font-medium transition-colors duration-300 rounded ${
                  isActive(item.href) ? "text-white-400" : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
                {isActive(item.href) ? (
                  <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-yellow-400"></span>
                ) : (
                  <span className="absolute bottom-1 left-0 h-0.5 bg-yellow-400 w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
                )}
              </Link>
            ))}

            <div className=" ">
              <Link
                href="/menu"
                className={`relative text-white hover:text-yellow-400 hover:bg-gray-800 block px-3 py-2 text-base font-medium transition-colors duration-300 rounded ${
                  isMenuActive() ? "" : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Tüm Menü
                {isMenuActive() ? (
                  <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-yellow-400"></span>
                ) : (
                  <span className="absolute bottom-1 left-0 h-0.5 bg-yellow-400 w-0 group-hover:w-full transition-all duration-300 ease-out"></span>
                )}
              </Link>

             
            </div>
                
              <div className="border-t border-neutral-500" />
                
            {isAdmin && (
              <button
                onClick={() => {
                  handleSignOut()
                  setIsMenuOpen(false)
                }}
                className="w-full text-left text-red-400 hover:text-red-300 hover:bg-gray-800 px-3 py-2 text-base font-medium transition-colors duration-300 rounded flex items-center gap-2"
              >
                <LogOut size={18} />
                Çıkış Yap
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
