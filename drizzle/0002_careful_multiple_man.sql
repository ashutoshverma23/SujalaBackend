ALTER TABLE "cart_items" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "cart_items" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "cart_items" ALTER COLUMN "user_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "cart_items" ALTER COLUMN "price_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "farmers" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "farmers" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "farmers" ALTER COLUMN "contact" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "farmers" ALTER COLUMN "contributor_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "kyc" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "kyc" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "kyc" ALTER COLUMN "user_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "lengths" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "lengths" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "notifications" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "notifications" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "notifications" ALTER COLUMN "user_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "order_items" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "order_items" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "order_items" ALTER COLUMN "order_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "order_items" ALTER COLUMN "price_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "dealer_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "contributor_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "prices" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "prices" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "prices" ALTER COLUMN "variant_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "prices" ALTER COLUMN "width_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "prices" ALTER COLUMN "length_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "prices" ALTER COLUMN "type_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "product_variants" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "product_variants" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "product_variants" ALTER COLUMN "product_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "products" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "products" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "stores" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "stores" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "stores" ALTER COLUMN "contact" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "stores" ALTER COLUMN "contributor_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "types" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "types" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "created_by" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "widths" ALTER COLUMN "id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "widths" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "farmers" ADD COLUMN "geotag_photo_url" text;--> statement-breakpoint
ALTER TABLE "farmers" ADD COLUMN "geotag_lat" double precision;--> statement-breakpoint
ALTER TABLE "farmers" ADD COLUMN "geotag_lng" double precision;--> statement-breakpoint
ALTER TABLE "farmers" ADD COLUMN "geotag_timestamp" timestamp;--> statement-breakpoint
ALTER TABLE "farmers" ADD COLUMN "geotag_address" text;--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "firm_name" varchar(256);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "whatsapp_no" varchar(20);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "lat" varchar(50);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "lng" varchar(50);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "pincode" varchar(10);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "state" varchar(100);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "district" varchar(100);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "taluka" varchar(100);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "city" varchar(100);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "firm_type" varchar(100);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "godown_address" text;--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "godown_pincode" varchar(10);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "bank_holder_name" varchar(256);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "bank_name" varchar(256);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "bank_branch" varchar(256);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "bank_account_no" varchar(100);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "bank_city" varchar(100);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "bank_ifsc" varchar(50);--> statement-breakpoint
ALTER TABLE "kyc" ADD COLUMN "bank_account_type" varchar(50);--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "payment_terms" varchar(255);--> statement-breakpoint
ALTER TABLE "stores" ADD COLUMN "geotag_lat" double precision;--> statement-breakpoint
ALTER TABLE "stores" ADD COLUMN "geotag_lng" double precision;--> statement-breakpoint
ALTER TABLE "stores" ADD COLUMN "geotag_timestamp" timestamp;--> statement-breakpoint
ALTER TABLE "stores" ADD COLUMN "geotag_address" text;