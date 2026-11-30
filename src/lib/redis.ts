import { Redis } from "@upstash/redis";
import { env } from "./env";

const redisUrl = env.UPSTASH_REDIS_REST_URL;
const redisToken = env.UPSTASH_REDIS_REST_TOKEN;

export const redisConfigured = Boolean(redisUrl && redisToken);

const redisRuntime = globalThis as typeof globalThis & {
  __upstashMissingCredentialsWarned?: boolean;
};

if (!redisConfigured && !redisRuntime.__upstashMissingCredentialsWarned) {
  console.warn(
    "[Redis] Upstash credentials are missing; rate limiting is skipped and Redis requests fail immediately without network access."
  );
  redisRuntime.__upstashMissingCredentialsWarned = true;
}

export const redis =
  redisUrl && redisToken
    ? new Redis({
        url: redisUrl,
        token: redisToken,
        retry: false,
        signal: () => AbortSignal.timeout(1000),
      })
    : new Redis({
        request: async () => {
          throw new Error("Upstash Redis is not configured.");
        },
      });

export interface ApiKeyData {
  orgId: string;
  tenantSchemaName: string;
  roleId: string;
  userId: string;
  scopes?: string[]; // Simplified: ['read', 'write']
  plan?: string;     // Added for billing-aware rate limiting
}

export const API_KEY_REDIS_PREFIX = "api_key:";

export async function storeApiKeyInRedis(hash: string, data: ApiKeyData) {
  await redis.set(`${API_KEY_REDIS_PREFIX}${hash}`, data);
}

export async function removeApiKeyFromRedis(hash: string) {
  await redis.del(`${API_KEY_REDIS_PREFIX}${hash}`);
}

export async function getApiKeyFromRedis(hash: string) {
  return await redis.get<ApiKeyData>(`${API_KEY_REDIS_PREFIX}${hash}`);
}
