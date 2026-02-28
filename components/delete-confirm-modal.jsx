"use client"

import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"

export function DeleteConfirmModal({ isOpen, onClose, onConfirm, productName }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-lg bg-gray-800 p-6 shadow-xl border border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-red-500/20 rounded-full">
            <AlertTriangle className="h-6 w-6 text-red-500" />
          </div>
          <h2 className="text-xl font-bold text-white">Ürünü Sil</h2>
        </div>

        <p className="text-gray-300 mb-6">
          <span className="font-semibold text-yellow-400">{productName}</span> ürününü silmek istediğinize emin
          misiniz? Bu işlem geri alınamaz.
        </p>

        <div className="flex gap-3">
          <Button onClick={onClose} className="flex-1 bg-gray-700 hover:bg-gray-600 text-white">
            İptal
          </Button>
          <Button onClick={onConfirm} className="flex-1 bg-red-500 hover:bg-red-600 text-white">
            Sil
          </Button>
        </div>
      </div>
    </div>
  )
}
