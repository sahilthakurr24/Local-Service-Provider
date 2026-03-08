ALTER TABLE "services" DROP CONSTRAINT "services_customer_id_categories_id_fk";
--> statement-breakpoint
ALTER TABLE "services" ADD COLUMN "category_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "services" ADD CONSTRAINT "services_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services" DROP COLUMN "customer_id";