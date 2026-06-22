import { BusinessCategory } from "../types/business";
import { ItemType } from "../types/itemType";

export function getItemTypeByBusiness(
  category: BusinessCategory,
  businessType?: string,
  gymOfferingType?: "gym_class" | "membership_plan"
): ItemType {
  switch (category) {
    case "store":
      switch (businessType) {
        case "clothing":
          return ItemType.CLOTHING_PRODUCT;
        case "supermarket":
          return ItemType.SUPER_MARKET_PRODUCT;
        case "pharmacy":
          return ItemType.PHARMACY_PRODUCT;
        case "electronics":
          return ItemType.SUPER_MARKET_PRODUCT; // لو مفيش enum خاص
        default:
          throw new Error("Unknown store type");
      }

    case "restaurant":
      return ItemType.RESTAURANT;

    case "clinic":
      return ItemType.CLINIC;

    case "gym":
      return gymOfferingType === "membership_plan"
        ? ItemType.MEMBERSHIP
        : ItemType.CLASS_SESSION;

    case "service":
      return ItemType.SERVICE;

    default:
      throw new Error("Unknown business category");
  }
}
