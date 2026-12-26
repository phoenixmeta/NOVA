import { proxyCoreWorkspace } from "@/lib/core-workspace-proxy.mjs";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function GET(request: Request) {
  return proxyCoreWorkspace(request, process.env, "families");
}
