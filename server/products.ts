import { eq } from "drizzle-orm"
import { Elysia, t } from "elysia";

import { db } from "@/db";
import { products } from "@/db/schema";

// เลือกเฉพาะคอลัมน์ที่หน้าร้านใช้ ให้ JSON หน้าตาตรงกับ type Product ใน lib/types.ts
const productColumns = {
    id: products.id,
    name: products.name,
    description: products.description,
    price: products.price,
    salePrice: products.salePrice,
    imageUrl: products.imageUrl,
    stock: products.stock,
};

export const productRoutes = new Elysia({ prefix: "/products" })
.get("/", () =>
    db.select(productColumns).from(products).orderBy(products.id),
)
.get(
    "/:id",
    async ({ params, status }) => {
      // TODO 1: query สินค้าที่ id ตรงกับ params.id
      //         ใช้แบบเดียวกับ route "/" ด้านบน แต่เปลี่ยน .orderBy(...) เป็น .where(eq(products.id, params.id))
      //         ผลที่ได้เป็น array เสมอ เขียนรับแบบนี้: const [product] = await db.select(...)...

      // TODO 2: ถ้าไม่เจอ (product เป็น undefined) ให้ return status(404, { error: "ไม่พบสินค้า" })

      // TODO 3: ถ้าเจอ return product
    },
    {
      // URL เป็นข้อความเสมอ Elysia แปลงเป็นตัวเลขให้ และตรวจว่าเป็นจำนวนเต็มที่อยู่ในช่วงของคอลัมน์ integer
      // ถ้าไม่ผ่าน (abc, 1.5, 0, เลขยาวเกิน) Elysia ตอบ 422 เองก่อนถึงโค้ดเรา — ไม่งั้น database จะพังเป็น 500
        params: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
    },
);