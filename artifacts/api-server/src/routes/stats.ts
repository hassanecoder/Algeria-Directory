import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { businessesTable, categoriesTable, wilayasTable } from "@workspace/db/schema";
import { eq, sql, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  try {
    const [
      totals,
      topWilayas,
      topCategories,
    ] = await Promise.all([
      db
        .select({
          totalBusinesses: sql<number>`CAST(count(*) AS INTEGER)`,
          featuredBusinesses: sql<number>`CAST(sum(CASE WHEN ${businessesTable.isFeatured} THEN 1 ELSE 0 END) AS INTEGER)`,
          verifiedBusinesses: sql<number>`CAST(sum(CASE WHEN ${businessesTable.isVerified} THEN 1 ELSE 0 END) AS INTEGER)`,
        })
        .from(businessesTable),

      db
        .select({
          wilayaId: wilayasTable.id,
          wilayaName: wilayasTable.name,
          businessCount: sql<number>`CAST(count(${businessesTable.id}) AS INTEGER)`,
        })
        .from(wilayasTable)
        .leftJoin(businessesTable, eq(businessesTable.wilayaId, wilayasTable.id))
        .groupBy(wilayasTable.id)
        .orderBy(desc(sql`count(${businessesTable.id})`))
        .limit(5),

      db
        .select({
          categoryId: categoriesTable.id,
          categoryName: categoriesTable.name,
          businessCount: sql<number>`CAST(count(${businessesTable.id}) AS INTEGER)`,
        })
        .from(categoriesTable)
        .leftJoin(businessesTable, eq(businessesTable.categoryId, categoriesTable.id))
        .groupBy(categoriesTable.id)
        .orderBy(desc(sql`count(${businessesTable.id})`))
        .limit(5),
    ]);

    const [wilayaCount] = await db.select({ count: sql<number>`CAST(count(*) AS INTEGER)` }).from(wilayasTable);
    const [categoryCount] = await db.select({ count: sql<number>`CAST(count(*) AS INTEGER)` }).from(categoriesTable);

    res.json({
      totalBusinesses: totals[0]?.totalBusinesses ?? 0,
      totalWilayas: wilayaCount?.count ?? 0,
      totalCategories: categoryCount?.count ?? 0,
      featuredBusinesses: totals[0]?.featuredBusinesses ?? 0,
      verifiedBusinesses: totals[0]?.verifiedBusinesses ?? 0,
      topWilayas,
      topCategories,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get stats");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch stats" });
  }
});

export default router;
