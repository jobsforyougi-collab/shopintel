import Link from "next/link";
import {
  TrendingDown,
  ShieldCheck,
  BellRing,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Layers,
  BarChart3,
  ExternalLink,
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Shop<span className="text-blue-600">Intel</span>
              </span>
              <span className="ml-2 rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 border border-blue-200">
                v0.1
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="transition hover:text-blue-600">
              Features
            </a>
            <a href="#intelligence" className="transition hover:text-blue-600">
              Intelligence Engine
            </a>
            <a href="#architecture" className="transition hover:text-blue-600">
              Architecture
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Open Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/70 px-3 py-1 text-xs font-semibold text-blue-700 mb-6">
                <Sparkles className="h-3.5 w-3.5" />
                AI-Driven Price & Deal Intelligence
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Smart shopping starts with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  real-time data
                </span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-600 max-w-2xl mx-auto lg:mx-0">
                ShopIntel tracks prices across marketplaces, verifies discount authenticity
                against historical baselines, and triggers automated instant alerts when
                true all-time low deals occur.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-700"
                >
                  Explore Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="http://localhost:8000/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                >
                  API Swagger Docs
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
              </div>

              {/* Badges */}
              <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Verified Historical Baselines
                </div>
                <div className="flex items-center gap-1.5">
                  <TrendingDown className="h-4 w-4 text-blue-600" />
                  Instant Price Drop Detection
                </div>
                <div className="flex items-center gap-1.5">
                  <BellRing className="h-4 w-4 text-indigo-600" />
                  Multi-Channel Notification Ready
                </div>
              </div>
            </div>

            {/* Hero Live Preview Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xl shadow-slate-200/50">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Live Deal Evaluation
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200">
                    GREAT DEAL
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <span className="text-xs font-medium text-slate-400">Sample Product</span>
                    <h3 className="text-lg font-bold text-slate-900">
                      Sony WH-1000XM5 Wireless Headphones
                    </h3>
                    <p className="text-xs text-slate-500">Amazon Marketplace • SKU: SNY-XM5-BLK</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4 border border-slate-100">
                    <div>
                      <span className="text-xs text-slate-500">Current Observed Price</span>
                      <p className="text-2xl font-black text-slate-900">$279.99</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500">Regular Reference</span>
                      <p className="text-lg font-bold text-slate-400 line-through">$399.99</p>
                      <span className="inline-block text-xs font-bold text-emerald-600">
                        30.0% Real Discount
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Historical Average:</span>
                      <span className="font-semibold text-slate-800">$349.50</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>All-Time Low Status:</span>
                      <span className="font-semibold text-emerald-600">Yes (Lowest in 180 days)</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Potential Savings:</span>
                      <span className="font-semibold text-slate-900">$120.00</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/dashboard"
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                    >
                      Track this in Dashboard
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="border-t border-slate-200 bg-slate-50/50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Core Capabilities
            </h2>
            <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Engineered for data accuracy & speed
            </p>
            <p className="mt-4 text-base text-slate-600">
              Never be misled by fake retail discount percentages. ShopIntel builds verified
              time-series models for true decision intelligence.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 mb-4">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Price History Tracking</h3>
              <p className="mt-2 text-sm text-slate-600">
                Continuous recording of price points across sellers with granular observation timestamps.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 mb-4">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Discount Analyzer</h3>
              <p className="mt-2 text-sm text-slate-600">
                Mathematical evaluation comparing current prices against reference baseline and historical averages.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 mb-4">
                <BellRing className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Automated Alerts</h3>
              <p className="mt-2 text-sm text-slate-600">
                Configurable threshold alert triggers dispatching notifications via email, WhatsApp, and push.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700 mb-4">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Multi-Marketplace</h3>
              <p className="mt-2 text-sm text-slate-600">
                Unified catalog normalization across Amazon, Daraz, eBay, and regional e-commerce stores.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs text-slate-500">
            © 2026 ShopIntel Collaboration Platform. FastAPI Backend + Next.js App Router Frontend.
          </p>
        </div>
      </footer>
    </div>
  );
}
