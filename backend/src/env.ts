import "dotenv/config";
import { z } from "zod";

const EnvSchema = z.object({
  PORT: z.coerce.number().default(8787),

  TAVILY_API_KEY: z.string().min(1),
  SEMANTIC_SCHOLAR_API_KEY: z.string().min(1),

  SUPABASE_URL: z.string().url(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),

  // Groq OpenAI-compatible chat completions
  GROQ_API_KEY: z.string().min(1),
  GROQ_MODEL: z.string().min(1).default("llama-3.3-70b-versatile"),
});

export const env = EnvSchema.parse(process.env);

