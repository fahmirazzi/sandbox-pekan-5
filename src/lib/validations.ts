
import { z } from "zod";

export const waitlistSchema = z.object({
  nama: z.string().min(5, {message: "⚠️ Minimal 5 characters"}),
  email: z
    .string() 
    .min(8, { message: "⚠️ Email tidak boleh kosong." }) 
    .email({ message: "⚠️ Format email tidak valid." }), 
  terms: z.boolean().refine((val) => val === true, {
    message: "⚠️ Anda harus Menyetujui Term and Services",
  }),
});

// Ini akan menghasilkan tipe TypeScript secara otomatis dari skema kita.
// Sangat berguna untuk type-safety!
export type WaitlistFormValues = z.infer<typeof waitlistSchema>;