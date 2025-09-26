import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold font-montserrat text-center mb-8">Privacy Policy</h1>

            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground mb-8">Last updated: August 23, 2024</p>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">1. Data Collection</h2>
                <p>
                  ExpenseTracker only collects data necessary for the application's functionality:
                  account information, transaction data, and user preferences.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">2. Data Usage</h2>
                <p>
                  Your data is used exclusively to provide our expense tracking services, generate
                  personalized analyses, and improve your user experience.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">3. Security</h2>
                <p>
                  We use bank-level encryption to protect all your financial data. Your
                  information is stored securely and is never shared with third parties.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">4. Your Rights</h2>
                <p>
                  You have the right to access, modify, or delete your personal data at any time.
                  Contact us at privacy@expensetracker.com to exercise these rights.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">5. Contact</h2>
                <p>
                  For any questions regarding this privacy policy, contact us at
                  privacy@expensetracker.com.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}