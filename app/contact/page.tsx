"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, MapPin } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Thank you for your message! I will get back to you soon.")
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="space-y-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance">Get In Touch</h1>
            <p className="text-xl text-muted-foreground">I'd love to hear from you. Send me a message!</p>
          </div>

          <Card className="p-8 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-xl  transition-all duration-300">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-card-foreground">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-white/20 text-white placeholder-white/50 border border-white/30 focus:border-white focus:ring-2 focus:ring-white/40 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-card-foreground">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                 className="bg-white/20 text-white placeholder-white/50 border border-white/30 focus:border-white focus:ring-2 focus:ring-white/40 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-card-foreground">
                  Subject
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What's this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="bg-white/20 text-white placeholder-white/50 border border-white/30 focus:border-white focus:ring-2 focus:ring-white/40 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-card-foreground">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me more..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="bg-white/20 text-white placeholder-white/50 border border-white/30 focus:border-white focus:ring-2 focus:ring-white/40"
                />
              </div>

              <Button type="submit" size="lg" className="w-full rounded-full">
                Send Message
              </Button>
            </form>
          </Card>

          <Card className="p-8 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
            <h2 className="text-xl font-semibold mb-4 text-foreground">Other Ways to Reach Me</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <span>camasomarina9@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <span>Olongapo City</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </main>
  )
}
