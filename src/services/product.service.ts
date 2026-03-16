import {
  CreateProductInput,
  PatchProductInput,
  PutProductInput,
} from "../schemas/product.schema";
import { prisma } from "../utils/prisma";

export const productService = {
  async getAllProducts() {
    return prisma.product.findMany();
  },

  async getProductById(id: number) {
    return prisma.product.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        stock: true,
        productAttributeValues: {
          select: {
            attributeValue: {
              select: {
                value: true,
                attribute: {
                  select: {
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  },

  async createProduct(data: CreateProductInput) {
    return prisma.product.create({
      data: {
        name: data.name,
        price: data.price,
        description: data.description ?? null,
        stock: data.stock ?? 0,
      },
    });
  },

  async updateProductFull(id: number, data: PutProductInput) {
    return prisma.product.update({
      where: { id },
      data: {
        name: data.name,
        price: data.price,
        description: data.description ?? null,
        stock: data.stock ?? 0,
      },
    });
  },

  async updateProductPartial(id: number, data: PatchProductInput) {
    return prisma.product.update({
      where: { id },
      data: {
        ...(data.name !== undefined && { name: data.name }),
        ...(data.price !== undefined && { price: data.price }),
        ...(data.description !== undefined && {
          description: data.description ?? null,
        }),
        ...(data.stock !== undefined && { stock: data.stock }),
      },
    });
  },

  async deleteProduct(id: number) {
    await prisma.productAttributeValue.deleteMany({
      where: {
        productId: id,
      },
    });
    return prisma.product.delete({
      where: { id },
    });
  },
};
