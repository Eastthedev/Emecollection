"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Editor } from "@tinymce/tinymce-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

// Dummy initial content
const initialContent = {
  about: "<p>Our story...</p>",
  contact: "<p>Get in touch...</p>",
  hero: "<p>Welcome to our store...</p>",
}

export default function ContentPage() {
  const [content, setContent] = useState(initialContent)

  const handleEditorChange = (value: string, editor: any) => {
    const tab = editor.id
    setContent((prev) => ({
      ...prev,
      [tab]: value,
    }))
  }

  const handleSave = async (tab: string) => {
    // TODO: Implement save logic
    console.log(`Saving ${tab} content:`, content[tab as keyof typeof content])
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Content Management</h1>

      <Tabs defaultValue="about" className="space-y-4">
        <TabsList>
          <TabsTrigger value="about">About Us</TabsTrigger>
          <TabsTrigger value="contact">Contact</TabsTrigger>
          <TabsTrigger value="hero">Hero Section</TabsTrigger>
        </TabsList>

        <TabsContent value="about" className="space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
            <Editor
              id="about"
              apiKey={process.env.NEXT_PUBLIC_TINYMCE_API_KEY}
              initialValue={content.about}
              init={{
                height: 500,
                menubar: false,
                plugins: [
                  "advlist",
                  "autolink",
                  "lists",
                  "link",
                  "image",
                  "charmap",
                  "preview",
                  "anchor",
                  "searchreplace",
                  "visualblocks",
                  "code",
                  "fullscreen",
                  "insertdatetime",
                  "media",
                  "table",
                  "code",
                  "help",
                  "wordcount",
                ],
                toolbar:
                  "undo redo | blocks | " +
                  "bold italic forecolor | alignleft aligncenter " +
                  "alignright alignjustify | bullist numlist outdent indent | " +
                  "removeformat | help",
              }}
              onEditorChange={(value: string) => handleEditorChange(value, { id: "about" })}
            />
          </div>
          <Button onClick={() => handleSave("about")}>Save Changes</Button>
        </TabsContent>

        <TabsContent value="contact" className="space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
            <Editor
              id="contact"
              apiKey={process.env.NEXT_PUBLIC_TINYMCE_API_KEY}
              initialValue={content.contact}
              init={{
                height: 500,
                menubar: false,
                plugins: [
                  "advlist",
                  "autolink",
                  "lists",
                  "link",
                  "image",
                  "charmap",
                  "preview",
                  "anchor",
                  "searchreplace",
                  "visualblocks",
                  "code",
                  "fullscreen",
                  "insertdatetime",
                  "media",
                  "table",
                  "code",
                  "help",
                  "wordcount",
                ],
                toolbar:
                  "undo redo | blocks | " +
                  "bold italic forecolor | alignleft aligncenter " +
                  "alignright alignjustify | bullist numlist outdent indent | " +
                  "removeformat | help",
              }}
              onEditorChange={(value: string) => handleEditorChange(value, { id: "contact" })}
            />
          </div>
          <Button onClick={() => handleSave("contact")}>Save Changes</Button>
        </TabsContent>

        <TabsContent value="hero" className="space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
            <Editor
              id="hero"
              apiKey={process.env.NEXT_PUBLIC_TINYMCE_API_KEY}
              initialValue={content.hero}
              init={{
                height: 500,
                menubar: false,
                plugins: [
                  "advlist",
                  "autolink",
                  "lists",
                  "link",
                  "image",
                  "charmap",
                  "preview",
                  "anchor",
                  "searchreplace",
                  "visualblocks",
                  "code",
                  "fullscreen",
                  "insertdatetime",
                  "media",
                  "table",
                  "code",
                  "help",
                  "wordcount",
                ],
                toolbar:
                  "undo redo | blocks | " +
                  "bold italic forecolor | alignleft aligncenter " +
                  "alignright alignjustify | bullist numlist outdent indent | " +
                  "removeformat | help",
              }}
              onEditorChange={(value: string) => handleEditorChange(value, { id: "hero" })}
            />
          </div>
          <Button onClick={() => handleSave("hero")}>Save Changes</Button>
        </TabsContent>
      </Tabs>
    </div>
  )
}