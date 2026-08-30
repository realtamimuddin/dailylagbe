import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
function allowed(request: NextRequest) { return request.cookies.get("dailylagbe-admin")?.value === "authenticated"; }
export async function GET(request: NextRequest) { if (!allowed(request)) return NextResponse.json({error:"Unauthorized"},{status:401}); return NextResponse.json(await prisma.order.findMany({include:{items:{include:{product:true}}},orderBy:{createdAt:"desc"}})); }
export async function PATCH(request: NextRequest) { if (!allowed(request)) return NextResponse.json({error:"Unauthorized"},{status:401}); const {id,status} = await request.json(); if (!id || !["PENDING","CONFIRMED","OUT_FOR_DELIVERY","DELIVERED","CANCELLED"].includes(status)) return NextResponse.json({error:"Invalid status."},{status:400}); return NextResponse.json(await prisma.order.update({where:{id},data:{status}})); }
