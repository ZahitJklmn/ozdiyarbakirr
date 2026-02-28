import { MapPin, Phone, Clock, Mail } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">İletişim</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Rezervasyon yapmak veya sorularınız için bizimle iletişime geçin
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="text-center p-6 bg-card border-border hover:border-accent transition-colors duration-300">
            <CardContent className="p-0">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Adres</h3>
              <p className="text-muted-foreground text-sm">
                Merkez Mahallesi
                <br />
                Atatürk Caddesi No: 123
                <br />
                Tokat/Merkez
              </p>
            </CardContent>
          </Card>

          <Card className="text-center p-6 bg-card border-border hover:border-accent transition-colors duration-300">
            <CardContent className="p-0">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Telefon</h3>
              <p className="text-muted-foreground text-sm">
                +90 356 123 45 67
                <br />
                +90 532 123 45 67
              </p>
            </CardContent>
          </Card>

          <Card className="text-center p-6 bg-card border-border hover:border-accent transition-colors duration-300">
            <CardContent className="p-0">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Çalışma Saatleri</h3>
              <p className="text-muted-foreground text-sm">
                Pazartesi - Pazar
                <br />
                11:00 - 23:00
              </p>
            </CardContent>
          </Card>

          <Card className="text-center p-6 bg-card border-border hover:border-accent transition-colors duration-300">
            <CardContent className="p-0">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">E-posta</h3>
              <p className="text-muted-foreground text-sm">
                info@ozdiyarbakirsofrasi.com
                <br />
                rezervasyon@ozdiyarbakirsofrasi.com
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-card rounded-lg p-8 border border-border">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Rezervasyon Yapın</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Adınız"
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                  />
                  <input
                    type="tel"
                    placeholder="Telefon"
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="date"
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                  />
                  <input
                    type="time"
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                  />
                </div>
                <input
                  type="number"
                  placeholder="Kişi Sayısı"
                  min="1"
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                />
                <textarea
                  placeholder="Özel İstekleriniz"
                  rows="4"
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground resize-none"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors duration-300"
                >
                  Rezervasyon Yap
                </button>
              </form>
            </div>
            <div className="bg-muted/20 rounded-lg p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">Harita</h3>
              <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">Harita buraya gelecek</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
