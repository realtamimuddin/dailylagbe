import { PrismaClient } from "@prisma/client";
import { categories, products } from "../lib/data";
const prisma = new PrismaClient();
async function main() {
  for (const category of categories) {
    const saved = await prisma.category.upsert({ where:{slug:category.slug}, update:category, create:category });
    for (const product of products.filter(p => p.category.slug === category.slug)) {
      const data = { name:product.name, slug:product.slug, description:product.description, price:product.price, unit:product.unit, image:product.image, categoryId:saved.id };
      await prisma.product.upsert({ where:{slug:product.slug}, update:data, create:data });
    }
  }
  console.log(`Seeded ${categories.length} categories and ${products.length} products.`);
}
main().catch(console.error).finally(() => prisma.$disconnect());
