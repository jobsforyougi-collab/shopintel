/**
 * ShopIntel API Type Definitions
 * Aligned with backend FastAPI schemas and SQLAlchemy models
 */

export interface HealthResponse {
  status: string;
  app: string;
  version: string;
}

export interface RootResponse {
  app: string;
  version: string;
  docs: string;
  health: string;
}

export interface Marketplace {
  id: string;
  name: string;
  code: string;
  baseUrl: string;
  isActive: boolean;
}

export interface Product {
  id: string;
  title: string;
  brand?: string;
  category?: string;
  sku?: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CurrentPrice {
  id: string;
  marketplaceProductId: string;
  amount: number;
  currency: string;
  availability: "in_stock" | "out_of_stock" | "preorder";
  observedAt: string;
  referenceAmount?: number;
}

export interface PriceHistoryPoint {
  id: string;
  amount: number;
  currency: string;
  recordedAt: string;
  sellerId?: string;
}

export interface DiscountAnalysis {
  productId: string;
  currentPrice: number;
  originalPrice: number;
  discountPercentage: number;
  isAllTimeLow: boolean;
  averageHistoricalPrice: number;
  dealRating: "great_deal" | "good_deal" | "fair" | "overpriced";
  savingsAmount: number;
}

export interface PriceAlert {
  id: string;
  productId: string;
  productTitle: string;
  targetPrice: number;
  currentPrice: number;
  currency: string;
  status: "active" | "triggered" | "disabled";
  createdAt: string;
  notifyChannels: ("email" | "whatsapp" | "push")[];
}
