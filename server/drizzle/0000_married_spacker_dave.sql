CREATE TYPE "public"."user_role" AS ENUM('customer', 'provider', 'admin');--> statement-breakpoint
CREATE TYPE "public"."skills" AS ENUM('HOME_CLEANING', 'DEEP_CLEANING', 'BATHROOM_CLEANING', 'PLUMBING', 'PIPE_REPAIR', 'WATER_LEAKAGE', 'SMART_LOCKS', 'PAINTING_WATERPROOFING', 'ELECTRICAL', 'WIRING', 'FAN_INSTALLATION', 'LIGHT_FIXTURE', 'AC_REPAIR', 'AC_INSTALLATION', 'REFRIGERATOR_REPAIR', 'WASHING_MACHINE_REPAIR', 'CARPENTRY', 'FURNITURE_REPAIR', 'DOOR_INSTALLATION', 'PAINTING', 'BEAUTY', 'HAIRCUT', 'MAKEUP', 'SKINCARE', 'MASSAGE', 'PEST_CONTROL', 'MOVING_HELP', 'PACKING', 'COMPUTER_REPAIR', 'MOBILE_REPAIR', 'NETWORK_SETUP');--> statement-breakpoint
CREATE TYPE "public"."service_status" AS ENUM('OPEN', 'ACCEPTED', 'COMPLETED', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "public"."skill" AS ENUM('HOME_CLEANING', 'DEEP_CLEANING', 'BATHROOM_CLEANING', 'PLUMBING', 'PIPE_REPAIR', 'WATER_LEAKAGE', 'ELECTRICAL', 'WIRING', 'FAN_INSTALLATION', 'LIGHT_FIXTURE', 'AC_REPAIR', 'AC_INSTALLATION', 'SMART_LOCKS', 'PAINTING_WATERPROOFING');--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"role" "user_role" DEFAULT 'customer' NOT NULL,
	"name" text,
	"profile_url" text,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "providers" (
	"id" uuid PRIMARY KEY NOT NULL,
	"experience" text,
	"is_available" boolean DEFAULT false,
	"city" text NOT NULL,
	"area" text NOT NULL,
	"skills" "skills"[],
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "bookings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"customer_id" uuid NOT NULL,
	"provider_id" uuid,
	"service_id" uuid,
	"address" text,
	"scheduled_at" timestamp DEFAULT now(),
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "service_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"customer_id" uuid NOT NULL,
	"skill" "skill" NOT NULL,
	"description" text NOT NULL,
	"city" varchar(100) NOT NULL,
	"area" varchar(100) NOT NULL,
	"address" text NOT NULL,
	"preferred_date" timestamp with time zone NOT NULL,
	"status" "service_status" DEFAULT 'OPEN' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "availability" (
	"id" uuid PRIMARY KEY NOT NULL,
	"provider_id" uuid NOT NULL,
	"start_time" timestamp NOT NULL,
	"end_time" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"slug" text NOT NULL,
	"description" text,
	"image_url" text NOT NULL,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "categories_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "reviews" (
	"id" uuid PRIMARY KEY NOT NULL,
	"booking_id" uuid NOT NULL,
	"rating" integer NOT NULL,
	"comment" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "services" (
	"id" uuid PRIMARY KEY NOT NULL,
	"title" text,
	"customer_id" uuid NOT NULL,
	"description" text,
	"slug" text NOT NULL,
	"base_price" text,
	"image_url" text NOT NULL,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "services_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "providers" ADD CONSTRAINT "providers_id_users_id_fk" FOREIGN KEY ("id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_customer_id_users_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_provider_id_users_id_fk" FOREIGN KEY ("provider_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_service_id_service_requests_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."service_requests"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "service_requests" ADD CONSTRAINT "service_requests_customer_id_users_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "availability" ADD CONSTRAINT "availability_provider_id_providers_id_fk" FOREIGN KEY ("provider_id") REFERENCES "public"."providers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services" ADD CONSTRAINT "services_customer_id_categories_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;