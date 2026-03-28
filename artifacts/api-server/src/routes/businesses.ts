import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { businessesTable, categoriesTable, wilayasTable } from "@workspace/db/schema";
import { eq, and, ilike, sql, desc } from "drizzle-orm";

const router: IRouter = Router();

const businessSelect = {
  id: businessesTable.id,
  name: businessesTable.name,
  nameAr: businessesTable.nameAr,
  description: businessesTable.description,
  categoryId: businessesTable.categoryId,
  categoryName: categoriesTable.name,
  categoryIcon: categoriesTable.icon,
  wilayaId: businessesTable.wilayaId,
  wilayaName: wilayasTable.name,
  wilayaCode: wilayasTable.code,
  address: businessesTable.address,
  phone: businessesTable.phone,
  email: businessesTable.email,
  website: businessesTable.website,
  rating: businessesTable.rating,
  reviewCount: businessesTable.reviewCount,
  isFeatured: businessesTable.isFeatured,
  isVerified: businessesTable.isVerified,
  latitude: businessesTable.latitude,
  longitude: businessesTable.longitude,
  logoUrl: businessesTable.logoUrl,
  coverUrl: businessesTable.coverUrl,
  openingHours: businessesTable.openingHours,
  facebookUrl: businessesTable.facebookUrl,
  instagramUrl: businessesTable.instagramUrl,
  linkedinUrl: businessesTable.linkedinUrl,
  twitterUrl: businessesTable.twitterUrl,
};

function mapBusiness(b: any) {
  return {
    ...b,
    socialMedia: {
      facebook: b.facebookUrl,
      instagram: b.instagramUrl,
      linkedin: b.linkedinUrl,
      twitter: b.twitterUrl,
    },
  };
}

router.get("/featured", async (req, res) => {
  try {
    const businesses = await db
      .select(businessSelect)
      .from(businessesTable)
      .leftJoin(categoriesTable, eq(categoriesTable.id, businessesTable.categoryId))
      .leftJoin(wilayasTable, eq(wilayasTable.id, businessesTable.wilayaId))
      .where(eq(businessesTable.isFeatured, true))
      .orderBy(desc(businessesTable.rating))
      .limit(10);

    res.json(businesses.map(mapBusiness));
  } catch (err) {
    req.log.error({ err }, "Failed to get featured businesses");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch featured businesses" });
  }
});

router.get("/", async (req, res) => {
  try {
    const wilayaId = req.query.wilayaId ? parseInt(req.query.wilayaId as string) : undefined;
    const categoryId = req.query.categoryId ? parseInt(req.query.categoryId as string) : undefined;
    const search = req.query.search as string | undefined;
    const featured = req.query.featured === "true" ? true : req.query.featured === "false" ? false : undefined;
    const page = Math.max(1, parseInt(req.query.page as string) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit as string) || 20));
    const offset = (page - 1) * limit;

    const conditions = [];
    if (wilayaId && !isNaN(wilayaId)) conditions.push(eq(businessesTable.wilayaId, wilayaId));
    if (categoryId && !isNaN(categoryId)) conditions.push(eq(businessesTable.categoryId, categoryId));
    if (search) conditions.push(ilike(businessesTable.name, `%${search}%`));
    if (featured !== undefined) conditions.push(eq(businessesTable.isFeatured, featured));

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [businesses, totalResult] = await Promise.all([
      db
        .select(businessSelect)
        .from(businessesTable)
        .leftJoin(categoriesTable, eq(categoriesTable.id, businessesTable.categoryId))
        .leftJoin(wilayasTable, eq(wilayasTable.id, businessesTable.wilayaId))
        .where(whereClause)
        .orderBy(desc(businessesTable.isFeatured), desc(businessesTable.rating))
        .limit(limit)
        .offset(offset),
      db
        .select({ count: sql<number>`CAST(count(*) AS INTEGER)` })
        .from(businessesTable)
        .where(whereClause),
    ]);

    const total = totalResult[0]?.count ?? 0;
    const totalPages = Math.ceil(total / limit);

    res.json({
      businesses: businesses.map(mapBusiness),
      total,
      page,
      limit,
      totalPages,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to list businesses");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch businesses" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const businessId = parseInt(req.params.id);
    if (isNaN(businessId)) {
      res.status(400).json({ error: "invalid_id", message: "Invalid business ID" });
      return;
    }

    const [business] = await db
      .select(businessSelect)
      .from(businessesTable)
      .leftJoin(categoriesTable, eq(categoriesTable.id, businessesTable.categoryId))
      .leftJoin(wilayasTable, eq(wilayasTable.id, businessesTable.wilayaId))
      .where(eq(businessesTable.id, businessId))
      .limit(1);

    if (!business) {
      res.status(404).json({ error: "not_found", message: "Business not found" });
      return;
    }

    const related = await db
      .select(businessSelect)
      .from(businessesTable)
      .leftJoin(categoriesTable, eq(categoriesTable.id, businessesTable.categoryId))
      .leftJoin(wilayasTable, eq(wilayasTable.id, businessesTable.wilayaId))
      .where(and(
        eq(businessesTable.categoryId, business.categoryId),
        sql`${businessesTable.id} != ${businessId}`
      ))
      .orderBy(desc(businessesTable.rating))
      .limit(4);

    res.json({
      ...mapBusiness(business),
      relatedBusinesses: related.map(mapBusiness),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get business");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch business" });
  }
});

export default router;
