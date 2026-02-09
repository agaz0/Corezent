import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { ProjectModel } from "@/lib/models";
import projectsData from "@/data/projects.json";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    const slug = request.nextUrl.searchParams.get("slug");

    if (slug) {
      const project = await ProjectModel.findOne({ slug }).lean();
      if (!project) {
        const fallback = projectsData.find((item) => item.slug === slug) || null;
        return NextResponse.json(fallback);
      }
      const { _id, __v, ...rest } = project;
      return NextResponse.json(rest);
    }

    const projects = await ProjectModel.find().sort({ createdAt: -1 }).lean();
    if (!projects.length) {
      return NextResponse.json(projectsData);
    }

    const sanitized = projects.map(({ _id, __v, ...rest }) => rest);
    return NextResponse.json(sanitized);
  } catch (error) {
    const slug = request.nextUrl.searchParams.get("slug");
    if (slug) {
      const fallback = projectsData.find((item) => item.slug === slug) || null;
      return NextResponse.json(fallback);
    }
    return NextResponse.json(projectsData);
  }
}
