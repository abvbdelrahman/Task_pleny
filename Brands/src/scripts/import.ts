import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import Brand from "../models/Brand.ts";
import { connectDB } from "../config/db.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const importData = async () => {
  try {
    await connectDB();
    
    await Brand.deleteMany({});
    console.log("Cleared existing brands");

    const filePath = path.join(__dirname, "..", "data", "brands.json");
    
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(fileContent);
    

    const processedData = data.map((doc) => {
      const processed = { ...doc };
      if (doc._id && doc._id.$oid) {
        processed._id = new mongoose.Types.ObjectId(doc._id.$oid);
      }
      return processed;
    });

    const result = await Brand.collection.insertMany(processedData, { 
      ordered: false
    });
    
    const insertedCount = Object.keys(result.insertedIds).length;
    console.log(`Data Imported successfully. `);
    process.exit(0);
  } catch (error) {
    console.error("Error during import:", error);
    process.exit(1);
  }
};

importData();