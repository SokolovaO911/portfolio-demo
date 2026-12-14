import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

// Обробник створюється під час запиту, щоб збірка проходила й без змінних Keystatic.
export function GET(request: Request) {
  return makeRouteHandler({ config }).GET(request);
}

export function POST(request: Request) {
  return makeRouteHandler({ config }).POST(request);
}
