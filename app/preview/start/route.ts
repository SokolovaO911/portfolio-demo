import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

// Вмикає превʼю чернеток. Посилання сюди стоїть в адмінці Keystatic.
export async function GET(request: Request) {
  const to = new URL(request.url).searchParams.get("to") ?? "";
  if (!/^\/projects\/[a-z0-9-]+$/.test(to)) return new Response("Bad request", { status: 400 });
  (await draftMode()).enable();
  redirect(to);
}
