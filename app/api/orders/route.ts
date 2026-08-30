import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function POST(request: NextRequest) {
  try {
    const body = await request.json(); const { customerName, phone, address, area, deliveryFee, paymentMethod, items } = body;
    if (!customerName || !phone || !address || !area || !items?.length) return NextResponse.json({error:"Please complete all required fields."},{status:400});
    const dbProducts = await prisma.product.findMany({ where:{slug:{in:items.map((i:{id:string}) => i.id)}, available:true} });
    if (dbProducts.length !== items.length) return NextResponse.json({error:"One or more products are unavailable."},{status:400});
    const orderItems = dbProducts.map(p => ({ productId:p.id, quantity:Math.max(1, Number(items.find((i:{id:string}) => i.id === p.slug)?.quantity ?? 1)), price:p.price }));
    const subtotal = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const order = await prisma.order.create({ data:{customerName, phone, address, area, deliveryFee:Number(deliveryFee)||0, subtotal, total:subtotal+(Number(deliveryFee)||0), paymentMethod, paymentStatus:paymentMethod === "cod" ? "NOT_REQUIRED" : "PENDING", items:{create:orderItems}} });
    return NextResponse.json({id:order.id, total:order.total});
  } catch { return NextResponse.json({error:"We could not place your order. Please try again."},{status:500}); }
}
export async function GET(request: NextRequest) {
  const orderId = request.nextUrl.searchParams.get("orderId"); const phone = request.nextUrl.searchParams.get("phone");
  if (!orderId || !phone) return NextResponse.json({error:"Order ID and phone are required."},{status:400});
  const order = await prisma.order.findFirst({ where:{id:orderId, phone}, include:{items:{include:{product:true}}} });
  return order ? NextResponse.json(order) : NextResponse.json({error:"No matching order found."},{status:404});
}
