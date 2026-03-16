import { Request, Response } from "express";
import { productService } from "../services/product.service";

export const productController = {
  async getProducts(req: Request, res: Response) {
    const products = await productService.getAllProducts();
    res.json(products);
  },

  async getProduct(req: Request, res: Response) {
    const id = Number(req.params.id);
    const product = await productService.getProductById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(product);
  },

  async createProduct(req: Request, res: Response) {
    const product = await productService.createProduct(req.body);
    res.status(201).json(product);
  },

  async updateProductFull(req: Request, res: Response) {
    const id = Number(req.params.id);
    const product = await productService.updateProductFull(id, req.body);

    res.json(product);
  },

  async updateProductPartial(req: Request, res: Response) {
    const id = Number(req.params.id);
    const product = await productService.updateProductPartial(id, req.body);

    res.json(product);
  },

  async deleteProduct(req: Request, res: Response) {
    const id = Number(req.params.id);
    await productService.deleteProduct(id);

    res.json({
      message: "Product deleted",
    });
  },
};
