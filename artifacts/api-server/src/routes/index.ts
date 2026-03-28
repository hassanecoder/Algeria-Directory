import { Router, type IRouter } from "express";
import healthRouter from "./health";
import wilayasRouter from "./wilayas";
import categoriesRouter from "./categories";
import businessesRouter from "./businesses";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/wilayas", wilayasRouter);
router.use("/categories", categoriesRouter);
router.use("/businesses", businessesRouter);
router.use("/stats", statsRouter);

export default router;
