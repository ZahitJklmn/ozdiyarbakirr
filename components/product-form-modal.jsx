"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X, Upload } from "lucide-react"
import { useState, useEffect } from "react"
import Image from "next/image"

const CATEGORIES = [
  { value: "kebaplar", label: "Kebaplar" },
  { value: "specialler", label: "Specialler" },
  { value: "tavuk-menu", label: "Tavuk Menü" },
  { value: "pideler", label: "Pideler" },
  { value: "icecekler", label: "İçecekler" },
]

export function ProductFormModal({ isOpen, onClose, onSubmit, product = null, selectedCategory = null }) {
  const getInitialFormData = () => {
    if (product) {
      return {
        name: product.name || "",
        description: product.description || "",
        price: product.price || "",
        image_url: product.image_url || "",
        category: product.category || "kebaplar",
      }
    }
    return {
      name: "",
      description: "",
      price: "",
      image_url: "",
      category: selectedCategory || "kebaplar",
    }
  }

  const [formData, setFormData] = useState(getInitialFormData())
  const [loading, setLoading] = useState(false)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)

  useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData(getInitialFormData())
      setImageFile(null)
      setImagePreview(null)
    }
  }, [isOpen, product?.id])

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      // Önizleme için dosyayı okuma
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
        // Form data'ya da ekle (Base64 string olarak)
        setFormData({ ...formData, image_url: reader.result })
      }
      reader.readAsDataURL(file)
    }
  }

  const handlePriceChange = (e) => {
    let value = e.target.value

    // Sadece sayılar ve virgül/nokta kabul et
    value = value.replace(/[^\d.,]/g, "")

    // Virgül veya noktayı nokta ile değiştir
    value = value.replace(",", ".")

    // Birden fazla nokta varsa sadece ilkini tut
    const parts = value.split(".")
    if (parts.length > 2) {
      value = parts[0] + "." + parts.slice(1).join("")
    }

    // Tam sayı kısmı max 6, ondalık kısım max 2 basamak
    if (value.includes(".")) {
      const [integer, decimal] = value.split(".")
      const limitedInteger = integer.slice(0, 6)
      const limitedDecimal = decimal.slice(0, 2)
      value = limitedInteger + "." + limitedDecimal
    } else {
      value = value.slice(0, 6)
    }

    setFormData({ ...formData, price: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const submitData = {
      ...formData,
      image_url: formData.image_url || "/placeholder.svg?height=300&width=400",
    }
    await onSubmit(submitData)
    setLoading(false)
    onClose()
  }

  if (!isOpen) return null

  const previewImageUrl = imagePreview || formData.image_url || "/placeholder.svg?height=300&width=400"

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-lg bg-neutral-800 p-6 shadow-xl border border-neutral-600 my-8">
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors">
          <X className="h-5 w-5" />
        </button>

        <h2 className="text-2xl font-bold text-yellow-400 mb-6">{product ? "Ürün Düzenle" : "Yeni Ürün Ekle"}</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-gray-200">
                Ürün Adı
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-1 bg-neutral-700 border-neutral-500 text-white"
                required
              />
            </div>

            <div>
              <Label htmlFor="description" className="text-gray-200">
                Açıklama
              </Label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="mt-1 w-full rounded-md bg-neutral-700 border border-neutral-500 text-white px-3 py-2 min-h-[100px]"
                required
              />
            </div>

            <div>
              <Label htmlFor="price" className="text-gray-200">
                Fiyat (₺)
              </Label>
              <Input
                id="price"
                type="text"
                value={formData.price}
                onChange={handlePriceChange}
                className="mt-1 bg-neutral-700 border-neutral-500 text-white"
                placeholder="0.00"
                required
              />
              <p className="text-xs text-neutral-400 mt-1">Max 6 basamak tam sayı, 2 basamak ondalık (örn: 999999.99)</p>
            </div>

            <div>
              <Label htmlFor="image_file" className="text-gray-200">
                Ürün Görseli (İsteğe Bağlı)
              </Label>
              <div className="mt-1">
                <label
                  htmlFor="image_file"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-neutral-700 border border-neutral-500 rounded-md cursor-pointer hover:bg-neutral-600 transition-colors"
                >
                  <Upload className="h-5 w-5 text-yellow-400" />
                  <span className="text-gray-200">{imageFile ? imageFile.name : "Dosya Seç"}</span>
                </label>
                <input id="image_file" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              </div>
              <p className="text-xs text-neutral-400 mt-1">Fotoğraf eklenmezse varsayılan görsel kullanılır</p>
            </div>

            <div>
              <Label htmlFor="category" className="text-gray-200">
                Kategori
              </Label>
              <select
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="mt-1 w-full rounded-md bg-neutral-700 border border-neutral-500 text-white px-2 py-2"
                required
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-yellow-400 text-gray-900 text-lg hover:cursor-pointer hover:bg-yellow-500">
              {loading ? "Kaydediliyor..." : product ? "Güncelle" : "Ekle"}
            </Button>
          </form>

          {/* Önizleme */}
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-4">Önizleme</h3>
            <div className="bg-green-950 rounded-lg overflow-hidden border border-neutral-600">
              <div className="aspect-video bg-gray-800 flex items-center justify-center overflow-hidden">
                <Image
                  src={previewImageUrl || "/placeholder.svg"}
                  alt={formData.name || "Ürün"}
                  width={400}
                  height={300}
                  draggable={false}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "/placeholder.svg?height=300&width=400"
                  }}
                />
              </div>
              <div className="p-4">
                <h4 className="text-xl font-bold text-neutral-300 mb-2">{formData.name || "Ürün Adı"}</h4>
                <p className="text-neutral-300 text-sm mb-3">
                  {formData.description || "Ürün açıklaması buraya gelecek..."}
                </p>
                <p className="text-2xl font-bold text-yellow-400">{formData.price ? `₺${formData.price}` : "₺0.00"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
