import { NextRequest, NextResponse } from "next/server";
export async function POST(request: NextRequest) {
  const {password} = await request.json();
  if (password !== (process.env.ADMIN_PASSWORD || "admin123")) return NextResponse.json({error:"Incorrect password."},{status:401});
  const response = NextResponse.json({ok:true}); response.cookies.set("dailylagbe-admin","authenticated",{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",maxAge:60*60*8,path:"/"}); return response;
}
