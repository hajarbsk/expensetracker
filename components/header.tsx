"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image";
import { usePathname } from "next/navigation"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
 const pathname = usePathname()
  // Fonction pour déterminer si un lien est actif
  const isActive = (path: string) => {
    return pathname === path
  }
  return (
    <header className="bg-primary text-primary-foreground shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
         
         <Link href="/" className="flex items-center gap-2 text-2xl font-bold font-montserrat">
  <Image 
    src="/4d-logo.png"
    width={40} 
    height={40}
    alt="Interface de l'application ExpenseTracker"
    className="rounded-2xl shadow-2xl"
  />
  <h2>ExpenseTracker</h2>
</Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/"  className={`hover:text-accent transition-colors px-3 py-2 rounded-lg ${
                isActive("/") 
                  ? "bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a] text-white shadow-md" 
                  : ""
              }`}
            >
              Home
            </Link>
           <Link 
              href="/about" 
              className={`hover:text-accent transition-colors px-3 py-2 rounded-lg ${
                isActive("/about") 
                  ? "bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a] text-white shadow-md" 
                  : ""
              }`}
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className={`hover:text-accent transition-colors px-3 py-2 rounded-lg ${
                isActive("/contact") 
                  ? "bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a] text-white shadow-md" 
                  : ""
              }`}
            >
              Contact
            </Link>
            <Link 
              href="/privacy" 
              className={`hover:text-accent transition-colors px-3 py-2 rounded-lg ${
                isActive("/privacy") 
                  ? "bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a] text-white shadow-md" 
                  : ""
              }`}
            >
              Privacy
            </Link>
            <Link 
              href="/app" 
              className={`hover:text-accent transition-colors px-3 py-2 rounded-lg ${
                isActive("/app") 
                  ? "bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a] text-white shadow-md" 
                  : ""
              }`}
            >
              App
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-primary-foreground hover:bg-primary/20"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-primary-foreground/20">
            <div className="flex flex-col space-y-4 pt-4">
              <Link href="/" className="hover:text-accent  transition-colors">
                Home
              </Link>
              <Link href="/about" className="hover:text-accent transition-colors">
                About
              </Link>
              <Link href="/contact" className="hover:text-accent transition-colors">
                Contact
              </Link>
              <Link href="/privacy" className="hover:text-accent transition-colors">
                Privacy
              </Link>
              <Link href="/app" className="hover:text-accent transition-colors">
                App
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

