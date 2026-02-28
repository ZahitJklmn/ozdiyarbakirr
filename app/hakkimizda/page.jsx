import ScrollAnimation from "../../components/scroll-animation"
import Image from "next/image"

export default function HakkimizdaPage() {
  return (
    <div className="min-h-screen bg-neutral-800 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ScrollAnimation>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Hakkımızda</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Diyarbakırın otantik lezzetlerini Tokatta sizlerle buluşturuyoruz
            </p>
          </div>
        </ScrollAnimation>
        
        <ScrollAnimation delay={200}>
      <div className="border-dashed border-neutral-600 border-2 p-6 rounded-xl mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <ScrollAnimation delay={200}>
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Hikayemiz</h2>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Öz Diyarbakır Sofrası olarak, Diyarbakırın köklü mutfak kültürünü Tokatta yaşatmaya devam ediyoruz.
                Geleneksel tariflerimizi, modern sunum teknikleriyle harmanlayarak eşsiz bir deneyim sunuyoruz.
              </p>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Her tabağımızda Mezopotamyanın binlerce yıllık mutfak mirasını bulacaksınız. Taze malzemeler, özenle
                seçilmiş baharatlar ve ustalarımızın deneyimi ile hazırlanan yemeklerimiz.
              </p>
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={200}>
            <div className="aspect-square overflow-hidden rounded-xl">
              <Image
              src="/turkish-kitchen-traditional.png"
              alt="Mutfağımız"
              className="w-full h-full object-cover" 
              width={500}
              height={500}
              draggable={false}
              />
            </div>
          </ScrollAnimation>
        </div>
      </div>
      </ScrollAnimation>
        <ScrollAnimation delay={600}>
          <div className="bg-neutral-900 rounded-xl p-8 mb-16">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">Değerlerimiz</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl text-center">
                  <Image src="/deger-kalite.jpg" alt="🍽️" width={500} height={500} draggable="false" className="w-40 h-40 rounded-full object-cover flex items-center justify-center mx-auto mb-4" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Kalite</h3>
                <p className="text-gray-300">En taze malzemeler ve geleneksel yöntemler</p>
              </div>
                <hr className="text-neutral-600 md:hidden block" />
              <div className="text-center">
                <div className="text-5xl text-center">
                <Image src="/deger-sevgi.jpg" alt="❤️" width={500} height={500} draggable="false" className="w-40 h-40 rounded-full object-cover flex items-center justify-center mx-auto mb-4" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Özen</h3>
                <p className="text-gray-300">Her tabağımızı sevgi ve özen ile hazırlıyoruz</p>
              </div>
                <hr className="text-neutral-600 md:hidden block" />
              <div className="text-center">
                <div className="text-5xl text-center">
                <Image src="/deger-gelenek.jpg" alt="🏛️" width={500} height={500} draggable="false" className="w-40 h-40 rounded-full object-cover flex items-center justify-center mx-auto mb-4" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Gelenek</h3>
                <p className="text-gray-300">Asırlık tarifler ve kültürel miras</p>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </div>
  )
}
