import { z } from "zod";

export const geocodingResultSchema = z.object({
    id: z.number().int(),
    name: z.string(),
    latitude: z.number(),
    longitude: z.number(),
    country: z.string(),
    country_code: z.string(),
    timezone: z.string(),
    elevation: z.number().optional(),
    feature_code: z.string().optional(),
    country_id: z.number().int().optional(),
    population: z.number().int().optional(),
    postcodes: z.array(z.string()).optional(),
    admin1: z.string().optional(),
    admin1_id: z.number().int().optional(),
    admin2: z.string().optional(),
    admin2_id: z.number().int().optional(),
    admin3: z.string().optional(),
    admin3_id: z.number().int().optional(),
    admin4: z.string().optional(),
    admin4_id: z.number().int().optional(),
});

export const geocodingSchema = z.object({
    results: z.array(geocodingResultSchema).optional(),
    generationtime_ms: z.number(),
});