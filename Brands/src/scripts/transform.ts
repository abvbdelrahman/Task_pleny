import Brand from "../models/Brand.ts";
import { connectDB } from "../config/db.ts";

const MIN_YEAR = 1600;

const transform = async () => {
  try {
    await connectDB();

    const brands = await Brand.find();

    for (const doc of brands) {
      const raw: any = doc;

      const updated: any = {
        brandName: String(
          raw.brandName ||
          raw.brand?.name ||
          raw.name ||
          "Unknown Brand"
        ).trim(),

        headquarters: String(
          raw.headquarters ||
          raw.hqAddress ||
          raw.location ||
          "Unknown"
        ).trim(),

        yearFounded: Number(
          raw.yearFounded ||
          raw.yearCreated ||
          raw.foundedYear ||
          MIN_YEAR
        ),

        numberOfLocations: Number(
          raw.numberOfLocations ||
          raw.locations ||
          raw.branches ||
          1
        ),
      };

      // simple validation (not over-engineered)
      if (updated.yearFounded < MIN_YEAR) {
        updated.yearFounded = MIN_YEAR;
      }

      if (!updated.numberOfLocations || updated.numberOfLocations < 1) {
        updated.numberOfLocations = 1;
      }

      await Brand.updateOne(
        { _id: raw._id },
        { $set: updated },
        { runValidators: true }
      );
    }

    console.log(`Done: ${brands.length} documents transformed`);
    process.exit(0);

  } catch (err) {
    console.error("Transformation failed");
    process.exit(1);
  }
};

transform();