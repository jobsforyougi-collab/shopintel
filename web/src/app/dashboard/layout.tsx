import Link from "next/link";
import {
  ShoppingBag,
  LayoutDashboard,
  Tag,
  Bell,
  Globe2,
  BarChart3,
  Settings,
  ArrowLeft,
  Activity,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-slate-200 bg-white flex flex-col justify-between hidden md:flex">
        <div>
          {/* Logo Header */}
          <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-900 leading-tight">ShopIntel</span>
              <span className="text-[11px] text-slate-500">Intelligence Console</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1 p-4">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition"
            >
              <LayoutDashboard className="h-4 w-4 text-blue-600" />
              Overview
            </Link>
            <a
              href="#products"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition"
            >
              <Tag className="h-4 w-4 text-slate-400" />
              Products Catalog
            </a>
            <a
              href="#alerts"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition"
            >
              <Bell className="h-4 w-4 text-slate-400" />
              Price Alerts
            </a>
            <a
              href="#marketplaces"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition"
            >
              <Globe2 className="h-4 w-4 text-slate-400" />
              Marketplaces
            </a>
            <a
              href="#analytics"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition"
            >
              <BarChart3 className="h-4 w-4 text-slate-400" />
              Deal Analytics
            </a>
            <a
              href="#settings"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition"
            >
              <Settings className="h-4 w-4 text-slate-400" />
              Settings
            </a>
          </nav>
        </div>

        {/* Bottom Sidebar Widget */}
        <div className="border-t border-slate-200 p-4 space-y-3">
          <div className="rounded-xl bg-slate-50 p-3 border border-slate-200">
            <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
              <span className="flex items-center gap-1.5 font-medium">
                <Activity className="h-3.5 w-3.5 text-emerald-600" />
                Backend API
              </span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                v1 Ready
              </span>
            </div>
            <p className="text-[11px] text-slate-500 truncate">http://localhost:8000/api/v1</p>
          </div>

          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition px-2 py-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Public Site
          </Link>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-base font-bold text-slate-800">Shopping Intelligence Dashboard</h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 hidden sm:inline">Active Workspace:</span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 border border-slate-200">
              ShopIntel Staging
            </span>
          </div>
        </header>

        {/* Main Content View */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
