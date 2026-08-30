import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? ""; const category = request.nextUrl.searchParams.get("category");
  return NextResponse.json(await prisma.product.findMany({ where:{ available:true, name:{contains:q}, ...(category ? {category:{slug:category}} : {}) }, include:{category:true}, orderBy:{name:"asc"} }));
}
