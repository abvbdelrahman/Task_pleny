import { faker } from "@faker-js/faker";
import Brand from "../models/Brand.ts";
import { connectDB } from "../config/db.ts";

const seedCases = [
  {
    case: "Modern Tech Startup",
    description: "Recently founded tech company with multiple locations",
    brandName: "CloudSync Technologies",
    yearFounded: 2020,
    numberOfLocations: 15,
  },
  {
    case: "Established Financial Institution",
    description: "Long-standing financial services company with extensive network",
    brandName: "Heritage Banking Group",
    yearFounded: 1985,
    numberOfLocations: 250,
  },
  {
    case: "Retail Chain - Mid-sized",
    description: "Growing retail brand with moderate expansion",
    brandName: "Urban Fashion Collective",
    yearFounded: 2010,
    numberOfLocations: 45,
  },
  {
    case: "Historic Enterprise",
    description: "Century-old company with strong heritage",
    brandName: "Artisan Crafts Ltd",
    yearFounded: 1924,
    numberOfLocations: 8,
  },
  {
    case: "Global Food & Beverage",
    description: "International F&B chain with worldwide presence",
    brandName: "Taste Around The World",
    yearFounded: 2005,
    numberOfLocations: 1200,
  },
  {
    case: "Healthcare Provider - Single Location",
    description: "Specialized healthcare facility focused on quality",
    brandName: "Wellness Care Center",
    yearFounded: 2015,
    numberOfLocations: 1,
  },
  {
    case: "Pharmaceutical Company",
    description: "Leading pharmaceutical research and distribution",
    brandName: "MediCare Pharma Solutions",
    yearFounded: 1970,
    numberOfLocations: 35,
  },
  {
    case: "Digital Services - Minimal Physical Presence",
    description: "Tech-first company with minimal physical locations",
    brandName: "CloudCore Digital",
    yearFounded: 2022,
    numberOfLocations: 3,
  },
  {
    case: "Hospitality Chain",
    description: "Large hotel and resort chain",
    brandName: "Comfort Stays International",
    yearFounded: 1995,
    numberOfLocations: 450,
  },
  {
    case: "Logistics & Distribution",
    description: "Logistics company with distribution centers",
    brandName: "Swift Delivery Networks",
    yearFounded: 2008,
    numberOfLocations: 62,
  },
];

const seed = async () => {
  try {
    await connectDB();

    const seededBrands = seedCases.map((caseData) => ({
      brandName: caseData.brandName,
      yearFounded: caseData.yearFounded,
      numberOfLocations: caseData.numberOfLocations,
      headquarters: faker.location.city(),
    }));

    const result = await Brand.insertMany(seededBrands);

    console.log(`Seeding completed successfully! , Seeded ${result.length}`);

    process.exit(0);
  } catch (error) {
    console.error("Error during seeding:", error);
    process.exit(1);
  }
};

seed();

export { seedCases };