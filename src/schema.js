import { z } from "zod";

//this is the validation part in the app
export const PersonSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Must be a valid email"),
    city: z.string().min(1, "city is required"),
    phone: z.string()
        .regex(/^\d{10}$/, "Phone must be exactly 10 digits")
        .optional(),
    age: z.number()
        .int()
        .min(0, "Age must be a positive number")
        .max(120, "Age must be less than 120")
        .optional(),

    gender: z.enum(["male", "female", "Male", "Female", "other"])
        .optional()

})
