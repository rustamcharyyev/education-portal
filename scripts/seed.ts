import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import mysql from "mysql2/promise";

dotenv.config({ path: ".env.local" });

function requireEnv(name: string) {
  const value = process.env[name];

  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

async function main() {
  const connection = await mysql.createConnection({
    host: requireEnv("DB_HOST"),
    port: Number(process.env.DB_PORT ?? 3306),
    user: requireEnv("DB_USER"),
    password: requireEnv("DB_PASSWORD"),
    database: requireEnv("DB_NAME"),
    multipleStatements: true,
  });

  const adminPasswordHash = await bcrypt.hash("Admin1234", 10);

  await connection.execute(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES (?, ?, ?, 'admin')
     ON DUPLICATE KEY UPDATE name = VALUES(name), role = VALUES(role)`,
    ["Portal Admin", "admin@portal.local", adminPasswordHash]
  );

  await connection.execute(
    `INSERT INTO courses
      (title, slug, description, category, level, thumbnail_url, created_by)
     VALUES
      (?, ?, ?, ?, ?, ?, (SELECT id FROM users WHERE email = 'admin@portal.local' LIMIT 1)),
      (?, ?, ?, ?, ?, ?, (SELECT id FROM users WHERE email = 'admin@portal.local' LIMIT 1))
     ON DUPLICATE KEY UPDATE
      description = VALUES(description),
      category = VALUES(category),
      level = VALUES(level),
      thumbnail_url = VALUES(thumbnail_url)`,
    [
      "Next.js Fundamentals",
      "nextjs-fundamentals",
      "Next.js App Router, route handler we server component esaslaryny öwredýän giriş kursy.",
      "Web Development",
      "beginner",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      "MySQL for Education Apps",
      "mysql-for-education-apps",
      "Talyp maglumatlary, kurslar we enrollments üçin MySQL bilen maglumat modellemesini öwredýän kurs.",
      "Database",
      "intermediate",
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1200&q=80",
    ]
  );

  await connection.execute(
    `INSERT INTO lessons
      (course_id, title, description, content_type, content_body, sort_order)
     VALUES
      ((SELECT id FROM courses WHERE slug = 'nextjs-fundamentals' LIMIT 1), ?, ?, 'text', ?, 1),
      ((SELECT id FROM courses WHERE slug = 'nextjs-fundamentals' LIMIT 1), ?, ?, 'video', ?, 2),
      ((SELECT id FROM courses WHERE slug = 'mysql-for-education-apps' LIMIT 1), ?, ?, 'file', ?, 1)`,
    [
      "App Router bilen başlangyç",
      "Next.js 16-da sahypa, layout we route handler gurluşy.",
      "Bu bölümde App Router gurluşy, page.tsx, layout.tsx we api route-laryň nähili işleýändigi düşündirilýär.",
      "REST API we Route Handlers",
      "Frontend bilen backend-i bir repo içinde nädip gurmaly.",
      "https://www.youtube.com/embed/1WmNXEVia8I",
      "Schema we ERD",
      "Bilim portaly üçin users, courses, lessons, enrollments gurluşy.",
      "https://dev.mysql.com/doc/",
    ]
  );

  await connection.end();

  console.log("Seed tamamlandy.");
  console.log("Admin login: admin@portal.local / Admin1234");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
