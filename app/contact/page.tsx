import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold font-montserrat text-center mb-8">Contact Us</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full name</label>
                    <Input placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <Input type="email" placeholder="your@email.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Subject</label>
                    <Input placeholder="Subject of your message" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <Textarea placeholder="Your message..." rows={5} />
                  </div>
                  <Button className="w-full">Send message</Button>
                </form>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-6">Contact information</h2>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <Mail className="text-accent" size={24} />
                        <CardTitle>Email</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p>support@expensetracker.com</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <Phone className="text-accent" size={24} />
                        <CardTitle>Phone</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p>+212 64 23 45 67 9</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <MapPin className="text-accent" size={24} />
                        <CardTitle>Address</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p>
                        Al-Melia
                        <br />
                        110000 , Rabat Maroc
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}