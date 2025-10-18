import { Card } from "@/components/ui/card"
import { GraduationCap, Heart, Sparkles } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="space-y-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance">About Me</h1>
            <p className="text-xl text-muted-foreground">Here’s a bit about me so you get to know me better.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {/* About Me Card */}
           <Card className="p-8 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-primary/20">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">About Me</h2>
                </div>
                <div className="space-y-3 text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <span className="text-primary font-semibold mt-1">Nickname:</span>
                    <p>Yna</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary font-semibold mt-1">Age:</span>
                    <p>20 years old</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary font-semibold mt-1">Birthdate:</span>
                    <p>May 29, 2005</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary font-semibold mt-1">Favorite:</span>
                    <p>Matcha</p>
                  </div>
                  <div className="gap-2 text-justify">
                     <p><span className="text-primary font-semibold">Motto:</span></p>
                    <p className="italic">
                      I may not know where I’m headed yet, but I’ll make every step worth remembering.
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Education Card */}
            <Card className="p-8 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-primary/20">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Education</h2>
                </div>
                <div className="space-y-4 text-muted-foreground">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground text-lg">Bachelor of Science</h3>
                    <p className="text-sm">Information Technology</p>
                    <p className="text-sm italic">Gordon College</p>
                    <p className="text-xs text-muted-foreground/80">2023 - Present</p>
                  </div>
                  <div className="pt-2 border-t border-border/50">
                    <p className="text-sm text-justify">
                      Currently a third-year IT student, trying my best to learn, grow, and make something meaningful out of this journey. It’s not always easy, but I’m doing my best to turn every challenge into a little victory; hoping to finish this chapter successfully.
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Interests Card */}
           <Card className="p-8 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-primary/20">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Interests</h2>
                </div>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1.5 rounded-full bg-primary/20 border-2 border-primary/40 text-foreground text-sm font-medium">
                      Graphic Design
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-primary/20 border-2 border-primary/40 text-foreground text-sm font-medium">
                    Photography
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-primary/20 border-2 border-primary/40 text-foreground text-sm font-medium">
                      Watching
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-primary/20 border-2 border-primary/40 text-foreground text-sm font-medium">
                      Cafe Hooping
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-primary/20 border-2 border-primary/40 text-foreground text-sm font-medium">
                      Listening Music
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground pt-2 text-justify">
                    Because life can be draining, I choose to see the brighter side — to seek the things that make me feel alive. These little interests of mine are what pull me away from the noise, the rush, and the weight of the world.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Additional personal statement */}
          <Card className="p-8 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
            <p className="text-center text-muted-foreground leading-relaxed text-lg">
              A girl with a curious mind and a heart that's unafraid to explore. Someone who believes that every new experience, no matter how small — is a chance to grow. She welcomes opportunities with open arms, knowing they'll lead her somewhere good. She dreams big, works hard, and holds on to the hope that someday, all her efforts will lead her to the life she's always imagined.
            </p>
          </Card>
        </div>
      </div>
    </main>
  )
}
