import { profile } from "@/data/profile";
import { getMongoClient } from "@/lib/mongodb";

/** 기록 가능한 링크 id: "과목id/항목id" (예: "math/add") */
const validIds = new Set(profile.subjects.flatMap((s) => s.items.map((i) => `${s.id}/${i.id}`)));

/** 링크 클릭 수 +1 — body: {"linkId": "math/add"} */
export async function POST(request: Request) {
  let linkId: unknown;
  try {
    // sendBeacon은 text/plain으로 보내므로 text로 읽어 파싱
    linkId = JSON.parse(await request.text())?.linkId;
  } catch {
    return Response.json({ error: "invalid body" }, { status: 400 });
  }
  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return Response.json({ error: "unknown link" }, { status: 400 });
  }

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return Response.json({ error: "MONGODB_URI not configured" }, { status: 503 });
  }

  const client = await clientPromise;
  await client
    .db(process.env.MONGODB_DB ?? "linknamu")
    .collection<{ _id: string; count: number }>("clicks")
    .updateOne({ _id: linkId }, { $inc: { count: 1 } }, { upsert: true });

  return Response.json({ ok: true });
}
