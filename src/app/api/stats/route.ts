import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { StatModel } from "@/lib/models";
import statsData from "@/data/stats.json";

export async function GET() {
  try {
    await dbConnect();
    const stats = await StatModel.find().sort({ createdAt: 1 }).lean();
    if (!stats.length) {
      return NextResponse.json(statsData);
    }

    const sanitized = stats.map(({ _id, __v, ...rest }) => rest);
    return NextResponse.json(sanitized);
  } catch (error) {
    return NextResponse.json(statsData);
  }
}
