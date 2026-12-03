export interface GuruWordPressConfig {
  mode?: 'wordpress' | 'standalone';
  apiBase?: string;
  wpNonce?: string;
  pluginDistUrl?: string;
  woocommerceActive?: boolean;
  wcStoreApiBase?: string;
  cartUrl?: string;
  checkoutUrl?: string;
}

declare global {
  interface Window {
    GURU_WP_CONFIG?: GuruWordPressConfig;
  }
}

function stripTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

export function getRuntimeConfig(): Required<
  Pick<GuruWordPressConfig, 'mode' | 'apiBase' | 'woocommerceActive' | 'wcStoreApiBase'>
> &
  GuruWordPressConfig {
  const wp = typeof window !== 'undefined' ? window.GURU_WP_CONFIG : undefined;
  const envApiBase = import.meta.env.VITE_API_BASE as string | undefined;
  const envWcBase = import.meta.env.VITE_WC_STORE_API_BASE as string | undefined;

  const apiBase = stripTrailingSlash(wp?.apiBase || envApiBase || '/api');
  const wcStoreApiBase = stripTrailingSlash(wp?.wcStoreApiBase || envWcBase || '');

  return {
    mode: wp?.mode ?? (wp?.apiBase ? 'wordpress' : 'standalone'),
    apiBase,
    wpNonce: wp?.wpNonce,
    pluginDistUrl: wp?.pluginDistUrl,
    woocommerceActive: Boolean(wp?.woocommerceActive || wcStoreApiBase),
    wcStoreApiBase,
    cartUrl: wp?.cartUrl || (wcStoreApiBase ? '/cart/' : ''),
    checkoutUrl: wp?.checkoutUrl || (wcStoreApiBase ? '/checkout/' : ''),
  };
}

export async function submitPortalForm<TResponse>(
  endpoint: 'employer-inquiry' | 'candidate-apply' | 'contact' | 'employee-support',
  payload: Record<string, unknown>
): Promise<{ ok: boolean; status: number; data: TResponse & { error?: string } }> {
  const config = getRuntimeConfig();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (config.wpNonce) {
    headers['X-WP-Nonce'] = config.wpNonce;
  }

  const response = await fetch(`${config.apiBase}/${endpoint}`, {
    method: 'POST',
    headers,
    credentials: config.mode === 'wordpress' ? 'same-origin' : 'omit',
    body: JSON.stringify(payload),
  });

  const data = (await response.json()) as TResponse & { error?: string };
  return { ok: response.ok, status: response.status, data };
}

/* -------------------------------------------------------------------------- */
/* WooCommerce Store API v1 Service Layer                                      */
/* -------------------------------------------------------------------------- */

export interface StoreApiProductPrice {
  price: string;
  regular_price: string;
  sale_price: string;
  currency_code: string;
  currency_symbol: string;
  currency_minor_unit: number;
  currency_decimal_separator: string;
  currency_thousand_separator: string;
  currency_prefix: string;
  currency_suffix: string;
}

export interface StoreApiProductImage {
  id: number;
  src: string;
  thumbnail: string;
  alt: string;
}

export interface StoreApiProduct {
  id: number;
  name: string;
  slug: string;
  sku: string;
  permalink: string;
  short_description: string;
  description: string;
  prices: StoreApiProductPrice;
  images: StoreApiProductImage[];
  is_purchasable: boolean;
  is_in_stock: boolean;
  add_to_cart?: {
    text: string;
    description: string;
  };
}

export interface StoreApiCartItem {
  key: string;
  id: number;
  quantity: number;
  name: string;
  sku: string;
  permalink: string;
  totals: {
    line_total: string;
    currency_symbol: string;
    currency_minor_unit: number;
  };
}

export interface StoreApiCart {
  items: StoreApiCartItem[];
  items_count: number;
  totals: {
    total_items: string;
    total_price: string;
    currency_code: string;
    currency_symbol: string;
    currency_minor_unit: number;
  };
}

let cachedStoreNonce: string | null = null;
let cachedCartToken: string | null = null;

function captureStoreHeaders(res: Response) {
  const nonce = res.headers.get('Nonce') || res.headers.get('X-WC-Store-API-Nonce');
  if (nonce) cachedStoreNonce = nonce;
  const cartToken = res.headers.get('Cart-Token');
  if (cartToken) cachedCartToken = cartToken;
}

function buildStoreHeaders(includeNonce = false): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (includeNonce && cachedStoreNonce) {
    headers['Nonce'] = cachedStoreNonce;
  }
  if (cachedCartToken) {
    headers['Cart-Token'] = cachedCartToken;
  }
  return headers;
}

export function formatStorePrice(
  minorAmount: string | number | undefined,
  minorUnit = 2,
  symbol = '$'
): string {
  const numeric = Number(minorAmount ?? 0);
  if (!Number.isFinite(numeric)) return `${symbol}0.00`;
  const divided = numeric / Math.pow(10, minorUnit);
  return `${symbol}${divided.toLocaleString('en-US', {
    minimumFractionDigits: minorUnit,
    maximumFractionDigits: minorUnit,
  })}`;
}

export const wcStoreApi = {
  isConfigured(): boolean {
    return Boolean(getRuntimeConfig().wcStoreApiBase);
  },

  async getProducts(params?: {
    perPage?: number;
    search?: string;
    category?: string;
  }): Promise<StoreApiProduct[]> {
    const { wcStoreApiBase } = getRuntimeConfig();
    if (!wcStoreApiBase) return [];

    const query = new URLSearchParams();
    query.set('per_page', String(params?.perPage ?? 12));
    if (params?.search) query.set('search', params.search);
    if (params?.category) query.set('category', params.category);

    const res = await fetch(`${wcStoreApiBase}/products?${query.toString()}`, {
      credentials: 'include',
    });
    captureStoreHeaders(res);
    if (!res.ok) {
      throw new Error(`WooCommerce products request failed (${res.status})`);
    }
    return (await res.json()) as StoreApiProduct[];
  },

  async getCart(): Promise<StoreApiCart | null> {
    const { wcStoreApiBase } = getRuntimeConfig();
    if (!wcStoreApiBase) return null;

    const res = await fetch(`${wcStoreApiBase}/cart`, {
      headers: buildStoreHeaders(false),
      credentials: 'include',
    });
    captureStoreHeaders(res);
    if (!res.ok) {
      throw new Error(`WooCommerce cart request failed (${res.status})`);
    }
    return (await res.json()) as StoreApiCart;
  },

  async ensureNonce(): Promise<void> {
    if (!cachedStoreNonce) {
      await this.getCart();
    }
  },

  async addToCart(productId: number, quantity = 1): Promise<StoreApiCart> {
    const { wcStoreApiBase } = getRuntimeConfig();
    if (!wcStoreApiBase) {
      throw new Error('WooCommerce Store API base URL is not configured.');
    }
    await this.ensureNonce();

    const res = await fetch(`${wcStoreApiBase}/cart/add-item`, {
      method: 'POST',
      headers: buildStoreHeaders(true),
      credentials: 'include',
      body: JSON.stringify({ id: productId, quantity }),
    });
    captureStoreHeaders(res);
    if (!res.ok) {
      const errData = (await res.json().catch(() => ({}))) as { message?: string };
      throw new Error(errData.message || `Unable to add product (${res.status}).`);
    }
    return (await res.json()) as StoreApiCart;
  },

  async updateCartItem(key: string, quantity: number): Promise<StoreApiCart> {
    const { wcStoreApiBase } = getRuntimeConfig();
    if (!wcStoreApiBase) {
      throw new Error('WooCommerce Store API base URL is not configured.');
    }
    await this.ensureNonce();

    const res = await fetch(`${wcStoreApiBase}/cart/update-item`, {
      method: 'POST',
      headers: buildStoreHeaders(true),
      credentials: 'include',
      body: JSON.stringify({ key, quantity }),
    });
    captureStoreHeaders(res);
    if (!res.ok) {
      throw new Error(`Unable to update cart item (${res.status}).`);
    }
    return (await res.json()) as StoreApiCart;
  },

  async removeCartItem(key: string): Promise<StoreApiCart> {
    const { wcStoreApiBase } = getRuntimeConfig();
    if (!wcStoreApiBase) {
      throw new Error('WooCommerce Store API base URL is not configured.');
    }
    await this.ensureNonce();

    const res = await fetch(`${wcStoreApiBase}/cart/remove-item`, {
      method: 'POST',
      headers: buildStoreHeaders(true),
      credentials: 'include',
      body: JSON.stringify({ key }),
    });
    captureStoreHeaders(res);
    if (!res.ok) {
      throw new Error(`Unable to remove cart item (${res.status}).`);
    }
    return (await res.json()) as StoreApiCart;
  },
};
