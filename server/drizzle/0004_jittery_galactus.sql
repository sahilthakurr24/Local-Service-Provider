ALTER TABLE "service_requests" ALTER COLUMN "status" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "service_requests" ALTER COLUMN "status" SET DEFAULT 'OPEN'::text;--> statement-breakpoint
DROP TYPE "public"."service_status";--> statement-breakpoint
CREATE TYPE "public"."service_status" AS ENUM('PENDING', 'ACCEPTED', 'COMPLETED', 'CANCELLED');--> statement-breakpoint
ALTER TABLE "service_requests" ALTER COLUMN "status" SET DEFAULT 'OPEN'::"public"."service_status";--> statement-breakpoint
ALTER TABLE "service_requests" ALTER COLUMN "status" SET DATA TYPE "public"."service_status" USING "status"::"public"."service_status";