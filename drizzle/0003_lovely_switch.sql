CREATE TABLE "discounts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(256) NOT NULL,
	"percentage" double precision NOT NULL,
	"condition_type" varchar(100),
	"condition_value" integer,
	"sequence" integer DEFAULT 0 NOT NULL,
	"state" varchar(100),
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "price_lists" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar(256) NOT NULL,
	"pdf_url" text NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "store_visits" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"store_id" uuid NOT NULL,
	"visitor_id" uuid NOT NULL,
	"visit_date" timestamp DEFAULT now() NOT NULL,
	"notes" text NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "total_amount" SET DATA TYPE double precision;--> statement-breakpoint
ALTER TABLE "stores" ALTER COLUMN "contact" SET DATA TYPE varchar(256);--> statement-breakpoint
ALTER TABLE "farmers" ADD COLUMN "dob" date;--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "dealer_id" varchar(50);--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "subtotal_amount" double precision;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "discount_amount" double precision DEFAULT 0;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "tax_amount" double precision DEFAULT 0;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "applied_discounts" jsonb;--> statement-breakpoint
ALTER TABLE "products" ADD COLUMN "gst_rate" double precision;--> statement-breakpoint
ALTER TABLE "stores" ADD COLUMN "district" varchar(100);--> statement-breakpoint
ALTER TABLE "stores" ADD COLUMN "state" varchar(100);--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "profile_photo_url" text;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "geotag_lat" double precision;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "geotag_lng" double precision;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "geotag_timestamp" timestamp;--> statement-breakpoint
ALTER TABLE "store_visits" ADD CONSTRAINT "store_visits_store_id_stores_id_fk" FOREIGN KEY ("store_id") REFERENCES "public"."stores"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "store_visits" ADD CONSTRAINT "store_visits_visitor_id_users_id_fk" FOREIGN KEY ("visitor_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "kyc" ADD CONSTRAINT "kyc_dealer_id_unique" UNIQUE("dealer_id");