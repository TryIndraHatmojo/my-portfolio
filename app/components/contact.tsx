"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export default function Contact() {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/6281247025200", "_blank")
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-background py-20">
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl"
        >
          <h2 className="mb-6 text-3xl font-bold tracking-tighter sm:text-4xl">Get In Touch</h2>
          <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
            Let's work together. I'm open to job opportunities, freelance projects, and tech discussions. Feel free to
            reach out!
          </p>
          <Button
            onClick={handleWhatsAppClick}
            className="bg-foreground text-background hover:bg-foreground/90 transition-colors"
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            Chat me
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
