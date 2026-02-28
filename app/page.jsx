import HeroSlider from "@/components/hero-slider"
import FoodShowcase from "@/components/food-showcase"
import ScrollAnimation from "@/components/scroll-animation"
import RestaurantInfoSlider from "@/components/restaurant-info-slider"
import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-800">
      <section id="home">
        <HeroSlider />
      </section>
      <div className="flex items-center justify-center sm:-mt-63 -mt-25">
          <Image
            src="/bg-logow.png"
            alt="Divider"
            width={1020}
            height={50}
            className=""
            draggable={false}
          />
        </div>
      <ScrollAnimation>
        <section id="menu" className="">
          <FoodShowcase />
        </section>
      </ScrollAnimation>
      <ScrollAnimation>
        <RestaurantInfoSlider />
      </ScrollAnimation>
    </main>
  )
}
