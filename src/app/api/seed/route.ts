import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import {
  ServiceModel,
  ProjectModel,
  PostModel,
  StatModel,
  TechModel,
  SiteConfigModel
} from "@/lib/models";
import servicesData from "@/data/services.json";
import projectsData from "@/data/projects.json";
import postsData from "@/data/posts.json";
import statsData from "@/data/stats.json";
import techData from "@/data/tech.json";
import siteData from "@/data/site.json";
import type { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const seedToken = process.env.SEED_TOKEN;
  const requestToken =
    request.headers.get("x-seed-token") ||
    request.nextUrl.searchParams.get("token");

  if (seedToken && seedToken !== requestToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();

  await Promise.all([
    ServiceModel.deleteMany({}),
    ProjectModel.deleteMany({}),
    PostModel.deleteMany({}),
    StatModel.deleteMany({}),
    TechModel.deleteMany({}),
    SiteConfigModel.deleteMany({})
  ]);

  await Promise.all([
    ServiceModel.insertMany(servicesData),
    ProjectModel.insertMany(projectsData),
    PostModel.insertMany(postsData),
    StatModel.insertMany(statsData),
    TechModel.insertMany(techData),
    SiteConfigModel.create(siteData)
  ]);

  return NextResponse.json({ success: true });
}
