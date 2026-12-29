import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { AUTHZ_HEADER_PEER_LOCALITY } from "@/server/authz/headers";
import { handleAgyCliImageGeneration } from "@nexusai/open-sse/handlers/imageGeneration/providers/agyCliImage.ts";
import { buildErrorBody } from "@nexusai/open-sse/utils/error.ts";
import { dispatchLocalImage } from "./dispatch.ts";

export async function POST(request: Request) {
  const peerLocality = request.headers.get(AUTHZ_HEADER_PEER_LOCALITY);
  if (peerLocality !== "loopback") {
    return Response.json(buildErrorBody(403, "Local image generation requires loopback access."), {
      status: 403,
    });
  }
  const authError = await requireManagementAuth(request, {
    alwaysRequireAuth: true,
    requiredAccessTokenScope: "admin",
  });
  if (authError) return authError;

  return dispatchLocalImage(request, peerLocality, handleAgyCliImageGeneration);
}
