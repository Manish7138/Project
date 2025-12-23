import { Button } from "@/components/ui/button"
import { ArrowRight, BarChart3, Shield, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">MFMS</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/auth/register">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="container mx-auto px-4 py-20 text-center">
          <h1 className="mb-6 text-5xl font-bold text-gray-900 md:text-6xl">
            Professional Mutual Fund
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Management System
            </span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600">
            Comprehensive platform for investors, portfolio managers, and administrators. Real-time analytics, secure
            transactions, and powerful fund management tools.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/auth/register">
              <Button size="lg" className="gap-2">
                Start Investing <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button size="lg" variant="outline">
                Sign In
              </Button>
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg border bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Real-Time Analytics</h3>
              <p className="text-gray-600">
                Track fund performance with live NAV updates, performance metrics, and comprehensive portfolio
                analytics.
              </p>
            </div>
            <div className="rounded-lg border bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Secure Transactions</h3>
              <p className="text-gray-600">
                Enterprise-grade security with encrypted data, audit trails, and role-based access control.
              </p>
            </div>
            <div className="rounded-lg border bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Fund Management</h3>
              <p className="text-gray-600">
                Complete fund lifecycle management with automated NAV calculation and performance tracking.
              </p>
            </div>
          </div>
        </section>

        {/* User Roles */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">Built for Every Role</h2>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="mb-4 text-4xl">📊</div>
                <h3 className="mb-2 text-xl font-semibold">Investors</h3>
                <p className="text-gray-600">Explore funds, manage investments, track portfolio performance</p>
              </div>
              <div className="text-center">
                <div className="mb-4 text-4xl">💼</div>
                <h3 className="mb-2 text-xl font-semibold">Portfolio Managers</h3>
                <p className="text-gray-600">Analyze markets, execute trades, optimize fund allocation</p>
              </div>
              <div className="text-center">
                <div className="mb-4 text-4xl">⚙️</div>
                <h3 className="mb-2 text-xl font-semibold">Administrators</h3>
                <p className="text-gray-600">System oversight, compliance, reporting and audit management</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white py-8">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>&copy; 2025 Mutual Fund Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
