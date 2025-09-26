import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, PieChart, Wallet, Bell, Users, Lock } from "lucide-react"

const features = [
  {
    icon: BarChart3,
    title: "Detailed Analysis",
    description: "Visualize your expenses with interactive charts and personalized reports.",
  },
  {
    icon: PieChart,
    title: "Automatic Categorization",
    description: "Built-in AI to automatically classify your transactions by category.",
  },
  {
    icon: Wallet,
    title: "Smart Budgets",
    description: "Create adaptive budgets that evolve with your spending habits.",
  },
  {
    icon: Bell,
    title: "Custom Alerts",
    description: "Receive notifications to stay within your budget limits.",
  },
  {
    icon: Users,
    title: "Family Sharing",
    description: "Manage family finances with secure shared accounts.",
  },
  {
    icon: Lock,
    title: "Bank-Level Security",
    description: "Bank-grade encryption to protect all your financial data.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-montserrat mb-4">
            Powerful Features for Simplified Management
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover all the tools you need to take control of your finances
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="text-accent" size={24} />
                </div>
                <CardTitle className="font-montserrat">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}