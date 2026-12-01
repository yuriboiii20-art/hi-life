/**
 * Comprehensive automotive brands data sourced from Official Hi-Life Size & Price List
 */
import { EXCEL_BRANDS } from "./sizePriceList";

export const ALL_CAR_BRANDS = EXCEL_BRANDS;

/**
 * Returns brand by ID
 */
export function getCarBrandById(brandId) {
  if (!brandId) return null;
  const normalized = brandId.toLowerCase().trim();
  return ALL_CAR_BRANDS.find((b) => b.id === normalized || b.name.toLowerCase() === normalized) || null;
}

/**
 * Helper to generate a slug for a model cover
 */
export function getModelCoverSlug(brandId, modelId) {
  return `hilife-${brandId}-${modelId}-car-cover`;
}

/**
 * Look up product by slug across CATALOG_PRODUCTS and ALL_CAR_BRANDS
 */
export function findProductBySlugOrModel(slug, catalogProducts = []) {
  if (!slug) return catalogProducts[0] || null;

  const directMatch = catalogProducts.find((p) => p.slug === slug || p.id === slug);
  if (directMatch) return directMatch;

  for (const brand of ALL_CAR_BRANDS) {
    for (const model of brand.models) {
      const generatedSlug = getModelCoverSlug(brand.id, model.id);
      if (
        slug === generatedSlug ||
        slug === `${brand.id}-${model.id}` ||
        slug === model.id
      ) {
        return {
          id: generatedSlug,
          slug: generatedSlug,
          name: `Hi-Life Car Cover for ${brand.name} ${model.name}`,
          brand: brand.name,
          brandId: brand.id,
          model: model.name,
          size: model.size,
          bodyType: model.bodyType,
          series: "Hi-Life Camouflage",
          price: model.price,
          sale: false,
          rating: 4.9,
          reviewsCount: 120,
          image: model.image,
          gallery: [
            model.image,
            "/products/camo-car-full-sidefit.jpg",
            "/products/camo-car-daylight.jpg",
            "/products/camo-car-rain-monsoon.jpg",
            "/products/camo-packaging-bag.jpg",
            "/products/camo-packaging-full.jpg"
          ],
          features: [
            "130 GSM - 3 Layer Heavy-Duty Non-Woven Fabric",
            "Breathable Micro-Porous Heat & Vapor Dissipation",
            "Triple-Level Reinforced Heavy Duty Seam Stitching",
            "Tailored Mirror & Roof Antenna Contours",
            "High Water Resistance with Non-Abrasive Soft Cotton Fleece Lining",
            "Shields against Indian Monsoon, 45°C UV Sun, Bird Droppings & Scratches"
          ],
          specs: {
            fit: `Size ${model.size} custom pattern for ${brand.name} ${model.name}, featuring dedicated mirror pockets and underbody wind-buckle clip.`,
            weather: "Engineered specifically for Indian conditions: scorching summer UV, severe monsoons, and ambient dust.",
            water: "High water repellency rating tested under rigorous IS 390:1975 fabric standards.",
            air: "Breathable airflow porous membrane allows trapped dampness and heat to escape safely.",
            lining: "Non-scratch ultra-soft cotton interior protects factory clear coats from swirl marks.",
            handling: "Lightweight and easy for a single person to install or remove in under 60 seconds. Comes with dedicated carrying bag."
          }
        };
      }
    }
  }

  return catalogProducts[0] || null;
}
