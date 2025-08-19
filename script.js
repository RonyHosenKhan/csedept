// Banner image carousel functionality
const bannerImages = [
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/353638346.jpg-5lVrH9sB4u4PN5QxP0WZqjJRO13DIm.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/485658629_1846222006212480_398310652703987403_n.jpg-EbyfrnRjMfMG1g4w5I5ri83pznSEh2.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/483756940_633625672852684_5284725810487768326_n.jpg-wq0x2eMFkEZfjrqo82oOF6ohONm5if.jpeg",
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/458596538_1952340835278825_1154823229004046614_n.jpg-sqYOVSnyGkEeLmgKC45AYxu0oqf7T9.jpeg",
]

let currentImageIndex = 0
const bannerImage = document.getElementById("banner-image")
const bannerDots = document.querySelectorAll(".banner-dot")
const prevBtn = document.getElementById("prev-btn")
const nextBtn = document.getElementById("next-btn")

// Initialize first dot as active
bannerDots[0].classList.add("active")

// Auto-play banner
let autoPlayInterval = setInterval(nextImage, 5000)

function updateBanner(index) {
  bannerImage.style.opacity = "0"

  setTimeout(() => {
    bannerImage.src = bannerImages[index]
    bannerImage.style.opacity = "1"

    // Update dots
    bannerDots.forEach((dot) => dot.classList.remove("active"))
    bannerDots[index].classList.add("active")
  }, 500)
}

function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % bannerImages.length
  updateBanner(currentImageIndex)
}

function prevImage() {
  currentImageIndex = (currentImageIndex - 1 + bannerImages.length) % bannerImages.length
  updateBanner(currentImageIndex)
}

// Event listeners
nextBtn.addEventListener("click", () => {
  clearInterval(autoPlayInterval)
  nextImage()
  autoPlayInterval = setInterval(nextImage, 5000)
})

prevBtn.addEventListener("click", () => {
  clearInterval(autoPlayInterval)
  prevImage()
  autoPlayInterval = setInterval(nextImage, 5000)
})

bannerDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    clearInterval(autoPlayInterval)
    currentImageIndex = index
    updateBanner(currentImageIndex)
    autoPlayInterval = setInterval(nextImage, 5000)
  })
})

// Mobile menu functionality
const mobileMenuBtn = document.getElementById("mobile-menu-btn")
const mobileMenu = document.getElementById("mobile-menu")

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden")
  if (!mobileMenu.classList.contains("hidden")) {
    mobileMenu.classList.add("mobile-menu-enter")
  }
})

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })

      // Close mobile menu if open
      mobileMenu.classList.add("hidden")
    }
  })
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in-up")
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animateElements = document.querySelectorAll(".card-hover, .bg-white")
  animateElements.forEach((el) => observer.observe(el))
})

// Header scroll effect
window.addEventListener("scroll", () => {
  const header = document.querySelector("header")
  if (window.scrollY > 100) {
    header.classList.add("bg-white/95")
    header.classList.remove("bg-white/90")
  } else {
    header.classList.add("bg-white/90")
    header.classList.remove("bg-white/95")
  }
})

// Add floating animation to chairman photo
document.addEventListener("DOMContentLoaded", () => {
  const chairmanPhoto = document.querySelector('img[alt="Chairman"]')
  if (chairmanPhoto) {
    chairmanPhoto.classList.add("float-animation")
  }
})

// Add hover effects to faculty cards
document.querySelectorAll(".shadow-lg").forEach((card) => {
  card.classList.add("card-hover")
})

// Add button animations
document.querySelectorAll('a[href^="https://www.facebook.com"]').forEach((btn) => {
  btn.classList.add("btn-animate")
})

console.log("CSE Department website loaded successfully!")
