import { eq } from "drizzle-orm"
import { Elysia, t } from "elysia";

import { db } from "@/db";
import { products } from "@/db/schema";
import { error } from "console";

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
    db.select(productColumns).from(products).orderBy(products.id),) 
.get(
    "/:id",
    async ({ params, status }) => {

        // รับตัวแปรที่จำเป็น
        // params.id

        //1. ดึงข้อมูลสินค้า
        const [product] = await
        db.select(productColumns)
        .from(products)
        .where(eq(products.id, params.id));
        //2. ได้ข้อมูลมาแล้ว นำมาเช็เงื่อนไขต่างๆ
        if (!product) return status(400, { error: "ไม่พบสินค้า" });

        //3. ถ้าผ่านทุกเงื่อนไข return ข้อมูลสินค้า
        return product;
    },
    {
      // URL เป็นข้อความเสมอ Elysia แปลงเป็นตัวเลขให้ และตรวจว่าเป็นจำนวนเต็มที่อยู่ในช่วงของคอลัมน์ integer
      // ถ้าไม่ผ่าน (abc, 1.5, 0, เลขยาวเกิน) Elysia ตอบ 422 เองก่อนถึงโค้ดเรา — ไม่งั้น database จะพังเป็น 500
        params: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
    },
);