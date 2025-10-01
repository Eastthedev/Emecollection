import { Upload } from "lucide-react"
import { Button } from "./button"

interface UploadButtonProps {
  onUpload: (url: string) => void
}

export function UploadButton({ onUpload }: UploadButtonProps) {
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const formData = new FormData()
      formData.append("file", file)
      
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })
      
      if (!response.ok) {
        throw new Error("Upload failed")
      }
      
      const data = await response.json()
      onUpload(data.url)
    } catch (error) {
      console.error("Upload error:", error)
      // You might want to show an error message to the user here
    }
  }

  return (
    <Button
      variant="outline"
      type="button"
      onClick={() => document.getElementById("file-upload")?.click()}
    >
      <Upload className="h-4 w-4 mr-2" />
      Upload Image
      <input
        id="file-upload"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleUpload}
      />
    </Button>
  )
}