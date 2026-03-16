import { prisma } from "../utils/prisma";
import {
  CreateAttributeInput,
  UpdateAttributeInput,
  CreateAttributeValueInput,
} from "../schemas/attribute.schema";

export const attributeService = {
  async getAllAttributes() {
    return prisma.attribute.findMany({
      include: {
        attributeValues: {
          select: {
            id: true,
            value: true,
          },
        },
      },
    });
  },

  async getAttributeById(id: number) {
    return prisma.attribute.findUnique({
      where: { id },
      include: {
        attributeValues: {
          select: {
            id: true,
            value: true,
          },
        },
      },
    });
  },

  async createAttribute(data: CreateAttributeInput) {
    return prisma.attribute.create({
      data: {
        name: data.name,
      },
    });
  },

  async updateAttribute(id: number, data: UpdateAttributeInput) {
    return prisma.attribute.update({
      where: { id },
      data: {
        name: data.name,
      },
    });
  },

  async deleteAttribute(id: number) {
    return prisma.attribute.delete({
      where: { id },
    });
  },

  async createAttributeValue(
    attributeId: number,
    data: CreateAttributeValueInput,
  ) {
    return prisma.attributeValue.create({
      data: {
        value: data.value,
        attributeId,
      },
    });
  },

  async deleteAttributeValue(valueId: number) {
    return prisma.attributeValue.delete({
      where: { id: valueId },
    });
  },
};
