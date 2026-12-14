import { draftMode } from "next/headers";

export async function POST(request: Request) {
  (await draftMode()).disable();
  const back = request.headers.get("referer");
  const location = back ? new URL(back).pathname : "/";
  return new Response(null, { status: 303, headers: { Location: location } });
}
