"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useAuth } from "@/contexts/auth-context"
import { ProductCard } from "@/components/product-card"
import { ProductFormModal } from "@/components/product-form-modal"
import { Plus } from "lucide-react"
import ScrollAnimation from "@/components/scroll-animation"
import Spinner from "@/components/spinner"

export default function KebaplarPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const { isAdmin } = useAuth()

  useEffect(() => {
    const fetchProducts = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("category", "kebaplar")
        .order("created_at", { ascending: false })

      if (!error && data) {
        setProducts(data)
      }
      setLoading(false)
    }

    fetchProducts()
  }, [refreshTrigger])

  const handleSubmit = async (formData) => {
    const supabase = createClient()
    if (editingProduct) {
      const { error } = await supabase.from("products").update(formData).eq("id", editingProduct.id)

      if (!error) {
        setRefreshTrigger((prev) => prev + 1)
        setEditingProduct(null)
      }
    } else {
      const { error } = await supabase.from("products").insert([formData])

      if (!error) {
        setRefreshTrigger((prev) => prev + 1)
      }
    }
  }

  const handleDelete = async (product) => {
    if (confirm(`"${product.name}" ürününü silmek istediğinize emin misiniz?`)) {
      const supabase = createClient()
      const { error } = await supabase.from("products").delete().eq("id", product.id)

      if (!error) {
        setRefreshTrigger((prev) => prev + 1)
      }
    }
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setIsFormOpen(true)
  }

  return (
    <div className="min-h-screen bg-neutral-800 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Kebaplar</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Geleneksel tariflerimizle hazırlanan lezzetli kebap çeşitlerimiz
            </p>
          </div>
        </ScrollAnimation>

        {isAdmin && (
          <div className="flex justify-center mb-8">
            <button
              onClick={() => {
                setEditingProduct(null)
                setIsFormOpen(true)
              }}
              className="group flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <div className="bg-white rounded-full p-2">
                <Plus className="h-5 w-5 text-green-500" />
              </div>
              Yeni Ürün Ekle
            </button>
          </div>
        )}

        {loading ? (
          <div className="text-center text-2xl text-white"><Spinner /></div>
        ) : products.length === 0 ? (
          <div className="text-center text-gray-400 py-12">Henüz ürün eklenmemiş.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ScrollAnimation key={product.id} delay={index * 100}>
                <ProductCard product={product} onEdit={handleEdit} onDelete={handleDelete} />
              </ScrollAnimation>
            ))}
          </div>
        )}

        <ProductFormModal
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false)
            setEditingProduct(null)
          }}
          onSubmit={handleSubmit}
          product={editingProduct}
          selectedCategory="kebaplar"
        />
      </div>
    </div>
  )
}
