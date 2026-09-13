"use client";

import { useEffect, useState } from "react";
import {
  TrendingDown,
  Tag,
  Bell,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";
import { api } from "@/lib/api/client";

interface DemoProduct {
  id: string;
  title: string;
  marketplace: string;
  currentPrice: number;
  referencePrice: number;
  discountPct: number;
  rating: "great_deal" | "good_deal" | "fair";
  isAllTimeLow: boolean;
  currency: string;
  updatedAt: string;
}

const SAMPLE_PRODUCTS: DemoProduct[] = [
  {
    id: "prod-1",
    title: "Sony WH-1000XM5 Noise Canceling Headphones",
    marketplace: "Amazon",
    currentPrice: 279.99,
    referencePrice: 399.99,
    discountPct: 30.0,
    rating: "great_deal",
    isAllTimeLow: true,
    currency: "USD",
    updatedAt: "10 mins ago",
  },
  {
    id: "prod-2",
    title: "Apple MacBook Air M3 15-inch 16GB/512GB",
    marketplace: "Daraz Global",
    currentPrice: 1249.0,
    referencePrice: 1499.0,
    discountPct: 16.7,
    rating: "good_deal",
    isAllTimeLow: false,
    currency: "USD",
    updatedAt: "25 mins ago",
  },
  {
    id: "prod-3",
    title: "Dell UltraSharp 27 4K USB-C Hub Monitor (U2723QE)",
    marketplace: "Amazon",
    currentPrice: 479.5,
    referencePrice: 579.99,
    discountPct: 17.3,
    rating: "good_deal",
    isAllTimeLow: true,
    currency: "USD",
    updatedAt: "1 hour ago",
  },
  {
    id: "prod-4",
    title: "Keychron Q1 Pro Wireless Custom Mechanical Keyboard",
    marketplace: "eBay",
    currentPrice: 198.0,
    referencePrice: 210.0,
    discountPct: 5.7,
    rating: "fair",
    isAllTimeLow: false,
    currency: "USD",
    updatedAt: "3 hours ago",
  },
];

export default function DashboardPage() {
  const [backendStatus, setBackendStatus] = useState<
    "checking" | "online" | "offline"
  >("checking");
  const [activeFilter, setActiveFilter] = useState<"all" | "drops" | "atl">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await api.getHealth();
        if (res.status === "healthy" || res.status === "ok") {
          setBackendStatus("online");
        } else {
          setBackendStatus("offline");
        }
      } catch {
        setBackendStatus("offline");
      }
    }
    checkHealth();
  }, []);

  const filteredProducts = SAMPLE_PRODUCTS.filter((p) => {
    if (activeFilter === "drops" && p.discountPct < 15) return false;
    if (activeFilter === "atl" && !p.isAllTimeLow) return false;
    if (
      searchQuery &&
      !p.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.marketplace.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Top Banner & Status */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Marketplace Price Intelligence
          </h1>
          <p className="text-sm text-slate-500">
            Real-time discount scoring, historical baselines, and active monitors.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
            {backendStatus === "checking" && (
              <>
                <RefreshCw className="h-3.5 w-3.5 animate-spin text-slate-400" />
                Connecting to backend...
              </>
            )}
            {backendStatus === "online" && (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-semibold">
                  FastAPI Backend Online
                </span>
              </>
            )}
            {backendStatus === "offline" && (
              <>
                <AlertCircle className="h-3.5 w-3.5 text-amber-500" />
                <span className="text-slate-600">
                  Backend Offline (Showing cached)
                </span>
              </>
            )}
          </div>

          <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700">
            <Plus className="h-4 w-4" />
            Track New Product
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Tracked Products
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Tag className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">1,248</span>
            <span className="text-xs font-semibold text-emerald-600">+12% this week</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Active Price Alerts
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Bell className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">86</span>
            <span className="text-xs font-medium text-slate-500">Across 4 marketplaces</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Verified Real Deals
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <TrendingDown className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-2xl font-black text-emerald-600">34</span>
            <span className="text-xs font-semibold text-slate-600">Avg. 24.8% off</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Active Marketplaces
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
              <ExternalLink className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">3</span>
            <span className="text-xs font-medium text-slate-500">Amazon, Daraz, eBay</span>
          </div>
        </div>
      </div>

      {/* Main Table Section */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Table Controls */}
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          {/* Filter Pills */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveFilter("all")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeFilter === "all"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              All Products ({SAMPLE_PRODUCTS.length})
            </button>
            <button
              onClick={() => setActiveFilter("drops")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeFilter === "drops"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              Major Price Drops (&gt;15%)
            </button>
            <button
              onClick={() => setActiveFilter("atl")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeFilter === "atl"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              All-Time Lows
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search product or store..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Products Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
              <tr>
                <th className="px-6 py-3.5">Product</th>
                <th className="px-4 py-3.5">Marketplace</th>
                <th className="px-4 py-3.5">Current Price</th>
                <th className="px-4 py-3.5">Reference Baseline</th>
                <th className="px-4 py-3.5">Deal Rating</th>
                <th className="px-4 py-3.5">Historical Status</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{p.title}</div>
                    <div className="text-[11px] text-slate-400">
                      Last checked: {p.updatedAt}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex rounded-md bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-700">
                      {p.marketplace}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="font-black text-slate-900 text-sm">
                      ${p.currentPrice.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-slate-400 line-through">
                      ${p.referencePrice.toFixed(2)}
                    </span>
                    <span className="ml-2 font-bold text-emerald-600">
                      -{p.discountPct.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    {p.rating === "great_deal" && (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800">
                        Great Deal
                      </span>
                    )}
                    {p.rating === "good_deal" && (
                      <span className="rounded-full bg-blue-100 px-2.5 py-0.5 font-bold text-blue-800">
                        Good Deal
                      </span>
                    )}
                    {p.rating === "fair" && (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-600">
                        Fair Price
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    {p.isAllTimeLow ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        All-Time Low
                      </span>
                    ) : (
                      <span className="text-slate-400">Normal range</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition">
                      Set Alert
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
