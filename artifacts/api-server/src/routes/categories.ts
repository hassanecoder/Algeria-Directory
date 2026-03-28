import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { categoriesTable, businessesTable } from "@workspace/db/schema";
import { eq, sql } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  try {
    const categories = await db
      .select({
        id: categoriesTable.id,
        name: categoriesTable.name,
        nameAr: categoriesTable.nameAr,
        nameFr: categoriesTable.nameFr,
        icon: categoriesTable.icon,
        businessCount: sql<number>`CAST(count(${businessesTable.id}) AS INTEGER)`,
      })
      .from(categoriesTable)
      .leftJoin(businessesTable, eq(businessesTable.categoryId, categoriesTable.id))
      .groupBy(categoriesTable.id)
      .orderBy(categoriesTable.name);

    res.json(categories);
  } catch (err) {
    req.log.error({ err }, "Failed to list categories");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch categories" });
  }
});

export default router;
