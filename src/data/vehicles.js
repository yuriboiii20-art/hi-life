import { EXCEL_BRANDS } from "./sizePriceList";

/**
 * Indian Car Brands, Models, Sizes, and Prices from Official Hi-Life Price List
 */
export const MANUFACTURING_YEARS = Array.from(
  { length: 2026 - 2005 + 1 },
  (_, i) => (2026 - i).toString()
);

export const CAR_BRANDS = EXCEL_BRANDS;

/**
 * Returns specific model image with intelligent fallback based on bodyType
 */
export function getVehicleModelImage(brandId, modelId, bodyType = "") {
  const brand = CAR_BRANDS.find((b) => b.id === brandId);
  if (brand) {
    const model = brand.models.find((m) => m.id === modelId);
    if (model && model.image) {
      return model.image;
    }
  }

  const type = (bodyType || "").toLowerCase();
  if (type.includes("suv") || type.includes("4x4") || type.includes("off-road")) {
    return "/products/camo-car-rain-monsoon.jpg";
  }
  if (type.includes("sedan") || type.includes("mpv") || type.includes("muv")) {
    return "/products/camo-car-night-view.jpg";
  }

  return "/products/camo-car-daylight.jpg";
}
