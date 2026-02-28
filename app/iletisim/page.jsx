"use client"

import ScrollAnimation from "../../components/scroll-animation"
import Image from "next/image"
import { ArrowDown, Clock, Mail, MapPin, Phone } from 'lucide-react';
import Link from "next/link"
import { useEffect } from "react"
import { useRouter } from "next/navigation"


export default function IletisimPage() {
  
//  const router = useRouter();

//  useEffect(() => {
    // sayfa ilk açıldığında
//    if (window.location.hash) {
//      const id = window.location.hash.replace("#", "");
//      const el = document.getElementById(id);
//      if (el) {
//        setTimeout(() => {
//          el.scrollIntoView({ behavior: "smooth" });
//        }, 200);
//      }
//    }

    // hash değişimlerini dinle
//    const handleHashChange = () => {
//      const id = window.location.hash.replace("#", "");
//      const el = document.getElementById(id);
//      if (el) {
//        el.scrollIntoView({ behavior: "smooth" });
//      }
//    };
//
//    window.addEventListener("hashchange", handleHashChange);
//
//    return () => {
//      window.removeEventListener("hashchange", handleHashChange);
//    };
//  }, []);

  return (
    <div className="min-h-screen bg-neutral-800 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <ScrollAnimation>
          <div
            className="text-center  rounded-xl mb-16"
            style={{
             // backgroundImage: "url('/contact.jpg')",
             // backgroundSize: 'cover'
            }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">İletişim</h1>
            <p className="text-xl text-white max-w-2xl mx-auto">
              Bizimle iletişime geçin, sorularınızı yanıtlayalım
            </p>
          </div>
        </ScrollAnimation>

        {/* ---------- GRID DÜZENİ BURADA DÜZELTİLDİ ---------- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* SOL TARAF – 2 KART ALT ALTA */}
          <div className="space-y-12 lg:col-span-2">

            {/* İletişim Bilgileri 1 */}
            <ScrollAnimation delay={200}>
              <div className="bg-neutral-900 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">İletişim Bilgileri</h2>

                <div className="space-y-6">

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 border border-white/10 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-xl text-red-500"><MapPin/></span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">Adres</h3>
                      <p className="text-gray-300">
                        Merkez Mahallesi, Lezzet Sokak No:15
                        | Tokat, Türkiye
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 border border-white/10 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-xl text-green-500"><Phone></Phone></span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">Telefon</h3>
                      <p className="text-gray-300">+90 356 123 45 67</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 border border-white/10 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-xl text-blue-500"><Clock></Clock></span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">Çalışma Saatleri</h3>
                      <p className="text-gray-300">Pazartesi - Pazar: 11:00 - 23:00</p>
                    </div>
                  </div>

                </div>
              </div>
            </ScrollAnimation>

            {/* İletişim Bilgileri 2 */}
            <ScrollAnimation delay={200}>
              <div className="bg-neutral-900 rounded-xl py-10 px-8">
                <p className="text-2xl text-white w-80 sm:w-100">Herhangi bir sorununuzda veya durumda bizimle iletişime geçmekten <span className="text-red-500">çekinmeyiniz.</span></p>
              </div>
            </ScrollAnimation>

          </div>

          {/* SAĞ TARAF – MESAJ FORMU */}
          <ScrollAnimation delay={400}>
            <div className="bg-neutral-900 rounded-xl p-8 h-full">
              <h2 className="text-2xl font-bold text-white mb-6">Mesaj Gönderin</h2>

              <form className="space-y-6">

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Ad Soyad</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-neutral-700 border border-neutral-600 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="Adınızı ve soyadınızı girin"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">E-posta</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-neutral-700 border border-neutral-600 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="E-posta adresinizi girin"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Mesaj</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 bg-neutral-700 border border-neutral-600 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
                    placeholder="Mesajınızı yazın..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-400 text-gray-900 font-semibold py-3 px-6 rounded-lg hover:bg-yellow-300 transition-colors duration-300"
                >
                  Mesaj Gönder
                </button>

              </form>
            </div>
          </ScrollAnimation>

        </div>

        {/* -------------------- KONUM -------------------- */}
        <ScrollAnimation delay={600}>
          <div className="-mt-3">
            <div id="harita" className="mb-20 flex items-center justify-center"> 
              <Image src="/removed-logo-low-w.png" alt="" width={120} height={20} className="opacity-0" loading="eager"/>
            </div>
            <div className="text-center mb-8">
              <div className="flex gap-3 justify-center">
                <ArrowDown className="mt-1.5" />
                  <h2 className="text-3xl font-bold text-white mb-4">Konumumuz</h2>
                <ArrowDown className="mt-1.5" />
              </div>
              <p className="text-gray-300">Tokat merkezinde, kolay ulaşılabilir konumdayız</p>
            </div>

            <div className="bg-neutral-900 rounded-xl p-4 overflow-hidden">
              <div className="relative w-full h-80 sm:h-126 bg-neutral-700 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d760.3929790971446!2d36.5515509!3d40.3296573!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x407db78064371ea9%3A0xd7e0c04c28cbbeb3!2zw5Z6IERpeWFyYmFrxLFyIFNvZnJhc8SxIFRva2F0!5e0!3m2!1str!2str!4v1763764512892!5m2!1str!2str"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  className="rounded-lg"
                ></iframe>

                {/* Custom overlay with restaurant info */}
                <div className="absolute top-2 left-2 bg-neutral-700 bg-opacity-90 md:w-75 md:h-32 rounded-lg px-1 pt-2 md:p-4 max-w-xs select-none">
                  <Image src="/removed-logo-low-w.png" alt="Öz Diyarbakır Sofrası"
                  width={560}
                  height={560}
                  className="mb-2"
                  draggable="false"
                  loading="eager"
                  />
                  <div className="hidden md:block">
                    <p className="text-white/90 text-sm mb-2 ml-1">📍 Merkez Mahallesi, Lezzet Sokak No:15</p>
                    <Link href={'tel:+903561234567'} className="text-white/90 hover:text-red-500 transition-colors duration-200 text-sm font-semibold">📞 +90 356 123 45 67
                    </Link>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center mt-4 gap-4">

                <a 
                href="https://www.google.com/maps/dir//%C3%96z+Diyarbak%C4%B1r+Sofras%C4%B1+Tokat,+Ye%C5%9Fil%C4%B1rmak,+60030+Tokat+Merkez%2FTokat/@40.3296472,36.5513639,19.75z/data=!4m16!1m7!3m6!1s0x407db78064371ea9:0xd7e0c04c28cbbeb3!2zw5Z6IERpeWFyYmFrxLFyIFNvZnJhc8SxIFRva2F0!8m2!3d40.3295745!4d36.5512794!16s%2Fg%2F11mvk3m2nd!4m7!1m0!1m5!1m1!1s0x407db78064371ea9:0xd7e0c04c28cbbeb3!2m2!1d36.5512801!2d40.3295771?entry=ttu&g_ep=EgoyMDI1MTExNy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                className="bg-green-600 sm:w-50 transition-colors duration-300 inline-flex items-center justify-center text-neutral-300 px-4 sm:px-6 py-2 rounded-lg font-semibold hover:bg-green-700">
                  Yol Tarifi Al
                </a>

                <a href="https://maps.app.goo.gl/ny52yDuyAwueWtfa9"
                target="_blank"
                className="bg-yellow-600 w-50 transition-colors duration-300 inline-flex items-center justify-center text-neutral-300 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-700">
                  Büyük Haritada Gör
                </a>
              </div>
            </div>
          </div>
        </ScrollAnimation>

      </div>
    </div>
  )
}
