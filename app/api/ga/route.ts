// app/api/ga/segments/route.ts
import { fetchSegments } from "@/lib/ga-client";

export async function GET() {
  try {
    const data = await fetchSegments();
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
