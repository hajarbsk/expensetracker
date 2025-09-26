/* eslint-disable @next/next/no-img-element */
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Smartphone, Download, Star } from "lucide-react"
import Image from "next/image";
import { Button } from "@/components/ui/button"

export default function AppPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold font-montserrat mb-8">Download the ExpenseTracker App</h1>

            <div className="mb-12">
              <Image 
                src="/images/hero-screenshot.png"
                width={400} 
                height={500}
                alt="ExpenseTracker app interface"
                className="mx-auto rounded-2xl shadow-2xl"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card>
                <CardHeader>
                  <Smartphone className="mx-auto text-accent mb-4" size={48} />
                  <CardTitle>Android Application</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-6">
                    Available on Google Play Store. Manage your expenses wherever you are with our optimized
                    mobile application.
                  </p>
                  <Button className="w-full">
                    <Download className="mr-2" size={20} />
                    Download for Android
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Star className="mx-auto text-accent mb-4" size={48} />
                  <CardTitle>Mobile Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-left space-y-2">
                    <li>• Real-time synchronization</li>
                    <li>• Receipt scanning by photo</li>
                    <li>• Smart notifications</li>
                    <li>• Offline mode</li>
                    <li>• Mobile-optimized interface</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="bg-muted/30 rounded-2xl p-8">
              <h2 className="text-2xl font-semibold mb-4">Coming soon</h2>
              <p className="text-muted-foreground mb-6">
                Our mobile application is currently in development and will soon be available on Google Play
                Store. Sign up to be notified of the launch!
              </p>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                Notify me of the launch
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}