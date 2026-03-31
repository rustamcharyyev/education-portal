import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Ady azyndan 2 harp bolmaly."),
  email: z.email("Dogry email giriziň.").trim().toLowerCase(),
  password: z
    .string()
    .min(8, "Parol azyndan 8 simwol bolmaly.")
    .regex(/[a-zA-Z]/, "Parolda harp bolmaly.")
    .regex(/[0-9]/, "Parolda san bolmaly."),
});

export const loginSchema = z.object({
  email: z.email("Dogry email giriziň.").trim().toLowerCase(),
  password: z.string().min(1, "Paroly giriziň."),
});

export const courseSchema = z.object({
  title: z.string().trim().min(3, "Kurs ady gysga."),
  slug: z
    .string()
    .trim()
    .min(3, "Slug gysga.")
    .regex(/^[a-z0-9-]+$/, "Slug diňe kiçi harp, san we defis bolup biler."),
  description: z.string().trim().min(10, "Düşündiriş doly däl."),
  category: z.string().trim().min(2, "Kategoriýa giriziň."),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  thumbnailUrl: z.url("Dogry URL giriziň.").trim().optional().or(z.literal("")),
});

export const lessonSchema = z.object({
  courseId: z.coerce.number().int().positive(),
  title: z.string().trim().min(3, "Sapak ady gysga."),
  description: z.string().trim().min(5, "Sapak düşündirişi gysga."),
  contentType: z.enum(["text", "video", "file"]),
  contentBody: z.string().trim().min(3, "Material boş bolup bilmez."),
  sortOrder: z.coerce.number().int().min(1),
});
