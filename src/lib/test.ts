import * as z from "zod"

export const personalSchema = z.object({
    firstName: z.string().trim().min(2, "Enter at leas 2 characters"),
    lastName: z.string().trim().min(2, "Enter at leas 2 characters")
   
});
