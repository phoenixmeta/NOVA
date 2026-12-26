import { proxyCoreSession } from "@/lib/core-workspace-proxy.mjs";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function POST(request: Request) {
  return proxyCoreSession(request, process.env, "logout");
}
