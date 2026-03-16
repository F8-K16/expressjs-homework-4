import express from "express";
import productRoute from "./product.route";
import attributeRoute from "./attribute.route";

const router = express.Router();
router.use("/products", productRoute);
router.use("/attributes", attributeRoute);

export default router;
