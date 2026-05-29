import { z } from 'zod';

const envSchema = z.object({
  MONGODB_URI: z.string().url().default('mongodb://localhost:27017/todo-app'),
  JWT_SECRET: z.string().min(8).default('your-secret-key-change-in-production'),
  JWT_REFRESH_SECRET: z.string().min(8).default('your-refresh-secret-change-in-production'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(5000),
  FRONTEND_URL: z.string().url().default('http://localhost:3000'),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(): Env {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Environment validation failed:', error.errors);
    }
    throw error;
  }
}
