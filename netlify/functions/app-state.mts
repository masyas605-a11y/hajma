import type { Config, Context } from "@netlify/functions";
import { eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { appState } from "../../db/schema.js";

const ALLOWED_KEYS = new Set([
  "hajma_tournaments_v1",
  "hajma_teams_v1",
  "hajma_player_regs_v1",
  "hajma_settings_v1",
  "hajma_matches_v1",
  "hajma_media_v1",
]);

export default async (req: Request, context: Context) => {
  const key = context.params.key;
  if (!ALLOWED_KEYS.has(key)) {
    return new Response("Not found", { status: 404 });
  }

  if (req.method === "GET") {
    const [row] = await db.select().from(appState).where(eq(appState.key, key));
    return Response.json({ value: row ? row.value : null });
  }

  if (req.method === "PUT") {
    const { value } = await req.json();
    await db
      .insert(appState)
      .values({ key, value })
      .onConflictDoUpdate({ target: appState.key, set: { value, updatedAt: new Date() } });
    return Response.json({ ok: true });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: "/api/state/:key",
};
