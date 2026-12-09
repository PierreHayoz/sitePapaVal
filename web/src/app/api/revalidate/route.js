import { revalidateTag } from "next/cache";
import { TAG_CONTENU } from "@/lib/strapi";

export async function POST(request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidateTag(TAG_CONTENU, { expire: 0 });
  return Response.json({ ok: true });
}
