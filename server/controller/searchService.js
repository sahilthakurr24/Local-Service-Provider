import { db } from "../src/db/index.js";
import { categories } from "../src/db/schema/category.js";
import { services } from "../src/db/schema/services.js";
import { eq, ilike } from "drizzle-orm";

export async function searchServices(req, res) {
  try {
    const query = req.query.service?.trim();

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Search query required",
      });
    }

    const validQuery = query.replace(/\s+/g, "_");

    const category = await db
      .select()
      .from(categories)
      .where(ilike(categories.slug, `%${validQuery}%`))
      .limit(1);

    if (!category.length) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const result = await db
      .select()
      .from(services)
      .where(eq(services.categoryId, category[0].id));

    return res.status(200).json({
      success: true,
      message: "Services fetched successfully",
      data: result,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}