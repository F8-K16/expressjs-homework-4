import { Router } from "express";

import { validate } from "../middlewares/validate.middleware";

import { productController } from "../controllers/product.controller";
import {
  createProductSchema,
  patchProductSchema,
  putProductSchema,
} from "../schemas/product.schema";

const router = Router();

router.get("/", productController.getProducts);
router.get("/:id", productController.getProduct);
router.post(
  "/",
  validate(createProductSchema),
  productController.createProduct,
);
router.put(
  "/:id",
  validate(putProductSchema),
  productController.updateProductFull,
);
router.patch(
  "/:id",
  validate(patchProductSchema),
  productController.updateProductPartial,
);
router.delete("/:id", productController.deleteProduct);

export default router;
