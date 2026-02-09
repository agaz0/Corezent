import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { TechModel } from "@/lib/models";
import techData from "@/data/tech.json";

export async function GET() {
  try {
    await dbConnect();
    const tech = await TechModel.find().sort({ createdAt: 1 }).lean();
    if (!tech.length) {
      return NextResponse.json(techData);
    }

    const sanitized = tech.map(({ _id, __v, ...rest }) => rest);
    return NextResponse.json(sanitized);
  } catch (error) {
    return NextResponse.json(techData);
  }
}
