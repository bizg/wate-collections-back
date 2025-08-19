import { z } from 'zod'; 

export const wasteRequestCreateSchema = z.object(
    {
        wasteType: z.enum(['plastic', 'paper', 'glass', 'organic', 'e-waste', 'other']),
        estimatedWeight: z.coerce.number().positive().max(100000),
        frequency: z.enum(['unique', 'daily', 'weekly', 'biweekly', 'monthly']),
        preferredPickupDate: z.coerce.date(),
        nextPickupDate: z.coerce.date().optional(),
        pickupAddress: z.string().min(5).max(255),
        additionalNotes: z.string().max(5000).optional() 
    }
);

export const wasteRequestUpdateSchema = wasteRequestCreateSchema.partial();

export type WasteRequestCreateDTO = z.infer<typeof wasteRequestCreateSchema>;

export type WasteRequestUpdateDTO = z.infer<typeof wasteRequestUpdateSchema>;