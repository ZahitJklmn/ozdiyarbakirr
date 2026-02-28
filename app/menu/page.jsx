"use client"

import ScrollAnimation from "../../components/scroll-animation"
import Image from "next/image"

export default function MenuPage() {
  const menuCategories = [
    {
      title: "Kebaplar",
      href: "/menu/kebaplar",
      image: "/turkish-kebab-dishes.png",
      description: "Geleneksel kebap çeşitlerimiz",
    },
    {
      title: "Specialler",
      href: "/menu/specialler",
      image: "/turkish-copper-kitchen.png",
      description: "Özel tariflerle hazırlanan lezzetler",
    },
    {
      title: "Tavuk Menü",
      href: "/menu/tavuk-menu",
      image: "/turkish-meze.png",
      description: "Tavuk yemekleri ve menüler",
    },
    {
      title: "Pideler",
      href: "/menu/pideler",
      image: "/turkish-restaurant-interior.png",
      description: "Fırında pişmiş lezzetli pidelerimiz",
    },
    {
      title: "İçecekler",
      href: "/menu/icecekler",
      image: "/turkish-tea-beverages.png",
      description: "Geleneksel çay, kahve ve soğuk içeceklerimiz",
    },
  ]

  return (
    <div className="min-h-screen bg-neutral-800 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ScrollAnimation>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Menümüz</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Diyarbakırın eşsiz lezzetlerini modern sunumla buluşturuyoruz
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuCategories.map((category, index) => (
            <ScrollAnimation key={category.title} delay={index * 100}>
              <a
                href={category.href}
                className="group block bg-green-950 border border-neutral-600 hover:border-yellow-400 rounded-xl overflow-hidden hover:bg-gray-750 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.title}
                    width={700}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2 transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-white">{category.description}</p>
                </div>
              </a>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </div>
  )
}
