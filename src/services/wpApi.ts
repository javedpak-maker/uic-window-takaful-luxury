import {
  CLAIM_GUIDES,
  FALLBACK_PAGES,
  FALLBACK_PRODUCTS,
  NETWORK_FACILITIES,
  OFFICIAL_SHARIAH_CERTIFICATE,
  SHARIAH_BOARD,
  SHARIAH_REPORTS,
} from '../data/fallbackData';
import type {
  ClaimGuide,
  NetworkFacility,
  ShariahCertificate,
  ShariahReport,
  ShariahScholar,
  TakafulProduct,
  WPPageContent,
} from '../types/takaful';

const WP_API_BASE = import.meta.env.VITE_WP_API_URL as string | undefined;
const FETCH_TIMEOUT_MS = 2800;

interface WPRawProduct {
  id: number;
  slug: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  acf?: Partial<TakafulProduct>;
}

interface WPRawPage {
  slug: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  acf?: {
    arabic_subtitle?: string;
    sections?: { heading: string; body: string }[];
  };
}

function stripHtml(html?: string): string {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '').trim();
}

async function fetchWithTimeout<T>(endpoint: string): Promise<T | null> {
  if (!WP_API_BASE) return null;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(`${WP_API_BASE.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    // Graceful silent fallback to authentic UIC Window Takaful dataset
    return null;
  } finally {
    window.clearTimeout(timeout);
  }
}

export async function getTakafulProducts(): Promise<{
  data: TakafulProduct[];
  source: 'wordpress' | 'fallback';
}> {
  const raw = await fetchWithTimeout<WPRawProduct[]>('takaful_products?per_page=20&_embed');
  if (raw && Array.isArray(raw) && raw.length > 0) {
    const mapped: TakafulProduct[] = raw.map((item, idx) => {
      const base = FALLBACK_PRODUCTS.find((p) => p.slug === item.slug) || FALLBACK_PRODUCTS[idx % FALLBACK_PRODUCTS.length];
      return {
        ...base,
        id: item.id,
        slug: item.slug,
        title: stripHtml(item.title?.rendered) || base.title,
        shortDescription: stripHtml(item.excerpt?.rendered) || base.shortDescription,
        ...(item.acf || {}),
      };
    });
    return { data: mapped, source: 'wordpress' };
  }
  return { data: FALLBACK_PRODUCTS, source: 'fallback' };
}

export async function getTakafulProductBySlug(slug: string): Promise<TakafulProduct | null> {
  const raw = await fetchWithTimeout<WPRawProduct[]>(`takaful_products?slug=${encodeURIComponent(slug)}`);
  if (raw && Array.isArray(raw) && raw.length > 0) {
    const item = raw[0];
    const base = FALLBACK_PRODUCTS.find((p) => p.slug === slug) || FALLBACK_PRODUCTS[0];
    return {
      ...base,
      id: item.id,
      slug: item.slug,
      title: stripHtml(item.title?.rendered) || base.title,
      shortDescription: stripHtml(item.excerpt?.rendered) || base.shortDescription,
      ...(item.acf || {}),
    };
  }
  return FALLBACK_PRODUCTS.find((p) => p.slug === slug) || null;
}

export async function getShariahComplianceData(): Promise<{
  scholars: ShariahScholar[];
  certificate: ShariahCertificate;
  reports: ShariahReport[];
}> {
  const raw = await fetchWithTimeout<{
    scholars?: ShariahScholar[];
    certificate?: ShariahCertificate;
    reports?: ShariahReport[];
  }>('shariah_reports');

  if (raw && raw.scholars && raw.certificate && raw.reports) {
    return {
      scholars: raw.scholars,
      certificate: raw.certificate,
      reports: raw.reports,
    };
  }
  return {
    scholars: SHARIAH_BOARD,
    certificate: OFFICIAL_SHARIAH_CERTIFICATE,
    reports: SHARIAH_REPORTS,
  };
}

export async function getClaimsAndNetworkData(): Promise<{
  guides: ClaimGuide[];
  facilities: NetworkFacility[];
}> {
  const raw = await fetchWithTimeout<{
    guides?: ClaimGuide[];
    facilities?: NetworkFacility[];
  }>('claims_info');

  if (raw && raw.guides && raw.facilities) {
    return { guides: raw.guides, facilities: raw.facilities };
  }
  return {
    guides: CLAIM_GUIDES,
    facilities: NETWORK_FACILITIES,
  };
}

export async function getWPPage(slug: string): Promise<WPPageContent> {
  const raw = await fetchWithTimeout<WPRawPage[]>(`pages?slug=${encodeURIComponent(slug)}`);
  const fallback = FALLBACK_PAGES[slug] || FALLBACK_PAGES['about-us'];
  if (raw && Array.isArray(raw) && raw.length > 0) {
    const item = raw[0];
    return {
      slug: item.slug,
      title: stripHtml(item.title?.rendered) || fallback.title,
      arabicSubtitle: item.acf?.arabic_subtitle || fallback.arabicSubtitle,
      excerpt: stripHtml(item.excerpt?.rendered) || fallback.excerpt,
      sections: item.acf?.sections || fallback.sections,
    };
  }
  return fallback;
}
