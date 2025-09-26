"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageCircle, X, Send } from "lucide-react"
import Image from "next/image";

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { type: "bot", content: "Hello! I'm your ExpenseTracker assistant. How can I help you?" },
  ])
  const [inputValue, setInputValue] = useState("")

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage = { type: "user", content: inputValue }
    setMessages((prev) => [...prev, userMessage])

    // Simple bot responses
    let botResponse = ""
    const input = inputValue.toLowerCase()

    if (input.includes("hello") || input.includes("hi") || input.includes("bonjour") || input.includes("salut")) {
      botResponse = "Hello! Nice to meet you. How can I help you with ExpenseTracker?"
    } else if (input.includes("service") || input.includes("feature") || input.includes("fonctionnalité")) {
      botResponse =
        "ExpenseTracker offers: real-time expense tracking, automatic categorization, smart budgets, detailed analytics, custom alerts, and family sharing. What would you like to know more about?"
    } else if (input.includes("help") || input.includes("aide")) {
      botResponse =
        "I can help you with ExpenseTracker features, app usage, or answer your general questions. What would you like to know?"
    } else {
      botResponse =
        "Thank you for your message! For detailed assistance, feel free to contact our support team or check our help section."
    }

    setTimeout(() => {
      setMessages((prev) => [...prev, { type: "bot", content: botResponse }])
    }, 1000)

    setInputValue("")
  }

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 w-14 h-14 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg z-50"
        size="icon"
      >
         <Image 
           src="/image.png"
           width={80} 
           height={60}
           alt="ExpenseTracker app interface"
           className="mx-auto rounded-2xl shadow-2xl"
         />
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-22 right-4 w-123 h-98 shadow-xl z-50">
          <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">ExpenseTracker Assistant</CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-primary-foreground hover:bg-primary/20"
              >
                <X size={20} />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-8 flex flex-col h-full">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.type === "user" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                />
                <Button onClick={handleSendMessage} size="icon">
                  <Send size={16} />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}