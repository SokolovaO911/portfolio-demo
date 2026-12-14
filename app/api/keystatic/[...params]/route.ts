import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

const handler = makeRouteHandler({ config });

// Адмінка поки працює лише локально: на опублікованому сайті її немає.
const closed = () => new Response("Not found", { status: 404 });
const local = process.env.NODE_ENV === "development";

export const GET = local ? handler.GET : closed;
export const POST = local ? handler.POST : closed;
