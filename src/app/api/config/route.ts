import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { SiteConfigModel } from "@/lib/models";
import siteData from "@/data/site.json";

export async function GET() {
  try {
    await dbConnect();
    const config = await SiteConfigModel.findOne().lean();
    if (!config) {
      return NextResponse.json(siteData);
    }

    const { _id, __v, ...rest } = config;
    return NextResponse.json(rest);
  } catch (error) {
    return NextResponse.json(siteData);
  }
}
