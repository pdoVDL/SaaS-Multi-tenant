ALTER TABLE "organization" ADD COLUMN "dataRetentionDays" integer;--> statement-breakpoint
ALTER TABLE "organization" ADD COLUMN "mfaGracePeriodDays" integer;--> statement-breakpoint
ALTER TABLE "organization" ADD COLUMN "mfaEnforcedAt" timestamp;