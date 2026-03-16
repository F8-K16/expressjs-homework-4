import { Router } from "express";
import { attributeController } from "../controllers/attribute.controller";
import { validate } from "../middlewares/validate.middleware";

import {
  createAttributeSchema,
  updateAttributeSchema,
  createAttributeValueSchema,
} from "../schemas/attribute.schema";

const router = Router();

router.get("/", attributeController.getAttributes);
router.get("/:id", attributeController.getAttribute);
router.post(
  "/",
  validate(createAttributeSchema),
  attributeController.createAttribute,
);
router.put(
  "/:id",
  validate(updateAttributeSchema),
  attributeController.updateAttribute,
);
router.delete("/:id", attributeController.deleteAttribute);
router.post(
  "/:id/values",
  validate(createAttributeValueSchema),
  attributeController.createAttributeValue,
);
router.delete("/:id/values/:valueId", attributeController.deleteAttributeValue);

export default router;
