import { z } from "zod";

export const createAttributeSchema = z.object({
  name: z
    .string({ error: "Name must be a string" })
    .trim()
    .min(1, { message: "Attribute name is required" }),
});

export const updateAttributeSchema = z.object({
  name: z
    .string({ error: "Name must be a string" })
    .trim()
    .min(1, { message: "Attribute name cannot be empty" }),
});

export const createAttributeValueSchema = z.object({
  value: z
    .string({ error: "Value must be a string" })
    .trim()
    .min(1, { message: "Attribute value is required" }),
});

export type CreateAttributeInput = z.infer<typeof createAttributeSchema>;
export type UpdateAttributeInput = z.infer<typeof updateAttributeSchema>;
export type CreateAttributeValueInput = z.infer<
  typeof createAttributeValueSchema
>;
