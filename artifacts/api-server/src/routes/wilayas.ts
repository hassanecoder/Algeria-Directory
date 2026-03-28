import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { wilayasTable, businessesTable } from "@workspace/db/schema";
import { eq, sql, count } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  try {
    const wilayas = await db
      .select({
        id: wilayasTable.id,
        code: wilayasTable.code,
        name: wilayasTable.name,
        nameAr: wilayasTable.nameAr,
        nameFr: wilayasTable.nameFr,
        region: wilayasTable.region,
        capital: wilayasTable.capital,
        population: wilayasTable.population,
        area: wilayasTable.area,
        businessCount: sql<number>`CAST(count(${businessesTable.id}) AS INTEGER)`,
      })
      .from(wilayasTable)
      .leftJoin(businessesTable, eq(businessesTable.wilayaId, wilayasTable.id))
      .groupBy(wilayasTable.id)
      .orderBy(wilayasTable.code);

    res.json(wilayas);
  } catch (err) {
    req.log.error({ err }, "Failed to list wilayas");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch wilayas" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const wilayaId = parseInt(req.params.id);
    if (isNaN(wilayaId)) {
      res.status(400).json({ error: "invalid_id", message: "Invalid wilaya ID" });
      return;
    }

    const [wilaya] = await db
      .select({
        id: wilayasTable.id,
        code: wilayasTable.code,
        name: wilayasTable.name,
        nameAr: wilayasTable.nameAr,
        nameFr: wilayasTable.nameFr,
        region: wilayasTable.region,
        capital: wilayasTable.capital,
        population: wilayasTable.population,
        area: wilayasTable.area,
        businessCount: sql<number>`CAST(count(${businessesTable.id}) AS INTEGER)`,
      })
      .from(wilayasTable)
      .leftJoin(businessesTable, eq(businessesTable.wilayaId, wilayasTable.id))
      .where(eq(wilayasTable.id, wilayaId))
      .groupBy(wilayasTable.id)
      .limit(1);

    if (!wilaya) {
      res.status(404).json({ error: "not_found", message: "Wilaya not found" });
      return;
    }

    res.json({ ...wilaya, businesses: [] });
  } catch (err) {
    req.log.error({ err }, "Failed to get wilaya");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch wilaya" });
  }
});

export default router;
