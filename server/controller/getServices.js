import { eq } from "drizzle-orm";
import { db } from "../src/db/index.js";
import { categories } from "../src/db/schema/category.js";
import { services } from "../src/db/schema/services.js";

export async function getServices(req, res) {
  try {
    const categorySlug = req.params.category;

    const category = await db.query.categories.findFirst({
      where: eq(categories.slug, categorySlug),
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const serviceList = await db
      .select()
      .from(services)
      .where(eq(services.categoryId, category.id));

    if (serviceList.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No services found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Services fetched successfully",
      data: serviceList,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}