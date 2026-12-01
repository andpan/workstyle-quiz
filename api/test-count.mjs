import { neon } from "@neondatabase/serverless";

const initialCount = 4060;
const roundIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
let initialization;

function initialize(sql) {
  if (!initialization) {
    initialization = sql.transaction([
      sql`SELECT pg_advisory_xact_lock(406018)`,
      sql`CREATE TABLE IF NOT EXISTS public.quiz_completions (round_id uuid PRIMARY KEY)`,
    ]).catch(error => {
      initialization = undefined;
      throw error;
    });
  }
  return initialization;
}

export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Access-Control-Allow-Origin", "https://ballade0d.github.io");

  if (request.method === "OPTIONS") {
    response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return response.status(204).end();
  }
  if (request.method !== "GET" && request.method !== "POST") {
    response.setHeader("Allow", "GET, POST, OPTIONS");
    return response.status(405).end();
  }

  const roundId = request.body?.roundId;
  if (request.method === "POST" && (typeof roundId !== "string" || !roundIdPattern.test(roundId))) {
    return response.status(400).json({ error: "Invalid round ID" });
  }

  const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!connectionString) return response.status(503).json({ error: "Counter unavailable" });

  try {
    const sql = neon(connectionString);
    await initialize(sql);

    if (request.method === "POST") {
      await sql`INSERT INTO public.quiz_completions (round_id) VALUES (${roundId}) ON CONFLICT DO NOTHING`;
      return response.status(204).end();
    }

    const [row] = await sql`SELECT COUNT(*) AS total FROM public.quiz_completions`;
    response.setHeader("Vercel-CDN-Cache-Control", "public, s-maxage=30");
    return response.status(200).json({ count: initialCount + Number(row.total) });
  } catch (error) {
    console.error("Quiz counter unavailable", error.code ?? error.name);
    return response.status(503).json({ error: "Counter unavailable" });
  }
}
