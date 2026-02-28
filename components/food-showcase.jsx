"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export default function FoodShowcase() {
  const [hoveredItem, setHoveredItem] = useState(null)

  const dishes = [
    {
      id: 1,
      name: "Adana Kebap",
      image: "/placeholder.svg?height=300&width=400",
      description: "Baharatlı kıyma ile hazırlanan geleneksel Adana kebabımız",
      ingredients: "Dana kıyma, biber, soğan, baharatlar",
    },
    {
      id: 2,
      name: "Urfa Kebap",
      image: "/placeholder.svg?height=300&width=400",
      description: "Hafif baharatlı, yumuşacık Urfa kebabımız",
      ingredients: "Dana kıyma, özel baharat karışımı",
    },
    {
      id: 3,
      name: "Kaburga Dolması",
      image: "/placeholder.svg?height=300&width=400",
      description: "Pilavla doldurulmuş nefis kaburga dolmamız",
      ingredients: "Kuzu kaburga, pilav, badem, üzüm",
    },
  ]

  return (
    <section className="py-20 px-4 bg-neutral-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Eşsiz Lezzetlerimiz</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Geleneksel Diyarbakır mutfağının en seçkin tatlarını modern sunumla buluşturuyoruz
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dishes.map((dish) => (
            <Card
              key={dish.id}
              className="group cursor-pointer overflow-hidden bg-green-950 border border-neutral-600 hover:border-yellow-400 transition-all duration-300 md:transform md:hover:scale-105 hover:shadow-2xl"
              onMouseEnter={() => setHoveredItem(dish.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {/* Mobile: Yatay düzen (resim solda, içerik sağda) */}
              <div className="flex md:flex-col h-32 md:h-auto">
                {/* Resim kısmı - Mobilde 16:9 yatay, desktop'ta dikey */}
                <div className="relative overflow-hidden w-48 md:w-full shrink-0">
                  <Image
                    src={dish.image || "/placeholder.svg"}
                    alt={dish.name}
                    width={400}
                    height={300}
                    className="w-full h-full md:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div
                    className={`absolute bottom-2 left-2 right-2 md:bottom-4 md:left-4 md:right-4 text-white transform transition-all duration-300 ${
                      hoveredItem === dish.id ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    }`}
                  >
                    <p className="text-xs md:text-sm font-medium line-clamp-1">{dish.ingredients}</p>
                  </div>
                </div>

                {/* İçerik kısmı */}
                <CardContent className="p-4 md:p-6 flex flex-col justify-center flex-1">
                  <h3 className="text-base md:text-xl font-bold text-foreground mb-1 md:mb-2 group-hover:text-accent transition-colors duration-300 line-clamp-1">
                    {dish.name}
                  </h3>
                  <p className="text-xs md:text-base text-muted-foreground line-clamp-2 md:line-clamp-none">
                    {dish.description}
                  </p>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
