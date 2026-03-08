import { eq } from "drizzle-orm";
import { db } from "../src/db/index.js";
import { categories } from "../src/db/schema/category.js";

export async function getCategories(req, res) {
  try {
    const data = await db.select().from(categories);

    if (!data || data.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No categories found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Categories fetched successfully",
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function getCategory(req, res) {
  try {
    const categorySlug = req.params.category;

    const data = await db
      .select()
      .from(categories)
      .where(eq(categories.slug, categorySlug));

    if (!data || data.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No categories found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Category fetched successfully",
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

