"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function About() {
  const skills = {
    Languages: ["TypeScript", "JavaScript", "PHP"],
    Frontend: ["Next.js", "React.js", "Redux Toolkit", "TailwindCSS", "Bootstrap", "HTML & CSS"],
    Backend: ["Node.js", "Express", "Laravel", "Yii", "GraphQL", "Apollo Server", "REST API"],
    Database: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Sequelize"],
    Mobile: ["React Native", "Expo"],
    Tools: ["Socket.io", "JWT", "OAuth", "Jest", "Git"],
  }

  const experiences = [
    {
      company: "PT. Mega Ocean Jaya",
      position: "Software Developer",
      period: "February 2021 – February 2025",
      location: "Surabaya, Indonesia",
      description: [
        "Developed multiple web applications for ship maintenance, container tracking, operational monitoring, and welding quality control",
        "Built and maintained Rest API to support Android-based mobile applications for field operations and real-time data monitoring",
        "Collaborated with cross-functional teams to gather requirements, design database schemas, and implement backend logic",
        "Utilized Yii and Laravel frameworks with MySQL database, applying the MVC design pattern",
      ],
    },
    {
      company: "PT. Global Bersama Utama",
      position: "Software Developer",
      period: "November 2019 – February 2021",
      location: "Surabaya, Indonesia",
      description: [
        "Created web-based e-learning platforms, e-commerce systems, and production management tools",
        "Built and maintained Rest API to support mobile applications",
        "Utilized CodeIgniter (CI), WordPress, and .NET technologies depending on project needs",
      ],
    },
    {
      company: "Freelance",
      position: "Software Developer",
      period: "May 2022 – February 2025",
      location: "Surabaya, Indonesia",
      description: [
        "Developed and maintained procurement systems for legally registered businesses and point-of-sale systems",
        "Implemented features such as quotation processing, order management, inventory tracking, invoicing, financial reports",
        "Built using Laravel framework following MVC architecture with MySQL for data storage",
      ],
    },
  ]

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          className="mb-12 text-center text-3xl font-bold tracking-tighter sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Experience in building efficient and scalable web applications. Specializing in full stack development
                  using Laravel and Yii with solid knowledge of the MVC architectural pattern and MySQL database design.
                  Dedicated to delivering technology solutions that meet business needs and improve operational
                  efficiency. Completed the Hacktiv8 full stack javascript bootcamp and have experience building web and
                  mobile apps using Javascript, Typescript and frameworks such as React, Next.js, Express, and React
                  Native, with both SQL and NoSQL databases.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Education</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold">Hacktiv8 Jakarta, Indonesia</h4>
                  <p className="text-sm text-muted-foreground">Full Stack JavaScript Immersive Program</p>
                  <p className="text-sm text-muted-foreground">April 2025 – August 2025</p>
                </div>
                <div>
                  <h4 className="font-semibold">Universitas Surabaya</h4>
                  <p className="text-sm text-muted-foreground">Bachelor of Computer Science (GPA 3.52/4.00)</p>
                  <p className="text-sm text-muted-foreground">2015 – 2019</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Skills */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Technical Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Object.entries(skills).map(([category, skillList]) => (
                  <div key={category}>
                    <h4 className="mb-3 font-semibold text-foreground">{category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Work Experience */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-6 text-2xl font-bold">Work Experience</h3>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle className="text-lg">{exp.position}</CardTitle>
                      <p className="text-foreground font-semibold">{exp.company}</p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <p>{exp.period}</p>
                      <p>{exp.location}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start">
                        <span className="mr-2 mt-2 h-1 w-1 rounded-full bg-foreground flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
