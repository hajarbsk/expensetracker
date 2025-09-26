"use client"

import { Button } from "@/components/ui/button"
import { Headphones } from "lucide-react"

export function SupportButton() {
  const handleSupportClick = () => {
    // In a real app, this would open a support ticket system
    alert("Support client - Nous vous contacterons sous peu !")
  }

  return (
    <Button
      onClick={handleSupportClick}
      className="fixed bottom-20 right-4 w-12 h-12 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg z-40"
      size="icon"
    >
      <Headphones size={20} color="green" />
    </Button>
  )
}
