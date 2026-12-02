import {z} from "zod"


export const draftSchema = z.object({
    step: z.literal([0,1,2]),
    values : z.object({
        firstName: z.string(),
          lastName: z.string(),
          email: z.string()
        
    })
    
})