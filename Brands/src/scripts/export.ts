import fs from "fs";
import path from "path";
import Brand from "../models/Brand.ts";
import { connectDB } from "../config/db.ts";

const exportData = async () => {
  try {
    await connectDB();

    const data = await Brand.find();
    
    const exportPath = path.join(process.cwd(), "src", "data", "brands-export.json");
    
    fs.writeFileSync(
      exportPath,
      JSON.stringify(data, null, 2)
    );

    console.log(`Export completed successfully! , Total brands exported: ${data.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error("Error during export:", error);
    process.exit(1);
  }
};

exportData();