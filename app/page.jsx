import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { Footer } from "@/components/footer"
import { ChatBot } from "@/components/chatbot"
import { SupportButton } from "@/components/support-button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
      <HeroSection />
      <FeaturesSection />
      </main>
      <Footer />
      <ChatBot />
      <SupportButton />
    </div>
  )
}



// import { redirect } from 'next/navigation';
// export default function Home() {
//   redirect('/login');
//   return null;
// }



// app/page.jsx




