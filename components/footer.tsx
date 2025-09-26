import Link from "next/link"
import { Button } from "./ui/button"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold font-montserrat mb-4">ExpenseTracker</h3>
            <p className="text-primary-foreground/80 mb-4">
             The modern expense management application that helps you achieve your financial goals.
            </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="relative overflow-hidden bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a] text-white hover:from-[#d4fc5f] hover:to-[#2a4baa] px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
              <Link href="/login" className="text-white no-underline">
                Log In / Sign Up →
              </Link>
            </Button>
          </div>
          </div>
          

          <div>
            <h4 className="font-semibold mb-4">Useful Links</h4>
            <div className="space-y-2">
              <Link href="/about" className="block hover:text-accent transition-colors">
                About
              </Link>
              <Link href="/contact" className="block hover:text-accent transition-colors">
                Contact
              </Link>
              
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <div className="space-y-2">
              <Link href="/app" className="block hover:text-accent transition-colors">
                Download the App
              </Link>
              <Link href="/privacy" className="block hover:text-accent transition-colors">
                Privacy
              </Link>
              
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/80">© 2024 ExpenseTracker. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
