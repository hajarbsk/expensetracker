import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Target, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold font-montserrat text-center mb-8">About ExpenseTracker</h1>

            <div className="prose prose-lg mx-auto mb-12">
              <p className="text-lg text-muted-foreground text-center">
                ExpenseTracker was born from the desire to simplify personal financial management. Our mission is
                to make expense tracking accessible, smart and efficient for everyone.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card>
                <CardHeader className="text-center">
                  <Users className="mx-auto text-accent mb-4" size={48} />
                  <CardTitle>Our Team</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p>A passionate team of developers and financial experts dedicated to your success.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <Target className="mx-auto text-accent mb-4" size={48} />
                  <CardTitle>Our Mission</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p>Democratize financial management with simple, powerful and secure tools.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <Award className="mx-auto text-accent mb-4" size={48} />
                  <CardTitle>Our Values</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p>Transparency, security and innovation at the service of your financial well-being.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}