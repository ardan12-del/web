import { NextResponse } from "next/server";

let votes = [0,0,0];
const used = new Set();

export async function POST(req:Request){
  const body = await req.json();

  if(!body.token){
    return NextResponse.json({
      success:false,
      message:"Token wajib diisi"
    });
  }

  if(used.has(body.token)){
    return NextResponse.json({
      success:false,
      message:"Token sudah digunakan"
    });
  }

  votes[body.paslon-1] += 1;
  used.add(body.token);

  return NextResponse.json({
    success:true
  });
}

export { votes }