import z from "zod";

export const ZDomain = z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    company_id: z.string().min(1),
    createdBy: z.string().min(1)
});

export const ZDomainCreate = z.object({
    name: z.string().min(1)
})

export type domain = z.infer<typeof ZDomain>;
