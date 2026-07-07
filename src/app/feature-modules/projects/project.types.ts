import z from "zod";

export const ZProject = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  description: z.string().min(1),
  company_id: z.string().min(1),
  createdBy: z.string()
});

export const ZProjectCreate = z.object({
    name: z.string("company_name must be string").min(1),
    description: z.string("description must me string").min(1)
})

export type Project = z.infer<typeof ZProject>;