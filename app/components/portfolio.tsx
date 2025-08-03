"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = ["all", "web", "mobile", "fullstack", "ai"]

  const projects = [
    {
      id: 1,
      title: "Smart Spend Assistant",
      category: "ai",
      description:
        "Money management app that helps users monitor their financial activities through informative reports, simplifies expense, income, debt, and loan input via chat or voice, and offers an AI-powered chatbot for personalized financial advice and insights.",
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["TypeScript", "React Native", "Next.js", "MongoDB", "OpenAI", "Expo", "JWT"],
      serverUrl: "#",
      clientUrl: "#",
      year: "July 2025",
    },
    {
      id: 2,
      title: "GassBli",
      category: "web",
      description: "E-commerce platform inspired by Blibli with modern design and functionality.",
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["TypeScript", "Next.js", "MongoDB", "Tailwind CSS", "Zod", "JWT"],
      liveUrl: "#",
      githubUrl: "#",
      year: "July 2025",
    },
    {
      id: 3,
      title: "ChillSocial",
      category: "mobile",
      description: "A mobile social media platform inspired by Reddit with real-time features.",
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["TypeScript", "React Native", "React", "Apollo GraphQL", "MongoDB", "Redis"],
      liveUrl: "#",
      githubUrl: "#",
      year: "July 2025",
    },
    {
      id: 4,
      title: "Greets",
      category: "fullstack",
      description: "Real Time Chat App with AI Assistant for enhanced communication.",
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["Socket.io", "React.js", "Redux Toolkit", "OpenAI API", "PostgreSQL", "Express"],
      serverUrl: "#",
      clientUrl: "#",
      year: "July 2025",
    },
    {
      id: 5,
      title: "ModalNekat",
      category: "ai",
      description: "AI-powered application that instantly generates business proposals using advanced AI technology.",
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["React.js", "Redux Toolkit", "OpenAI API", "Midtrans", "PostgreSQL", "Express"],
      liveUrl: "#",
      githubUrl: "#",
      year: "June 2025",
    },
    {
      id: 6,
      title: "ModalKayu",
      category: "web",
      description: "E-commerce platform specifically designed for furniture sales with modern UI.",
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["React.js", "React Router", "TailwindCSS", "Axios", "Bootstrap"],
      liveUrl: "#",
      githubUrl: "#",
      year: "June 2025",
    },
    {
      id: 7,
      title: "ModalReceh",
      category: "web",
      description:
        "Stock investment simulation designed to help users learn and understand how the stock market works without the risk of losing money.",
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["Express", "Sequelize", "EJS", "Node.js", "PostgreSQL", "Bootstrap"],
      liveUrl: "#",
      githubUrl: "#",
      year: "June 2025",
    },
    {
      id: 8,
      title: "GuessWordTiv8",
      category: "web",
      description: "Word guessing game to level up users English vocabulary with interactive gameplay.",
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "#",
      githubUrl: "#",
      year: "May 2025",
    },
  ]

  const filteredProjects = projects.filter((project) =>
    selectedCategory === "all" ? true : project.category === selectedCategory,
  )

  return (
    <section id="projects" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.h2
          className="mb-12 text-center text-3xl font-bold tracking-tighter sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My Projects
        </motion.h2>

        <div className="mb-12 flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={`text-sm capitalize ${
                selectedCategory === category
                  ? "bg-foreground text-background hover:bg-foreground/90"
                  : "border-foreground text-foreground hover:bg-foreground hover:text-background"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        <motion.div layout className="grid gap-8 sm:grid-cols-1 lg:grid-cols-2">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="group h-full overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 flex gap-2">
                      {project.serverUrl && (
                        <Button size="sm" variant="secondary" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      )}
                      {project.clientUrl && (
                        <Button size="sm" variant="secondary" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                          <Github className="h-4 w-4" />
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button size="sm" variant="secondary" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      )}
                      {project.githubUrl && (
                        <Button size="sm" variant="secondary" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                          <Github className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                      <span className="text-sm text-muted-foreground">{project.year}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="mb-2 text-sm font-semibold text-foreground">Tech Stack</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech, index) => (
                            <Badge
                              key={index}
                              variant="secondary"
                              className="hover:bg-foreground hover:text-background transition-colors"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
