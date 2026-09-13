import {
  HealthResponse,
  RootResponse,
  DiscountAnalysis,
  PriceHistoryPoint,
  Product,
} from "@/types/api";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";

class ApiClientError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    public data?: unknown
  ) {
    super(`API Error ${status}: ${statusText}`);
    this.name = "ApiClientError";
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  try {
    const res = await fetch(url, {
      ...options,
      headers,
    });

    if (!res.ok) {
      let errorBody: unknown;
      try {
        errorBody = await res.json();
      } catch {
        errorBody = await res.text();
      }
      throw new ApiClientError(res.status, res.statusText, errorBody);
    }

    return (await res.json()) as T;
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }
    throw new Error(
      `Network or server connection failed for ${url}: ${(error as Error).message}`
    );
  }
}

export const api = {
  // System Health
  async getHealth(): Promise<HealthResponse> {
    return request<HealthResponse>("/health");
  },

  async getRoot(): Promise<RootResponse> {
    return request<RootResponse>("/");
  },

  // Pricing Intelligence
  async analyzeDiscount(productId: string): Promise<DiscountAnalysis> {
    return request<DiscountAnalysis>(`/pricing/analyze?product_id=${productId}`);
  },

  async getPriceHistory(productId: string): Promise<PriceHistoryPoint[]> {
    return request<PriceHistoryPoint[]>(`/pricing/history?product_id=${productId}`);
  },

  // Products
  async getProducts(): Promise<Product[]> {
    return request<Product[]>("/products");
  },
};
