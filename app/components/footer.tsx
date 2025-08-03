"use client"

import { useEffect, useRef } from "react"
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import * as THREE from "three"

export default function Footer() {
  const mountRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene>()
  const rendererRef = useRef<THREE.WebGLRenderer>()
  const animationIdRef = useRef<number>()

  useEffect(() => {
    if (!mountRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000,
    )
    camera.position.z = 5

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    rendererRef.current = renderer
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight)
    renderer.setClearColor(0x000000, 0)
    mountRef.current.appendChild(renderer.domElement)

    // Create floating particles
    const particlesGeometry = new THREE.BufferGeometry()
    const particlesCount = 200
    const posArray = new Float32Array(particlesCount * 3)

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 20
    }

    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(posArray, 3))

    // Particle material
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.8,
    })

    // Create particle system
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial)
    scene.add(particlesMesh)

    // Create floating geometric shapes
    const shapes: THREE.Mesh[] = []

    // Add cubes
    for (let i = 0; i < 15; i++) {
      const geometry = new THREE.BoxGeometry(0.1, 0.1, 0.1)
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(Math.random(), 0.7, 0.6),
        transparent: true,
        opacity: 0.6,
      })
      const cube = new THREE.Mesh(geometry, material)

      cube.position.set((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10)

      cube.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI)

      shapes.push(cube)
      scene.add(cube)
    }

    // Add spheres
    for (let i = 0; i < 10; i++) {
      const geometry = new THREE.SphereGeometry(0.05, 16, 16)
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(Math.random(), 0.7, 0.6),
        transparent: true,
        opacity: 0.7,
      })
      const sphere = new THREE.Mesh(geometry, material)

      sphere.position.set((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10)

      shapes.push(sphere)
      scene.add(sphere)
    }

    // Add torus shapes
    for (let i = 0; i < 8; i++) {
      const geometry = new THREE.TorusGeometry(0.08, 0.03, 8, 16)
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(Math.random(), 0.7, 0.6),
        transparent: true,
        opacity: 0.5,
      })
      const torus = new THREE.Mesh(geometry, material)

      torus.position.set((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10)

      shapes.push(torus)
      scene.add(torus)
    }

    // Animation loop
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate)

      // Rotate particles
      if (particlesMesh) {
        particlesMesh.rotation.y += 0.001
        particlesMesh.rotation.x += 0.0005
      }

      // Animate shapes
      shapes.forEach((shape, index) => {
        shape.rotation.x += 0.01 + index * 0.001
        shape.rotation.y += 0.01 + index * 0.001
        shape.position.y += Math.sin(Date.now() * 0.001 + index) * 0.001
        shape.position.x += Math.cos(Date.now() * 0.001 + index) * 0.001
      })

      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current) return

      const width = mountRef.current.clientWidth
      const height = mountRef.current.clientHeight

      camera.aspect = width / height
      camera.updateProjectionMatrix()
      rendererRef.current.setSize(width, height)
    }

    window.addEventListener("resize", handleResize)

    // Cleanup
    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
      window.removeEventListener("resize", handleResize)
      if (mountRef.current && rendererRef.current) {
        mountRef.current.removeChild(rendererRef.current.domElement)
      }
      if (rendererRef.current) {
        rendererRef.current.dispose()
      }
    }
  }, [])

  return (
    <footer className="relative border-t bg-muted/50 py-12 overflow-hidden">
      {/* Three.js Background */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full opacity-30" style={{ pointerEvents: "none" }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center">
                <MapPin className="mr-2 h-4 w-4" />
                <span>Surabaya, Indonesia</span>
              </div>
              <div className="flex items-center">
                <Phone className="mr-2 h-4 w-4" />
                <span>+6281247025200</span>
              </div>
              <div className="flex items-center">
                <Mail className="mr-2 h-4 w-4" />
                <span>tryindra3375@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <a href="#home" className="block text-muted-foreground hover:text-foreground transition-colors">
                Home
              </a>
              <a href="#about" className="block text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
              <a href="#projects" className="block text-muted-foreground hover:text-foreground transition-colors">
                Projects
              </a>
              <a href="#certifications" className="block text-muted-foreground hover:text-foreground transition-colors">
                Certifications
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/tryindra"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-background border hover:bg-foreground hover:border-foreground transition-colors group"
              >
                <Github className="h-5 w-5 group-hover:text-background transition-colors" />
              </a>
              <a
                href="https://linkedin.com/in/indra-hatmojo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-background border hover:bg-foreground hover:border-foreground transition-colors group"
              >
                <Linkedin className="h-5 w-5 group-hover:text-background transition-colors" />
              </a>
              <a
                href="mailto:tryindra3375@gmail.com"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-background border hover:bg-foreground hover:border-foreground transition-colors group"
              >
                <Mail className="h-5 w-5 group-hover:text-background transition-colors" />
              </a>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Indra Hatmojo</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Full Stack Developer specializing in modern web technologies. Building scalable applications with clean,
              maintainable code.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Indra Hatmojo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
