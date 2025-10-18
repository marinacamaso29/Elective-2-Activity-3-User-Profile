import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Facebook, Instagram, Github, Linkedin } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <main className="min-h-screen pt-24 pb-16 flex items-center justify-center">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left side - Text content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-bold text-foreground text-balance">I'm Marina</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A student with a curious heart and a love for creativity, design, and technology. I’m still exploring where my passions will lead me, but I know I want to build things that make people feel something real.
              </p>
            </div>

            {/* Social media icons with consistent colors */}
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/marina.camaso29"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-black dark:bg-white text-white dark:text-black hover:bg-primary hover:text-primary-foreground dark:hover:bg-sidebar-border transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/amira.yna_/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-black dark:bg-white text-white dark:text-black hover:bg-primary hover:text-primary-foreground dark:hover:bg-sidebar-border transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/marinacamaso29"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-black dark:bg-white text-white dark:text-black hover:bg-primary hover:text-primary-foreground dark:hover:bg-sidebar-border transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/marina-camaso-888740334/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-black dark:bg-white text-white dark:text-black hover:bg-primary hover:text-primary-foreground dark:hover:bg-sidebar-border transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

            {/* Learn more about me*/}
            <div>
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>

          {/* Profile image */}
          <div className="relative max-w-sm mx-auto lg:mx-0">
            <div className="relative aspect-[3/4] rounded-[50rem] overflow-hidden bg-secondary border-4 border-border shadow-2xl">
              <Image
                src="image.jpg"
                alt="Marina's profile"
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </main>
  )
}
