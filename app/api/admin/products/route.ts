import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
function allowed(request: NextRequest) { return request.cookies.get("dailylagbe-admin")?.value === "authenticated"; }
export async function GET(request: NextRequest) { if (!allowed(request)) return NextResponse.json({error:"Unauthorized"},{status:401}); return NextResponse.json(await prisma.product.findMany({include:{category:true},orderBy:{createdAt:"desc"}})); }
export async function POST(request: NextRequest) {
  if (!allowed(request)) return NextResponse.json({error:"Unauthorized"},{status:401});
  const body = await request.json(); if (!body.name || !body.slug || !body.categoryId) return NextResponse.json({error:"Name, slug and category are required."},{status:400});
  const category = await prisma.category.findFirst({where:{OR:[{id:body.categoryId},{slug:body.categoryId}]}});
  if (!category) return NextResponse.json({error:"Category not found."},{status:400});
  const product = await prisma.product.create({data:{name:body.name,slug:body.slug,description:body.description || "",price:Number(body.price)||0,unit:body.unit||"piece",image:body.image||"🛒",categoryId:category.id,available:body.available !== false}});
  return NextResponse.json(product);
}
export async function PATCH(request: NextRequest) {
  if (!allowed(request)) return NextResponse.json({error:"Unauthorized"},{status:401});
  const body = await request.json(); const id = body.id; if (!id) return NextResponse.json({error:"Product ID is required."},{status:400});
  const product = await prisma.product.update({where:{id},data:{...(body.name !== undefined ? {name:body.name}:{}),...(body.price !== undefined ? {price:Number(body.price)}:{}),...(body.available !== undefined ? {available:Boolean(body.available)}:{}),...(body.description !== undefined ? {description:body.description}:{}),...(body.categoryId !== undefined ? {categoryId:body.categoryId}:{})}});
  return NextResponse.json(product);
}
