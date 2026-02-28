import Image from "next/image"

export default function AboutSection() {
    return (
      <section id="about" className="py-20 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Hakkımızda</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                1985 yılından beri Tokatta hizmet veren Öz Diyarbakır Sofrası, geleneksel Diyarbakır mutfağının en seçkin
                lezzetlerini sizlere sunmaktadır. Ailemizden gelen tarifleri modern tekniklerle harmanlayarak, unutulmaz
                bir yemek deneyimi yaşatıyoruz.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Taze malzemeler, özenli hazırlık ve sıcak hizmet anlayışımızla her müşterimizi evinde hissetmesini
                sağlıyoruz. Geleneksel lezzetlerin modern sunumla buluştuğu restoranımızda, Anadolunun zengin mutfak
                kültürünü keşfedebilirsiniz.
              </p>
              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">38+</div>
                  <div className="text-sm text-muted-foreground">Yıllık Deneyim</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">50+</div>
                  <div className="text-sm text-muted-foreground">Çeşit Yemek</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">1000+</div>
                  <div className="text-sm text-muted-foreground">Mutlu Müşteri</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Mutfağımız"
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent rounded-lg opacity-20"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent rounded-lg opacity-30"></div>
            </div>
          </div>
        </div>
      </section>
    )
  }
  