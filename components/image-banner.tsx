"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const bannerImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/353638346.jpg-5lVrH9sB4u4PN5QxP0WZqjJRO13DIm.jpeg",
    alt: "University of Barishal Main Building",
    title: "University of Barishal",
    description: "Excellence in Computer Science & Engineering Education",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/485658629_1846222006212480_398310652703987403_n.jpg-EbyfrnRjMfMG1g4w5I5ri83pznSEh2.jpeg",
    alt: "Computer Lab 1",
    title: "Advanced Computing Labs",
    description: "State-of-the-art facilities for hands-on programming experience",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/483756940_633625672852684_5284725810487768326_n.jpg-wq0x2eMFkEZfjrqo82oOF6ohONm5if.jpeg",
    alt: "Computer Lab 2",
    title: "Modern Learning Environment",
    description: "Collaborative spaces equipped with latest technology",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/458596538_1952340835278825_1154823229004046614_n.jpg-sqYOVSnyGkEeLmgKC45AYxu0oqf7T9.jpeg",
    alt: "Programming Lab",
    title: "Innovation Hub",
    description: "Where future software engineers develop their skills",
  },
]

export function ImageBanner() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % bannerImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + bannerImages.length) % bannerImages.length)
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % bannerImages.length)
  }

  return (
    <section className="relative h-[60vh] lg:h-[70vh] overflow-hidden">
      {/* Image Carousel */}
      <div className="relative w-full h-full">
        {bannerImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ${
              index === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            <img
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-4 max-w-4xl">
          <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl mb-4 drop-shadow-lg">
            Department of
            <br />
            <span className="font-black text-white">Computer Science & Engineering</span>
          </h1>
          <p className="text-lg sm:text-xl mb-6 opacity-90 font-medium drop-shadow-md">
            {bannerImages[currentIndex].description}
          </p>
        </div>
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 hover:text-white hover:scale-110 transition-all duration-300 shadow-md"
        onClick={goToPrevious}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 hover:text-white hover:scale-110 transition-all duration-300 shadow-md"
        onClick={goToNext}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {bannerImages.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 shadow-sm ${
              index === currentIndex ? "bg-white shadow-md" : "bg-white/50 hover:bg-white/70"
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </section>
  )
}
