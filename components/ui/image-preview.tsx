import { X } from "lucide-react"
import Image from "next/image"

interface ImagePreviewProps {
  src: string
  onRemove: () => void
}

export function ImagePreview({ src, onRemove }: ImagePreviewProps) {
  return (
    <div className="relative">
      <div className="aspect-square w-32 rounded-md overflow-hidden">
        <Image
          src={src}
          alt="Product image"
          className="object-cover"
          width={128}
          height={128}
        />
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="absolute -top-2 -right-2 p-1 rounded-full bg-red-500 text-white hover:bg-red-600"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}