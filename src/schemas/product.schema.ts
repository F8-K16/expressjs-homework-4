import { z } from "zod";

const productBaseSchema = z.object({
  name: z
    .string({ error: "Name must be a string" })
    .trim()
    .min(1, { message: "Name is required" }),

  description: z.string({ error: "Description must be a string" }).optional(),

  price: z
    .number({ error: "Price must be a number" })
    .positive({ message: "Price must be greater than 0" }),

  stock: z
    .number({ error: "Stock must be a number" })
    .int({ message: "Stock must be an integer" })
    .min(0, { message: "Stock cannot be negative" }),
});

export const createProductSchema = productBaseSchema;
export const putProductSchema = productBaseSchema;
export const patchProductSchema = productBaseSchema.partial();

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type PutProductInput = z.infer<typeof putProductSchema>;
export type PatchProductInput = z.infer<typeof patchProductSchema>;
