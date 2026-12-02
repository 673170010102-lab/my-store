import { Elysia } from "elysia";

import { auth } from "@/lib/auth";

export const meRoutes = new Elysia().get("/me", async ({ request, status }) => {
  // TODO 1: ถาม Better Auth ว่า request นี้เป็นของใคร
    const session = await auth.api.getSession({ headers: request.headers });

  // TODO 2: ถ้า session ไม่มี
    if(!session) return status(401, { error: "ยังไม่ได้เข้าสู่ระบบ" })

  // TODO 3: ดึง id, name, email ออกจาก session.user แล้ว return เฉพาะสามค่านี้
    const { id, name, email, image } = session.user;
    return { id, name, email, image };
});