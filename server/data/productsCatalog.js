import { EXCEL_CATALOG_PRODUCTS, EXCEL_SIZE_CHART } from '../../src/data/sizePriceList.js';

/**
 * Authoritative Backend Product Catalog & Pricing Engine
 * Server-side source of truth: frontend prices are never trusted directly.
 */
export const BACKEND_COVER_CATALOG = {
  "standard-all-weather": {
    id: "standard-all-weather",
    name: "Standard All-Weather Cover",
    tagline: "Everyday Dust, Light Rain & Scuff Protection",
    basePrice: 1600,
    inStock: true,
    leadTime: "Dispatches in 24 Hrs"
  },
  "premium-waterproof": {
    id: "premium-waterproof",
    name: "Premium Waterproof Cover",
    tagline: "100% Monsoonal Barrier with Soft Cotton Fleece",
    basePrice: 1800,
    inStock: true,
    leadTime: "Dispatches in 24 Hrs"
  },
  "uv-shield": {
    id: "uv-shield",
    name: "UV Shield Cover",
    tagline: "Thermal Heat Reflective & Paint Preservation Guard",
    basePrice: 1900,
    inStock: true,
    leadTime: "Dispatches in 24 Hrs"
  },
  "heavy-duty-outdoor": {
    id: "heavy-duty-outdoor",
    name: "Heavy-Duty Outdoor Armor Cover",
    tagline: "Commercial-Grade Military Camo Armor for Extreme Exposure",
    basePrice: 2300,
    inStock: true,
    leadTime: "Dispatches in 24 Hrs"
  },
  "two-wheeler-camo": {
    id: "two-wheeler-camo",
    name: "Two-Wheeler / Bike Camouflage Cover",
    tagline: "Custom-Fit Defense for Motorcycles & Scooters",
    basePrice: 1600,
    inStock: true,
    leadTime: "Dispatches in 24 Hrs"
  }
};

const EXCEL_BY_ID = new Map();
for (const prod of EXCEL_CATALOG_PRODUCTS) {
  EXCEL_BY_ID.set(prod.id, prod);
  EXCEL_BY_ID.set(prod.slug, prod);
}

const SIZE_PRICE_BY_CODE = new Map();
for (const row of EXCEL_SIZE_CHART) {
  SIZE_PRICE_BY_CODE.set(row.size, row.price);
}

/**
 * Resolves an incoming cart/order item against the authoritative server catalog.
 * Never trusts client-supplied unitPrice or total.
 */
export function resolveServerProduct(item) {
  const rawId = String(item?.coverId || item?.id || '').trim();

  // 1. Direct match in official Excel catalog by ID or slug
  const exactExcel = EXCEL_BY_ID.get(rawId);
  if (exactExcel) {
    return {
      id: exactExcel.id,
      name: exactExcel.name,
      brand: exactExcel.brand,
      model: exactExcel.model,
      size: exactExcel.size,
      bodyType: exactExcel.bodyType,
      unitPrice: exactExcel.price,
      leadTime: "Dispatches in 24 Hrs"
    };
  }

  // 2. Match by brandId + model/modelId (e.g., from VehicleFinder)
  if (item?.brandId || item?.brand) {
    const bId = String(item.brandId || '').toLowerCase();
    const bName = String(item.brand || '').toLowerCase();
    const mName = String(item.model || '').toLowerCase();
    const mId = String(item.modelId || '').toLowerCase();

    const matched = EXCEL_CATALOG_PRODUCTS.find((p) => {
      const brandMatch = (bId && p.brandId === bId) || (bName && p.brand.toLowerCase() === bName);
      const modelMatch =
        (mId && p.id.endsWith(`-${mId}`)) ||
        (mName && p.model.toLowerCase() === mName);
      return brandMatch && modelMatch;
    });

    if (matched) {
      const coverGrade = BACKEND_COVER_CATALOG[rawId];
      return {
        id: matched.id,
        name: coverGrade ? `${coverGrade.name} (${matched.brand} ${matched.model})` : matched.name,
        brand: matched.brand,
        model: matched.model,
        size: matched.size,
        bodyType: matched.bodyType,
        unitPrice: matched.price,
        leadTime: "Dispatches in 24 Hrs"
      };
    }
  }

  // 3. Match by official size code if provided
  if (item?.size && SIZE_PRICE_BY_CODE.has(item.size)) {
    const coverGrade = BACKEND_COVER_CATALOG[rawId];
    return {
      id: rawId || `size-${item.size}`,
      name: coverGrade ? coverGrade.name : `Hi-Life Car Cover (Size ${item.size})`,
      brand: String(item.brand || 'Universal').slice(0, 60),
      model: String(item.model || 'Standard').slice(0, 80),
      size: item.size,
      bodyType: String(item.bodyType || 'Standard').slice(0, 40),
      unitPrice: SIZE_PRICE_BY_CODE.get(item.size),
      leadTime: "Dispatches in 24 Hrs"
    };
  }

  // 4. Fallback to generic cover grade
  const coverGrade = BACKEND_COVER_CATALOG[rawId];
  if (coverGrade) {
    return {
      id: coverGrade.id,
      name: coverGrade.name,
      brand: String(item?.brand || 'Universal').slice(0, 60),
      model: String(item?.model || 'Universal').slice(0, 80),
      size: String(item?.size || 'Standard').slice(0, 20),
      bodyType: String(item?.bodyType || 'Standard').slice(0, 40),
      unitPrice: coverGrade.basePrice,
      leadTime: coverGrade.leadTime
    };
  }

  return null;
}
