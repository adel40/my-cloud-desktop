import { z } from "zod";

export const TokenSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(32),
    symbol: z.string().min(2, "Symbol must be at least 2 characters").max(10),
    description: z.string().max(200).optional(),
    logoUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    totalSupply: z.coerce.number().positive("Supply must be positive"),
    decimals: z.coerce.number().min(0).max(9),
    initialLiquidity: z.coerce.number().nonnegative(),
    creatorAllocation: z.coerce.number().min(0).max(100),
    website: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    twitter: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    telegram: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});
