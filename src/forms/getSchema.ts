import { BusinessCategory } from "../types/business";
import {clinicSchema} from "./clinicSchema"
import {serviceSchema} from "./serviceSchema"
import {restaurantSchema} from "./restaurantSchema"

import {supermarketSchema} from "./store/supermarketSchema"
import {pharmacySchema} from "./store/pharmacySchema"
import {clothingSchema} from "./store/clothingSchema"
import {electronicsSchema} from "./store/electronicsSchema"
import { gymClassSchema } from "./gym/gymClassSchema";
import { gymMembershipSchema } from "./gym/gymMembershipSchema";





export function getFormSchema(
  category: BusinessCategory | null,
  type?: string
) {
  if (!category) return null;

  switch (category) {
    case "store":
      switch (type) {
        case "electronics":
          return electronicsSchema;
        case "clothing":
          return clothingSchema;
        case "supermarket":
          return supermarketSchema;
        case "pharmacy":
          return pharmacySchema;
        default:
          return null;
      }

    case "restaurant":
      return restaurantSchema;

    case "clinic":
      return clinicSchema;

   case "gym":
  return type === "membership_plan"
    ? gymMembershipSchema
    : gymClassSchema;


    case "service":
      return serviceSchema;

    default:
      return null;
  }
}
