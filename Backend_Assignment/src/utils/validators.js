import { z } from "zod";

export const registerSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2),
    email: z.string().trim().email(),
    password: z.string().min(6)
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().trim().email(),
    password: z.string().min(6)
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

export const createRecordSchema = z.object({
  body: z.object({
    amount: z.number().positive(),
    type: z.enum(["income", "expense"]),
    category: z.string().trim().min(2),
    date: z.coerce.date(),
    note: z.string().trim().max(300).optional().default("")
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

export const updateRecordSchema = z.object({
  body: z
    .object({
      amount: z.number().positive().optional(),
      type: z.enum(["income", "expense"]).optional(),
      category: z.string().trim().min(2).optional(),
      date: z.coerce.date().optional(),
      note: z.string().trim().max(300).optional()
    })
    .refine((value) => Object.keys(value).length > 0, {
      message: "At least one field is required"
    }),
  query: z.object({}).optional(),
  params: z.object({
    id: z.string().trim().min(1)
  })
});

export const recordFilterSchema = z.object({
  body: z.object({}).optional(),
  query: z.object({
    type: z.enum(["income", "expense"]).optional(),
    category: z.string().trim().optional(),
    fromDate: z.coerce.date().optional(),
    toDate: z.coerce.date().optional(),
    page: z.coerce.number().int().min(1).optional().default(1),
    limit: z.coerce.number().int().min(1).max(100).optional().default(10)
  }),
  params: z.object({}).optional()
});

export const summaryFilterSchema = z.object({
  body: z.object({}).optional(),
  query: z.object({
    fromDate: z.coerce.date().optional(),
    toDate: z.coerce.date().optional()
  }),
  params: z.object({}).optional()
});

export const updateUserSchema = z.object({
  body: z
    .object({
      name: z.string().trim().min(2).optional(),
      role: z.enum(["viewer", "analyst", "admin"]).optional(),
      status: z.enum(["active", "inactive"]).optional()
    })
    .refine((value) => Object.keys(value).length > 0, {
      message: "At least one field is required"
    }),
  query: z.object({}).optional(),
  params: z.object({
    id: z.string().trim().min(1)
  })
});

export const createUserByAdminSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2),
    email: z.string().trim().email(),
    password: z.string().min(6),
    role: z.enum(["viewer", "analyst", "admin"]).optional(),
    status: z.enum(["active", "inactive"]).optional()
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});
