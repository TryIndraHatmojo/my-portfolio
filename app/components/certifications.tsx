"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Calendar } from "lucide-react"

export default function Certifications() {
  const certifications = [
    {
      id: 1,
      title: "Problem Solving (Basic)",
      issuer: "HackerRank",
      issueDate: "July 2025",
      category: "Problem Solving",
    },
    {
      id: 2,
      title: "JavaScript (Basic)",
      issuer: "HackerRank",
      issueDate: "July 2025",
      category: "Programming",
    },
    {
      id: 3,
      title: "React (Basic)",
      issuer: "HackerRank",
      issueDate: "July 2025",
      category: "Frontend",
    },
    {
      id: 4,
      title: "CSS (Basic)",
      issuer: "HackerRank",
      issueDate: "July 2025",
      category: "Frontend",
    },
    {
      id: 5,
      title: "Software Engineer Intern",
      issuer: "HackerRank",
      issueDate: "July 2025",
      category: "Career",
    },
    {
      id: 6,
      title: "Back End Development and APIs",
      issuer: "freeCodeCamp",
      issueDate: "April 2023",
      category: "Backend",
    },
    {
      id: 7,
      title: "Legacy JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      issueDate: "March 2023",
      category: "Programming",
    },
  ]

  const getCategoryColor = (category: string) => {
    const colors = {
      "Problem Solving": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      Programming: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      Frontend: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      Backend: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      Career: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
  }

  return (
    <section id="certifications" className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          className="mb-12 text-center text-3xl font-bold tracking-tighter sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Certifications
        </motion.h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 group">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <Award className="h-6 w-6 text-foreground flex-shrink-0 mt-1" />
                    <Badge className={getCategoryColor(cert.category)}>{cert.category}</Badge>
                  </div>
                  <CardTitle className="text-lg leading-tight group-hover:text-foreground/80 transition-colors">
                    {cert.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">{cert.issuer}</span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="mr-2 h-4 w-4" />
                      <span>Issued {cert.issueDate}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">No expiration date</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
