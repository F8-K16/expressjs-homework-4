import { Request, Response } from "express";
import { attributeService } from "../services/attribute.service";

export const attributeController = {
  async getAttributes(req: Request, res: Response) {
    const attributes = await attributeService.getAllAttributes();
    res.json(attributes);
  },

  async getAttribute(req: Request, res: Response) {
    const id = Number(req.params.id);

    const attribute = await attributeService.getAttributeById(id);

    if (!attribute) {
      return res.status(404).json({
        message: "Attribute not found",
      });
    }

    res.json(attribute);
  },

  async createAttribute(req: Request, res: Response) {
    const attribute = await attributeService.createAttribute(req.body);

    res.status(201).json(attribute);
  },

  async updateAttribute(req: Request, res: Response) {
    const id = Number(req.params.id);

    const attribute = await attributeService.updateAttribute(id, req.body);

    res.json(attribute);
  },

  async deleteAttribute(req: Request, res: Response) {
    const id = Number(req.params.id);

    await attributeService.deleteAttribute(id);

    res.json({
      message: "Attribute deleted",
    });
  },

  async createAttributeValue(req: Request, res: Response) {
    const attributeId = Number(req.params.id);

    const value = await attributeService.createAttributeValue(
      attributeId,
      req.body,
    );

    res.status(201).json(value);
  },

  async deleteAttributeValue(req: Request, res: Response) {
    const valueId = Number(req.params.valueId);

    await attributeService.deleteAttributeValue(valueId);

    res.json({
      message: "Attribute value deleted",
    });
  },
};
