import "./globals.css"
import Navbar from "../components/navbar"
import Footer from "../components/footer"
import { AuthProvider } from "../contexts/auth-context"
import { Dancing_Script } from "next/font/google"

export const metadata = {
  title: "Öz Diyarbakır Sofrası Tokat - Geleneksel Lezzetler",
  description:
    "Tokat'ta geleneksel Diyarbakır mutfağının en lezzetli yemeklerini sunan Öz Diyarbakır Sofrası. Otantik tatlar, sıcak atmosfer.",
}

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dancing",
  display: "swap",
})

export default function RootLayout({ children }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={`${dancing.variable} bg-gray-900 text-white antialiased`}>
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  )
}