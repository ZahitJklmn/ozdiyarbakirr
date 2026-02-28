"use client"

import { useAuth } from "@/contexts/auth-context"
import { Pencil, Trash2 } from "lucide-react"
import Image from "next/image"

export function ProductCard({ product, onEdit, onDelete }) {
  const { isAdmin } = useAuth()

  return (
    <div className="group relative bg-green-950 rounded-lg overflow-hidden border border-neutral-600 hover:border-yellow-400 hover:scale-105 transition-all duration-300">
      {isAdmin && (
        <div className="absolute top-2 right-2 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(product)}
            className="p-2 bg-blue-500 hover:bg-blue-600 rounded-full text-white transition-colors"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(product)}
            className="p-2 bg-red-500 hover:bg-red-600 rounded-full text-white transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="aspect-video bg-gray-900 overflow-hidden relative">
        <Image
          src={product.image_url || "/placeholder.svg"}
          alt={product.name}
          width={400}
          height={300}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          unoptimized={product.image_url?.includes("placeholder.svg")}
        />
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-neutral-300 mb-2">{product.name}</h3>
        <p className="text-neutral-300 text-sm mb-3 line-clamp-2">{product.description}</p>
        <p className="text-2xl font-bold text-yellow-400">₺{product.price}</p>
      </div>
    </div>
  )
}
