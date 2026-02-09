import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { ServiceModel } from "@/lib/models";
import servicesData from "@/data/services.json";

export async function GET() {
  try {
    await dbConnect();
    const services = await ServiceModel.find().sort({ createdAt: 1 }).lean();

    if (!services.length) {
      return NextResponse.json(servicesData);
    }

    const sanitized = services.map(({ _id, __v, ...rest }) => rest);
    return NextResponse.json(sanitized);
  } catch (error) {
    return NextResponse.json(servicesData);
  }
}
