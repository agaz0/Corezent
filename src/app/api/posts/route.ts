import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { PostModel } from "@/lib/models";
import postsData from "@/data/posts.json";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    const slug = request.nextUrl.searchParams.get("slug");

    if (slug) {
      const post = await PostModel.findOne({ slug }).lean();
      if (!post) {
        const fallback = postsData.find((item) => item.slug === slug) || null;
        return NextResponse.json(fallback);
      }
      const { _id, __v, ...rest } = post;
      return NextResponse.json(rest);
    }

    const posts = await PostModel.find().sort({ publishedAt: -1 }).lean();
    if (!posts.length) {
      return NextResponse.json(postsData);
    }

    const sanitized = posts.map(({ _id, __v, ...rest }) => rest);
    return NextResponse.json(sanitized);
  } catch (error) {
    const slug = request.nextUrl.searchParams.get("slug");
    if (slug) {
      const fallback = postsData.find((item) => item.slug === slug) || null;
      return NextResponse.json(fallback);
    }
    return NextResponse.json(postsData);
  }
}
